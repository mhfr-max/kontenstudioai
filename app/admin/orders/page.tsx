'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import OrderTable from '@/components/admin/OrderTable'
import { formatRupiah } from '@/lib/utils'
import type { IOrder, OrderStatus } from '@/types'
import {
  RefreshCw, TrendingUp, DollarSign, ShoppingCart, Users,
  Activity, Clock, Search, ChevronLeft, ChevronRight,
  MousePointerClick, CreditCard, BarChart3, Repeat, UserCheck,
} from 'lucide-react'

// ─── Types ──────────────────────────────────────────────

interface AnalyticsData {
  funnel: { pageViews: number; checkoutCount: number; purchaseCount: number; checkoutToPurchaseRate: number }
  stats: {
    totalRevenue: number; paidOrders: number; failedOrders: number
    totalOrders: number; avgOrderValue: number; uniqueCustomers: number
    capiRate: number; capiSent: number; capiFailed: number; pendingCount: number
  }
  dailyRevenue: Array<{ date: string; revenue: number; orders: number }>
  peakHours: Record<string, number>
  paymentMethods: Array<{ method: string; paid: number; total: number; revenue: number }>
  packages: Array<{ amount: number; count: number; revenue: number }>
  retention: { avgLTV: number; repeatRate: number; newBuyers: number; vipExisting: number }
  dateRange: { from: string; to: string }
}

// ─── Constants ──────────────────────────────────────────

const ITEMS_PER_PAGE = 20
const DAY_LABELS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']
const PEAK_HOURS_START = 6
const PEAK_HOURS_END = 23

// ─── Helpers ────────────────────────────────────────────

function getDateRange(preset: string) {
  const to = new Date()
  const from = new Date()
  if (preset === '7d') from.setDate(from.getDate() - 7)
  else if (preset === '30d') from.setDate(from.getDate() - 30)
  else if (preset === '90d') from.setDate(from.getDate() - 90)
  return { from: from.toISOString().split('T')[0], to: to.toISOString().split('T')[0] }
}

function formatShortDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' })
}

function formatDateRange(from: string, to: string) {
  const f = new Date(from)
  const t = new Date(to)
  return `${f.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' })} — ${t.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}`
}

function getHeatColor(count: number, max: number) {
  if (count === 0) return 'bg-zinc-100 text-zinc-400'
  const ratio = count / max
  if (ratio > 0.75) return 'bg-indigo-600 text-white'
  if (ratio > 0.5) return 'bg-indigo-400 text-white'
  if (ratio > 0.25) return 'bg-indigo-300 text-indigo-900'
  return 'bg-indigo-100 text-indigo-700'
}

// ─── Main Component ─────────────────────────────────────

