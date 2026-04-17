import { createServiceClient } from '@/lib/supabase/server'
import { formatRupiah } from '@/lib/utils'
import StatCard from '@/components/admin/StatCard'

export const dynamic = 'force-dynamic'

async function getStats() {
  const supabase = await createServiceClient()

  const now = new Date()
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString()
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()

  // Order hari ini
  const { count: todayOrders } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'paid')
    .gte('paid_at', startOfDay)

  // Revenue hari ini
  const { data: todayRevData } = await supabase
    .from('orders')
    .select('amount')
    .eq('status', 'paid')
    .gte('paid_at', startOfDay)

  const todayRevenue = todayRevData?.reduce((sum, o) => sum + o.amount, 0) ?? 0

  // Order bulan ini
  const { count: monthOrders } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'paid')
    .gte('paid_at', startOfMonth)

  // Revenue bulan ini
  const { data: monthRevData } = await supabase
    .from('orders')
    .select('amount')
    .eq('status', 'paid')
    .gte('paid_at', startOfMonth)

  const monthRevenue = monthRevData?.reduce((sum, o) => sum + o.amount, 0) ?? 0

  // Total all-time
  const { count: totalOrders } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'paid')

  return {
    todayOrders: todayOrders ?? 0,
    todayRevenue,
    monthOrders: monthOrders ?? 0,
    monthRevenue,
    totalOrders: totalOrders ?? 0,
  }
}

export default async function AdminDashboard() {
  const stats = await getStats()

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900 mb-8">Dashboard</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard label="Order Hari Ini" value={stats.todayOrders} />
        <StatCard label="Revenue Hari Ini" value={formatRupiah(stats.todayRevenue)} />
        <StatCard label="Order Bulan Ini" value={stats.monthOrders} />
        <StatCard label="Revenue Bulan Ini" value={formatRupiah(stats.monthRevenue)} />
        <StatCard label="Total Order (All-time)" value={stats.totalOrders} />
      </div>
    </div>
  )
}
