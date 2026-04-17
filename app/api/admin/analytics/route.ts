import { NextRequest, NextResponse } from 'next/server'
import { createClient, createServiceClient } from '@/lib/supabase/server'
import { getRedis } from '@/lib/redis'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const supabaseAuth = await createClient()
  const { data: { user } } = await supabaseAuth.auth.getUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = await createServiceClient()

  const url = request.nextUrl
  const from = url.searchParams.get('from')
  const to = url.searchParams.get('to')

  if (!from || !to) {
    return NextResponse.json({ error: 'from and to params required' }, { status: 400 })
  }

  const fromDate = `${from}T00:00:00.000Z`
  const toDate = `${to}T23:59:59.999Z`

  const { data: orders, error } = await supabase
    .from('orders')
    .select('id, customer_email, amount, status, payment_method, paid_at, created_at, meta_event_sent')
    .gte('created_at', fromDate)
    .lte('created_at', toDate)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  const allOrders = orders || []
  const paidOrders = allOrders.filter(o => o.status === 'paid')
  const pendingOrders = allOrders.filter(o => o.status === 'pending')
  const failedOrders = allOrders.filter(o => o.status === 'failed' || o.status === 'expired')

  // Funnel
  const checkoutCount = allOrders.length
  const purchaseCount = paidOrders.length
  const checkoutToPurchaseRate = checkoutCount > 0
    ? Number((purchaseCount / checkoutCount * 100).toFixed(2))
    : 0

  // Revenue
  const totalRevenue = paidOrders.reduce((s, o) => s + o.amount, 0)
  const avgOrderValue = purchaseCount > 0 ? Math.round(totalRevenue / purchaseCount) : 0

  // Unique customers
  const uniqueEmails = new Set(paidOrders.map(o => o.customer_email))
  const uniqueCustomers = uniqueEmails.size

  // CAPI rate
  const capiSent = paidOrders.filter(o => o.meta_event_sent).length
  const capiRate = purchaseCount > 0 ? Math.round((capiSent / purchaseCount) * 100) : 0

  // Daily revenue
  const dailyMap = new Map<string, { revenue: number; orders: number }>()
  for (const order of paidOrders) {
    const date = (order.paid_at || order.created_at).split('T')[0]
    const existing = dailyMap.get(date) || { revenue: 0, orders: 0 }
    existing.revenue += order.amount
    existing.orders += 1
    dailyMap.set(date, existing)
  }

  const dailyRevenue: Array<{ date: string; revenue: number; orders: number }> = []
  const startDate = new Date(from)
  const endDate = new Date(to)
  const cur = new Date(startDate)
  while (cur <= endDate) {
    const dateStr = cur.toISOString().split('T')[0]
    const data = dailyMap.get(dateStr) || { revenue: 0, orders: 0 }
    dailyRevenue.push({ date: dateStr, ...data })
    cur.setDate(cur.getDate() + 1)
  }

  // Peak hours (adjusted to WIB UTC+7)
  const peakHours: Record<string, number> = {}
  for (const order of paidOrders) {
    const d = new Date(order.paid_at || order.created_at)
    const wib = new Date(d.getTime() + 7 * 3600 * 1000)
    const day = wib.getUTCDay()
    const hour = wib.getUTCHours()
    peakHours[`${day}-${hour}`] = (peakHours[`${day}-${hour}`] || 0) + 1
  }

  // Payment methods
  const methodMap = new Map<string, { paid: number; total: number; revenue: number }>()
  for (const order of allOrders) {
    const method = order.payment_method || null
    if (!method) continue
    const existing = methodMap.get(method) || { paid: 0, total: 0, revenue: 0 }
    existing.total += 1
    if (order.status === 'paid') {
      existing.paid += 1
      existing.revenue += order.amount
    }
    methodMap.set(method, existing)
  }
  const paymentMethods = [...methodMap.entries()]
    .map(([method, data]) => ({ method, ...data }))
    .sort((a, b) => b.revenue - a.revenue)

  // Packages (group by amount)
  const packageMap = new Map<number, { count: number; revenue: number }>()
  for (const order of paidOrders) {
    const existing = packageMap.get(order.amount) || { count: 0, revenue: 0 }
    existing.count += 1
    existing.revenue += order.amount
    packageMap.set(order.amount, existing)
  }
  const packages = [...packageMap.entries()]
    .map(([amount, data]) => ({ amount, ...data }))
    .sort((a, b) => b.revenue - a.revenue)

  // Retention & LTV
  const customerOrderCount = new Map<string, number>()
  for (const order of paidOrders) {
    customerOrderCount.set(
      order.customer_email,
      (customerOrderCount.get(order.customer_email) || 0) + 1
    )
  }
  const repeatCustomers = [...customerOrderCount.values()].filter(c => c > 1).length
  const avgLTV = uniqueCustomers > 0 ? Math.round(totalRevenue / uniqueCustomers) : 0
  const repeatRate = uniqueCustomers > 0
    ? Number((repeatCustomers / uniqueCustomers * 100).toFixed(1))
    : 0

  // Page views from Redis (pv:YYYY-MM-DD counters)
  let pageViews = 0
  try {
    const redis = getRedis()
    const startDate = new Date(from)
    const endDate = new Date(to)
    const keys: string[] = []
    const cur = new Date(startDate)
    while (cur <= endDate) {
      keys.push(`pv:${cur.toISOString().split('T')[0]}`)
      cur.setDate(cur.getDate() + 1)
    }
    if (keys.length > 0) {
      const counts = await redis.mget<(number | null)[]>(...keys)
      pageViews = counts.reduce((sum: number, c) => sum + (Number(c) || 0), 0)
    }
  } catch {
    // Non-fatal — Redis unavailable
  }

  return NextResponse.json({
    funnel: { pageViews, checkoutCount, purchaseCount, checkoutToPurchaseRate },
    stats: {
      totalRevenue,
      paidOrders: purchaseCount,
      failedOrders: failedOrders.length,
      totalOrders: allOrders.length,
      avgOrderValue,
      uniqueCustomers,
      capiRate,
      capiSent,
      capiFailed: purchaseCount - capiSent,
      pendingCount: pendingOrders.length,
    },
    dailyRevenue,
    peakHours,
    paymentMethods,
    packages,
    retention: { avgLTV, repeatRate, newBuyers: uniqueCustomers, vipExisting: repeatCustomers },
    dateRange: { from, to },
  })
}
