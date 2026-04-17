'use client'

import { useState } from 'react'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { formatRupiah } from '@/lib/utils'
import type { IOrder, OrderStatus } from '@/types'
import { ChevronDown, ChevronUp, Mail, Copy, ExternalLink } from 'lucide-react'

const statusVariant: Record<OrderStatus, 'success' | 'warning' | 'danger' | 'default'> = {
  paid: 'success',
  pending: 'warning',
  expired: 'danger',
  failed: 'danger',
}

const statusLabel: Record<OrderStatus, string> = {
  paid: 'COMPLETED',
  pending: 'PENDING',
  expired: 'EXPIRED',
  failed: 'FAILED',
}

function formatWIB(dateString: string) {
  return new Date(dateString).toLocaleString('id-ID', {
    timeZone: 'Asia/Jakarta',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

interface OrderTableProps {
  orders: IOrder[]
  onResendEmail: (orderId: string) => void
  resendingId: string | null
}

export default function OrderTable({ orders, onResendEmail, resendingId }: OrderTableProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-zinc-200 bg-zinc-50/50">
            <th className="px-4 py-3 text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">Order ID</th>
            <th className="px-4 py-3 text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">User</th>
            <th className="px-4 py-3 text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">Status</th>
            <th className="px-4 py-3 text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">Amount</th>
            <th className="px-4 py-3 text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">Metode</th>
            <th className="px-4 py-3 text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">Dibuat ↑</th>
            <th className="px-4 py-3 text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">Completed</th>
            <th className="px-4 py-3 text-[10px] font-semibold text-zinc-500 uppercase tracking-wider w-16"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {orders.map((order) => (
            <>
              <tr key={order.id} className="hover:bg-zinc-50/50 transition-colors">
                <td className="px-4 py-3">
                  <span className="text-xs font-mono text-indigo-600">{order.invoice_id}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="text-sm font-medium text-zinc-900">{order.customer_name}</div>
                  <div className="text-xs text-zinc-500">{order.customer_email}</div>
                </td>
                <td className="px-4 py-3">
                  <Badge variant={statusVariant[order.status]}>{statusLabel[order.status]}</Badge>
                </td>
                <td className="px-4 py-3 text-sm font-medium text-zinc-900 whitespace-nowrap">
                  {formatRupiah(order.amount)}
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs text-zinc-600 uppercase">{order.payment_method || '—'}</span>
                </td>
                <td className="px-4 py-3 text-xs text-zinc-600 whitespace-nowrap">
                  {formatWIB(order.created_at)}
                </td>
                <td className="px-4 py-3 text-xs text-zinc-600 whitespace-nowrap">
                  {order.paid_at ? formatWIB(order.paid_at) : <span className="text-zinc-300">—</span>}
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => setExpandedId(expandedId === order.id ? null : order.id)}
                    className="text-xs text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-0.5 cursor-pointer"
                  >
                    Detail
                    {expandedId === order.id
                      ? <ChevronUp className="w-3 h-3" />
                      : <ChevronDown className="w-3 h-3" />
                    }
                  </button>
                </td>
              </tr>
              {/* Expanded Detail Row */}
              {expandedId === order.id && (
                <tr key={`${order.id}-detail`} className="bg-zinc-50/80">
                  <td colSpan={8} className="px-4 py-4">
                    <div className="grid grid-cols-4 gap-4 text-xs">
                      <div>
                        <span className="text-zinc-400 block mb-0.5">Phone</span>
                        <span className="text-zinc-700">{order.customer_phone || '—'}</span>
                      </div>
                      <div>
                        <span className="text-zinc-400 block mb-0.5">Email Sent</span>
                        <span className={order.email_sent ? 'text-green-600' : 'text-red-400'}>
                          {order.email_sent ? `✓ ${order.email_sent_at ? formatWIB(order.email_sent_at) : ''}` : '✗ Belum'}
                        </span>
                      </div>
                      <div>
                        <span className="text-zinc-400 block mb-0.5">Meta CAPI</span>
                        <span className={order.meta_event_sent ? 'text-green-600' : 'text-zinc-400'}>
                          {order.meta_event_sent ? '✓ Sent' : '✗'}
                        </span>
                      </div>
                      <div>
                        <span className="text-zinc-400 block mb-0.5">Access Token</span>
                        {order.access_token ? (
                          <button
                            onClick={() => copyToClipboard(order.access_token!, order.id + '-token')}
                            className="text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
                          >
                            <Copy className="w-3 h-3" />
                            {copiedId === order.id + '-token' ? 'Copied!' : 'Copy token'}
                          </button>
                        ) : <span className="text-zinc-400">—</span>}
                      </div>
                    </div>
                    {/* Actions */}
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-zinc-200">
                      {order.status === 'paid' && !order.email_sent && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onResendEmail(order.id)}
                          disabled={resendingId === order.id}
                          className="text-xs"
                        >
                          <Mail className="w-3 h-3 mr-1" />
                          {resendingId === order.id ? 'Mengirim...' : 'Kirim Email'}
                        </Button>
                      )}
                      {order.access_link && (
                        <a
                          href={order.access_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-800 font-medium"
                        >
                          <ExternalLink className="w-3 h-3" /> Buka Access Page
                        </a>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </>
          ))}
          {orders.length === 0 && (
            <tr>
              <td colSpan={8} className="px-4 py-12 text-center text-zinc-400">
                Belum ada order
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