export default function AdminOrdersPage() {
  // Analytics state
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null)
  const [analyticsLoading, setAnalyticsLoading] = useState(true)
  const [datePreset, setDatePreset] = useState<'7d' | '30d' | '90d' | 'custom'>('30d')
  const [customFrom, setCustomFrom] = useState('')
  const [customTo, setCustomTo] = useState('')

  // Orders state
  const [orders, setOrders] = useState<IOrder[]>([])
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all')
  const [methodFilter, setMethodFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchDateFrom, setSearchDateFrom] = useState('')
  const [searchDateTo, setSearchDateTo] = useState('')
  const [page, setPage] = useState(0)
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [resendingId, setResendingId] = useState<string | null>(null)
  const [resendError, setResendError] = useState('')

  // ─── Fetch analytics ──────────────────────────────────

  const fetchAnalytics = useCallback(async () => {
    setAnalyticsLoading(true)
    let from: string, to: string
    if (datePreset === 'custom' && customFrom && customTo) {
      from = customFrom
      to = customTo
    } else {
      const range = getDateRange(datePreset === 'custom' ? '30d' : datePreset)
      from = range.from
      to = range.to
    }
    try {
      const res = await fetch(`/api/admin/analytics?from=${from}&to=${to}`)
      if (res.ok) {
        const data = await res.json()
        setAnalytics(data)
      }
    } catch (err) {
      console.error('Failed to fetch analytics:', err)
    } finally {
      setAnalyticsLoading(false)
    }
  }, [datePreset, customFrom, customTo])

  useEffect(() => { fetchAnalytics() }, [fetchAnalytics])

  // ─── Fetch orders ─────────────────────────────────────

  const fetchOrders = useCallback(async () => {
    setLoading(true)
    const supabase = createClient()
    let query = supabase
      .from('orders')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(page * ITEMS_PER_PAGE, (page + 1) * ITEMS_PER_PAGE - 1)

    if (statusFilter !== 'all') query = query.eq('status', statusFilter)
    if (methodFilter !== 'all') query = query.eq('payment_method', methodFilter)
    if (searchDateFrom) query = query.gte('created_at', `${searchDateFrom}T00:00:00`)
    if (searchDateTo) query = query.lte('created_at', `${searchDateTo}T23:59:59`)
    if (searchQuery.trim()) {
      const q = searchQuery.trim().slice(0, 100)
      query = query.or(`customer_name.ilike.%${q}%,customer_email.ilike.%${q}%,invoice_id.ilike.%${q}%`)
    }

    const { data, count } = await query
    setOrders((data as IOrder[]) ?? [])
    setTotal(count ?? 0)
    setLoading(false)
  }, [page, statusFilter, methodFilter, searchQuery, searchDateFrom, searchDateTo])

  useEffect(() => { fetchOrders() }, [fetchOrders])

  // ─── Handlers ─────────────────────────────────────────

  const handleResendEmail = async (orderId: string) => {
    setResendingId(orderId)
    setResendError('')
    try {
      const res = await fetch('/api/admin/resend-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId }),
      })
      if (res.ok) {
        fetchOrders()
      } else {
        const data = await res.json().catch(() => null)
        setResendError(data?.error ?? `Gagal kirim ulang email (${res.status})`)
      }
    } catch (err) {
      console.error('Resend failed:', err)
      setResendError('Gagal kirim ulang email. Periksa koneksi.')
    } finally {
      setResendingId(null)
    }
  }

  const handleSearch = () => { setPage(0); fetchOrders() }

  const handleRefresh = () => { fetchAnalytics(); fetchOrders() }

  const totalPages = Math.ceil(total / ITEMS_PER_PAGE)
  const a = analytics // shorthand

  // Peak hours max for heatmap scaling
  const peakMax = a ? Math.max(1, ...Object.values(a.peakHours)) : 1

  // ─── Render ───────────────────────────────────────────

  return (
    <div className="space-y-6">
      {/* ━━━ Header ━━━ */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Manajemen Order</h1>
          <p className="text-sm text-zinc-500 mt-0.5">Order, pembayaran & customer support tools</p>
        </div>
        <button
          onClick={handleRefresh}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-300 text-sm text-zinc-600 hover:bg-zinc-50 transition cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </div>

      {/* ━━━ Analytics Section ━━━ */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-indigo-600 tracking-wider uppercase bg-indigo-50 px-2.5 py-1 rounded-md">📊 Analytics</span>
          </div>
          <div className="flex items-center gap-2">
            {(['7d', '30d', '90d'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setDatePreset(p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                  datePreset === p
                    ? 'bg-indigo-600 text-white'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                }`}
              >
                {p.toUpperCase()}
              </button>
            ))}
            <div className="flex items-center gap-1.5 ml-2">
              <input
                type="date"
                value={customFrom || (a?.dateRange.from ?? '')}
                onChange={(e) => { setCustomFrom(e.target.value); setDatePreset('custom') }}
                className="px-2 py-1.5 rounded-lg border border-zinc-300 text-xs text-zinc-600"
              />
              <input
                type="date"
                value={customTo || (a?.dateRange.to ?? '')}
                onChange={(e) => { setCustomTo(e.target.value); setDatePreset('custom') }}
                className="px-2 py-1.5 rounded-lg border border-zinc-300 text-xs text-zinc-600"
              />
            </div>
          </div>
        </div>

        {analyticsLoading ? (
          <div className="bg-white rounded-xl border border-zinc-200 p-12 text-center text-zinc-400">
            Memuat analytics...
          </div>
        ) : a ? (
          <div className="space-y-4">
            {/* ── Conversion Funnel ── */}
            <div className="rounded-xl overflow-hidden border border-zinc-200">
              <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-4 flex items-center justify-between text-white">
                <div>
                  <h3 className="font-semibold flex items-center gap-2 text-sm">
                    <TrendingUp className="w-4 h-4" /> Conversion Funnel
                  </h3>
                  <p className="text-xs text-emerald-100 mt-0.5">{formatDateRange(a.dateRange.from, a.dateRange.to)}</p>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-emerald-200 uppercase tracking-wider">Revenue</div>
                  <div className="font-bold text-lg">{formatRupiah(a.stats.totalRevenue)}</div>
                  <div className="text-xs mt-0.5">
                    <span className="text-emerald-200">END-TO-END</span>{' '}
                    <span className="font-bold">{a.funnel.checkoutToPurchaseRate}%</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6">
                {/* Funnel boxes */}
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-blue-50 border border-blue-100 rounded-xl p-5 text-center">
                    <div className="flex items-center justify-center gap-1.5 text-blue-600 text-[10px] font-semibold uppercase tracking-wider mb-2">
                      <MousePointerClick className="w-3.5 h-3.5" /> Landing Page View
                    </div>
                    <div className="text-3xl font-bold text-blue-900">{a.funnel.pageViews.toLocaleString('id-ID')}</div>
                  </div>

                  <div className="flex flex-col items-center shrink-0">
                    <span className="text-[10px] font-bold text-amber-600 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full">
                      {a.funnel.pageViews > 0 ? (a.funnel.checkoutCount / a.funnel.pageViews * 100).toFixed(1) : 0}%
                    </span>
                    <span className="text-zinc-300 text-lg">→</span>
                  </div>

                  <div className="flex-1 bg-indigo-50 border border-indigo-100 rounded-xl p-5 text-center">
                    <div className="flex items-center justify-center gap-1.5 text-indigo-600 text-[10px] font-semibold uppercase tracking-wider mb-2">
                      <CreditCard className="w-3.5 h-3.5" /> Initiate Checkout
                    </div>
                    <div className="text-3xl font-bold text-indigo-900">{a.funnel.checkoutCount.toLocaleString('id-ID')}</div>
                  </div>

                  <div className="flex flex-col items-center shrink-0">
                    <span className="text-[10px] font-bold text-amber-600 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full">
                      {a.funnel.checkoutToPurchaseRate}%
                    </span>
                    <span className="text-zinc-300 text-lg">→</span>
                  </div>

                  <div className="flex-1 bg-green-50 border border-green-100 rounded-xl p-5 text-center">
                    <div className="flex items-center justify-center gap-1.5 text-green-600 text-[10px] font-semibold uppercase tracking-wider mb-2">
                      <ShoppingCart className="w-3.5 h-3.5" /> Purchase
                    </div>
                    <div className="text-3xl font-bold text-green-900">{a.funnel.purchaseCount.toLocaleString('id-ID')}</div>
                  </div>
                </div>

                {/* Sub-metrics */}
                <div className="grid grid-cols-5 gap-3 mt-4">
                  <div className="bg-blue-50 rounded-lg px-3 py-2 text-center">
                    <div className="text-[10px] text-blue-500 font-medium uppercase">View → IC</div>
                    <div className="text-sm font-bold text-blue-700">
                      {a.funnel.pageViews > 0 ? (a.funnel.checkoutCount / a.funnel.pageViews * 100).toFixed(2) : 0}%
                    </div>
                  </div>
                  <div className="bg-indigo-50 rounded-lg px-3 py-2 text-center">
                    <div className="text-[10px] text-indigo-500 font-medium uppercase">IC → Purchase</div>
                    <div className="text-sm font-bold text-indigo-700">{a.funnel.checkoutToPurchaseRate}%</div>
                  </div>
                  <div className="bg-green-50 rounded-lg px-3 py-2 text-center">
                    <div className="text-[10px] text-green-500 font-medium uppercase">View → Purchase</div>
                    <div className="text-sm font-bold text-green-700">
                      {a.funnel.pageViews > 0 ? (a.funnel.purchaseCount / a.funnel.pageViews * 100).toFixed(2) : 0}%
                    </div>
                  </div>
                  <div className="bg-purple-50 rounded-lg px-3 py-2 text-center">
                    <div className="text-[10px] text-purple-500 font-medium uppercase">Revenue / View</div>
                    <div className="text-sm font-bold text-purple-700">
                      {a.funnel.pageViews > 0
                        ? formatRupiah(Math.round(a.stats.totalRevenue / a.funnel.pageViews))
                        : 'Rp 0'}
                    </div>
                  </div>
                  <div className="bg-amber-50 rounded-lg px-3 py-2 text-center">
                    <div className="text-[10px] text-amber-500 font-medium uppercase">Revenue / IC</div>
                    <div className="text-sm font-bold text-amber-700">
                      {a.funnel.checkoutCount > 0
                        ? formatRupiah(Math.round(a.stats.totalRevenue / a.funnel.checkoutCount))
                        : 'Rp 0'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Stat Cards ── */}
            <div className="grid grid-cols-6 gap-3">
              <StatCard
                icon={<DollarSign className="w-5 h-5" />}
                iconBg="bg-green-100 text-green-600"
                label="Total Revenue"
                value={formatRupiah(a.stats.totalRevenue)}
                sub={`${a.stats.paidOrders} transaksi`}
              />
              <StatCard
                icon={<ShoppingCart className="w-5 h-5" />}
                iconBg="bg-blue-100 text-blue-600"
                label="Total Orders"
                value={a.stats.totalOrders.toLocaleString('id-ID')}
                sub={`${a.stats.pendingCount} pending · ${a.stats.failedOrders} gagal`}
              />
              <StatCard
                icon={<BarChart3 className="w-5 h-5" />}
                iconBg="bg-amber-100 text-amber-600"
                label="AOV"
                value={formatRupiah(a.stats.avgOrderValue)}
                sub="Avg order value"
              />
              <StatCard
                icon={<Users className="w-5 h-5" />}
                iconBg="bg-purple-100 text-purple-600"
                label="Unique Customers"
                value={a.stats.uniqueCustomers.toLocaleString('id-ID')}
                sub="Pembeli unik"
              />
              <StatCard
                icon={<Activity className="w-5 h-5" />}
                iconBg="bg-teal-100 text-teal-600"
                label="CAPI Rate"
                value={`${a.stats.capiRate}%`}
                sub={`${a.stats.capiSent} events · ${a.stats.capiFailed} failed`}
              />
              <StatCard
                icon={<Clock className="w-5 h-5" />}
                iconBg="bg-yellow-100 text-yellow-600"
                label="Pending"
                value={a.stats.pendingCount.toLocaleString('id-ID')}
                sub="Belum bayar"
              />
            </div>

            {/* ── Daily Revenue + Per Package ── */}
            <div className="grid grid-cols-3 gap-4">
              {/* Daily Revenue */}
              <div className="col-span-2 bg-white rounded-xl border border-zinc-200 p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-zinc-800">Daily Revenue</h3>
                  <span className="text-xs text-zinc-400">{a.dailyRevenue.length} hari</span>
                </div>
                <div className="flex items-end gap-[2px] h-36">
                  {a.dailyRevenue.map((d) => {
                    const maxRev = Math.max(1, ...a.dailyRevenue.map(r => r.revenue))
                    const height = d.revenue > 0 ? Math.max(4, (d.revenue / maxRev) * 100) : 0
                    return (
                      <div
                        key={d.date}
                        className="flex-1 group relative"
                        title={`${formatShortDate(d.date)}: ${formatRupiah(d.revenue)} (${d.orders} order)`}
                      >
                        <div
                          className="w-full bg-indigo-500 hover:bg-indigo-600 rounded-t transition-colors cursor-pointer"
                          style={{ height: `${height}%` }}
                        />
                      </div>
                    )
                  })}
                </div>
                <div className="flex justify-between mt-2 text-[9px] text-zinc-400">
                  {a.dailyRevenue.length > 0 && (
                    <>
                      <span>{formatShortDate(a.dailyRevenue[0].date)}</span>
                      {a.dailyRevenue.length > 10 && <span>{formatShortDate(a.dailyRevenue[Math.floor(a.dailyRevenue.length / 2)].date)}</span>}
                      <span>{formatShortDate(a.dailyRevenue[a.dailyRevenue.length - 1].date)}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Per Package */}
              <div className="bg-white rounded-xl border border-zinc-200 p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-zinc-800">Per Package</h3>
                </div>
                <div className="space-y-3">
                  {a.packages.length > 0 ? a.packages.map((pkg) => {
                    const maxRev = Math.max(1, ...a.packages.map(p => p.revenue))
                    const pct = a.stats.totalRevenue > 0 ? Math.round(pkg.revenue / a.stats.totalRevenue * 100) : 0
                    return (
                      <div key={pkg.amount}>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="font-medium text-zinc-700">{formatRupiah(pkg.amount)}</span>
                          <span className="text-zinc-500">{formatRupiah(pkg.revenue)} <span className="text-zinc-400 ml-1">{pct}%</span></span>
                        </div>
                        <div className="h-3 bg-zinc-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-indigo-500 rounded-full transition-all"
                            style={{ width: `${(pkg.revenue / maxRev) * 100}%` }}
                          />
                        </div>
                        <p className="text-[10px] text-zinc-400 mt-0.5">{pkg.count} order</p>
                      </div>
                    )
                  }) : (
                    <p className="text-xs text-zinc-400">Belum ada data</p>
                  )}
                </div>
              </div>
            </div>

            {/* ── Payment Methods + Peak Hours ── */}
            <div className="grid grid-cols-2 gap-4">
              {/* Payment Methods */}
              <div className="bg-white rounded-xl border border-zinc-200 p-5">
                <h3 className="text-sm font-semibold text-zinc-800 mb-4">Payment Methods</h3>
                {a.paymentMethods.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-zinc-200">
                          <th className="pb-2 text-[10px] font-medium text-zinc-500 uppercase">Method</th>
                          <th className="pb-2 text-[10px] font-medium text-zinc-500 uppercase text-center">Paid</th>
                          <th className="pb-2 text-[10px] font-medium text-zinc-500 uppercase text-center">Success</th>
                          <th className="pb-2 text-[10px] font-medium text-zinc-500 uppercase text-right">Revenue</th>
                          <th className="pb-2 text-[10px] font-medium text-zinc-500 uppercase text-right">Share</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-50">
                        {a.paymentMethods.map((pm) => {
                          const successRate = pm.total > 0 ? (pm.paid / pm.total * 100).toFixed(1) : '0'
                          const share = a.stats.totalRevenue > 0 ? Math.round(pm.revenue / a.stats.totalRevenue * 100) : 0
                          return (
                            <tr key={pm.method} className="text-xs">
                              <td className="py-2 font-medium text-zinc-700 uppercase">{pm.method}</td>
                              <td className="py-2 text-center text-zinc-600">{pm.paid}/{pm.total}</td>
                              <td className="py-2 text-center">
                                <span className={Number(successRate) >= 70 ? 'text-green-600' : 'text-amber-600'}>{successRate}%</span>
                              </td>
                              <td className="py-2 text-right text-zinc-700">{formatRupiah(pm.revenue)}</td>
                              <td className="py-2 text-right">
                                <span className="inline-block bg-indigo-50 text-indigo-600 text-[10px] font-medium px-1.5 py-0.5 rounded">{share}%</span>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-xs text-zinc-400">Data metode pembayaran belum tersedia. Jalankan migration payment_method.</p>
                )}
              </div>

              {/* Peak Hours */}
              <div className="bg-white rounded-xl border border-zinc-200 p-5">
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-zinc-800">Peak Hours</h3>
                  <p className="text-[10px] text-zinc-400">Transaksi berhasil (jam WIB)</p>
                </div>
                <div className="overflow-x-auto">
                  <div className="min-w-[500px]">
                    {/* Hour headers */}
                    <div className="flex gap-[3px] mb-[3px]">
                      <div className="w-8 shrink-0" />
                      {Array.from({ length: PEAK_HOURS_END - PEAK_HOURS_START + 1 }, (_, i) => i + PEAK_HOURS_START).map(h => (
                        <div key={h} className="flex-1 text-[8px] text-zinc-400 text-center">{String(h).padStart(2, '0')}</div>
                      ))}
                    </div>
                    {/* Rows per day */}
                    {[1, 2, 3, 4, 5, 6, 0].map(day => (
                      <div key={day} className="flex gap-[3px] mb-[3px]">
                        <div className="w-8 shrink-0 text-[9px] text-zinc-500 flex items-center">{DAY_LABELS[day]}</div>
                        {Array.from({ length: PEAK_HOURS_END - PEAK_HOURS_START + 1 }, (_, i) => i + PEAK_HOURS_START).map(hour => {
                          const count = a.peakHours[`${day}-${hour}`] || 0
                          return (
                            <div
                              key={hour}
                              className={`flex-1 aspect-square rounded text-[9px] flex items-center justify-center font-medium ${getHeatColor(count, peakMax)}`}
                              title={`${DAY_LABELS[day]} ${hour}:00 — ${count} transaksi`}
                            >
                              {count > 0 ? count : ''}
                            </div>
                          )
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ── Retensi & LTV ── */}
            <div className="bg-white rounded-xl border border-zinc-200 p-5">
              <h3 className="text-sm font-semibold text-zinc-800 mb-4 flex items-center gap-2">
                <Repeat className="w-4 h-4 text-indigo-500" /> Retensi & LTV
              </h3>
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-indigo-50 rounded-lg p-4">
                  <div className="text-[10px] text-indigo-400 uppercase font-medium">Avg LTV</div>
                  <div className="text-xl font-bold text-indigo-900 mt-1">{formatRupiah(a.retention.avgLTV)}</div>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="text-[10px] text-green-400 uppercase font-medium">Repeat Rate</div>
                  <div className="text-xl font-bold text-green-900 mt-1">{a.retention.repeatRate}%</div>
                </div>
                <div className="bg-amber-50 rounded-lg p-4">
                  <div className="text-[10px] text-amber-400 uppercase font-medium">New Buyers</div>
                  <div className="text-xl font-bold text-amber-900 mt-1">{a.retention.newBuyers.toLocaleString('id-ID')}</div>
                </div>
                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="text-[10px] text-purple-400 uppercase font-medium flex items-center gap-1">
                    <UserCheck className="w-3 h-3" /> VIP / Repeat
                  </div>
                  <div className="text-xl font-bold text-purple-900 mt-1">{a.retention.vipExisting.toLocaleString('id-ID')}</div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </section>

      {/* ━━━ Filter & Search ━━━ */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-semibold text-indigo-600 tracking-wider uppercase bg-indigo-50 px-2.5 py-1 rounded-md">🔍 Filter & Pencarian</span>
        </div>

        {resendError && (
          <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg border border-red-200 mb-3">
            {resendError}
            <button onClick={() => setResendError('')} className="ml-2 underline cursor-pointer">tutup</button>
          </div>
        )}

        <div className="bg-white rounded-xl border border-zinc-200 p-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex-1 min-w-[250px] relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                placeholder="Cari order ID, email, username..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-zinc-300 text-sm text-zinc-700 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value as OrderStatus | 'all'); setPage(0) }}
              className="px-3 py-2 rounded-lg border border-zinc-300 text-sm text-zinc-700 bg-white cursor-pointer"
            >
              <option value="all">Semua Status</option>
              <option value="paid">Completed</option>
              <option value="pending">Pending</option>
              <option value="expired">Expired</option>
              <option value="failed">Failed</option>
            </select>

            <select
              value={methodFilter}
              onChange={(e) => { setMethodFilter(e.target.value); setPage(0) }}
              className="px-3 py-2 rounded-lg border border-zinc-300 text-sm text-zinc-700 bg-white cursor-pointer"
            >
              <option value="all">Semua Metode</option>
              <option value="qris">QRIS</option>
              <option value="bri_va">BRI VA</option>
              <option value="bni_va">BNI VA</option>
              <option value="cimb_niaga_va">CIMB Niaga VA</option>
              <option value="permata_va">Permata VA</option>
              <option value="maybank_va">Maybank VA</option>
              <option value="atm_bersama_va">ATM Bersama VA</option>
            </select>

            <input
              type="date"
              value={searchDateFrom}
              onChange={(e) => setSearchDateFrom(e.target.value)}
              className="px-2 py-2 rounded-lg border border-zinc-300 text-sm text-zinc-600"
            />
            <input
              type="date"
              value={searchDateTo}
              onChange={(e) => setSearchDateTo(e.target.value)}
              className="px-2 py-2 rounded-lg border border-zinc-300 text-sm text-zinc-600"
            />

            <button
              onClick={handleSearch}
              className="px-5 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition cursor-pointer"
            >
              Cari
            </button>
          </div>
        </div>
      </section>

      {/* ━━━ Order Table ━━━ */}
      <section>
        <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-zinc-400">Memuat...</div>
          ) : (
            <OrderTable
              orders={orders}
              onResendEmail={handleResendEmail}
              resendingId={resendingId}
            />
          )}
        </div>

        {/* Pagination */}
        {totalPages > 0 && (
          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-zinc-500">
              Halaman {page + 1} dari {totalPages} ({total} order)
            </p>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                className="p-2 rounded-lg border border-zinc-300 text-zinc-600 disabled:opacity-40 hover:bg-zinc-50 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {/* Page numbers */}
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum: number
                if (totalPages <= 5) {
                  pageNum = i
                } else if (page < 3) {
                  pageNum = i
                } else if (page > totalPages - 4) {
                  pageNum = totalPages - 5 + i
                } else {
                  pageNum = page - 2 + i
                }
                return (
                  <button
                    key={pageNum}
                    onClick={() => setPage(pageNum)}
                    className={`w-8 h-8 rounded-lg text-sm font-medium transition cursor-pointer ${
                      pageNum === page
                        ? 'bg-indigo-600 text-white'
                        : 'text-zinc-600 hover:bg-zinc-100'
                    }`}
                  >
                    {pageNum + 1}
                  </button>
                )
              })}
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= totalPages - 1}
                className="p-2 rounded-lg border border-zinc-300 text-zinc-600 disabled:opacity-40 hover:bg-zinc-50 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}

// ─── StatCard Sub-component ─────────────────────────────

function StatCard({ icon, iconBg, label, value, sub }: {
  icon: React.ReactNode
  iconBg: string
  label: string
  value: string
  sub: string
}) {
  return (
    <div className="bg-white rounded-xl border border-zinc-200 p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-medium text-zinc-500 uppercase tracking-wider">{label}</span>
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${iconBg}`}>
          {icon}
        </div>
      </div>
      <div className="text-lg font-bold text-zinc-900">{value}</div>
      <p className="text-[10px] text-zinc-400 mt-0.5">{sub}</p>
    </div>
  )
}
