'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { formatRupiah } from '@/lib/utils'

interface PaymentData {
  invoiceId: string
  customerName: string
  customerEmail: string
  status: string
  paymentNumber: string
  totalPayment: number
  fee: number
  expiredAt: string
  paymentMethod: string
  accessToken?: string | null
  upsellHjk?: boolean
  basePrice?: number
}

export default function PaymentPageClient({ invoiceId }: { invoiceId: string }) {
  const [data, setData] = useState<PaymentData | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'paid' | 'expired'>('pending')
  const [timeLeft, setTimeLeft] = useState('')
  const [copied, setCopied] = useState(false)

  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const cleanup = useCallback(() => {
    if (pollingRef.current) clearInterval(pollingRef.current)
    if (countdownRef.current) clearInterval(countdownRef.current)
  }, [])

  // Fetch payment data on mount
  useEffect(() => {
    let cancelled = false
    async function fetchData() {
      try {
        const res = await fetch(`/api/checkout/${encodeURIComponent(invoiceId)}`)
        if (!res.ok) {
          const err = await res.json().catch(() => null)
          setError(err?.error || 'Pembayaran tidak ditemukan')
          setLoading(false)
          return
        }
        const json = await res.json()
        if (cancelled) return

        if (json.status === 'paid') {
          setPaymentStatus('paid')
          setData(json)
          setLoading(false)
          // Redirect to access page
          if (json.accessToken) {
            setTimeout(() => {
              window.location.href = `/access/${json.accessToken}`
            }, 2000)
          }
          return
        }

        setData(json)
        setLoading(false)
      } catch {
        if (!cancelled) {
          setError('Gagal memuat data pembayaran')
          setLoading(false)
        }
      }
    }
    fetchData()
    return () => { cancelled = true }
  }, [invoiceId])

  // Start polling + countdown after data loaded
  useEffect(() => {
    if (!data || paymentStatus !== 'pending') return

    // Polling
    pollingRef.current = setInterval(async () => {
      try {
        const res = await fetch('/api/checkout/status', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ invoice_id: invoiceId }),
        })
        const json = await res.json()
        if (json.status === 'paid') {
          setPaymentStatus('paid')
          cleanup()
          if (json.access_token) {
            setTimeout(() => {
              window.location.href = `/access/${json.access_token}`
            }, 2000)
          }
        }
      } catch {
        // Retry on next interval
      }
    }, 3000)

    // Countdown
    const updateCountdown = () => {
      const now = Date.now()
      const expiry = new Date(data.expiredAt).getTime()
      const diff = expiry - now
      if (diff <= 0) {
        setTimeLeft('Expired')
        setPaymentStatus('expired')
        cleanup()
        return
      }
      const mins = Math.floor(diff / 60000)
      const secs = Math.floor((diff % 60000) / 1000)
      setTimeLeft(`${mins}:${secs.toString().padStart(2, '0')}`)
    }
    updateCountdown()
    countdownRef.current = setInterval(updateCountdown, 1000)

    return cleanup
  }, [data, paymentStatus, invoiceId, cleanup])

  const handleCopy = () => {
    if (data?.paymentNumber) {
      navigator.clipboard.writeText(data.paymentNumber)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <div className="text-center">
          <svg className="w-8 h-8 animate-spin text-purple-600 mx-auto" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="mt-3 text-sm text-zinc-500">Memuat data pembayaran...</p>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg border border-zinc-200 p-8 max-w-sm w-full text-center">
          <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-zinc-900">Pembayaran Tidak Ditemukan</h2>
          <p className="mt-2 text-sm text-zinc-500">{error}</p>
          <a
            href="/"
            className="mt-6 inline-block w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl transition-colors text-center"
          >
            Kembali ke Beranda
          </a>
        </div>
      </div>
    )
  }

  if (!data) return null

  const isQris = data.paymentMethod === 'qris'

  // Paid state
  if (paymentStatus === 'paid') {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg border border-zinc-200 p-8 max-w-sm w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-zinc-900">Pembayaran Berhasil!</h2>
          <p className="mt-2 text-sm text-zinc-600">
            Terima kasih! Kamu akan diarahkan ke halaman akses...
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            Link akses juga dikirim ke <strong>{data.customerEmail}</strong>
          </p>
          <div className="mt-4 flex items-center justify-center gap-2 text-sm text-purple-600">
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            <span>Mengalihkan...</span>
          </div>
        </div>
      </div>
    )
  }

  // Expired state
  if (paymentStatus === 'expired') {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg border border-zinc-200 p-8 max-w-sm w-full text-center">
          <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-zinc-900">Pembayaran Kedaluwarsa</h2>
          <p className="mt-2 text-sm text-zinc-500">
            Waktu pembayaran telah habis. Silakan buat order baru.
          </p>
          <a
            href="/"
            className="mt-6 inline-block w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl transition-colors text-center"
          >
            Buat Order Baru
          </a>
        </div>
      </div>
    )
  }

  // Pending — show QRIS/VA
  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-4 py-8">
      <div className="bg-white rounded-2xl shadow-lg border border-zinc-200 w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-4">
          <h1 className="text-white font-semibold text-base">
            {isQris ? 'Scan QRIS untuk Bayar' : 'Transfer Virtual Account'}
          </h1>
          <p className="text-purple-200 text-xs mt-0.5">Order: {data.invoiceId}</p>
        </div>

        <div className="p-6">
          {isQris ? (
            /* QRIS — show QR code */
            <div className="bg-white border-2 border-zinc-100 rounded-2xl p-4 flex justify-center">
              <QRCodeSVG
                value={data.paymentNumber}
                size={220}
                level="M"
                includeMargin={false}
                className="w-full max-w-[220px] h-auto"
              />
            </div>
          ) : (
            /* VA — show virtual account number */
            <div className="bg-zinc-50 border-2 border-zinc-100 rounded-2xl p-5 text-center">
              <p className="text-xs text-zinc-500 mb-2">Nomor Virtual Account</p>
              <div className="flex items-center justify-center gap-2">
                <p className="text-2xl font-bold text-zinc-900 tracking-wider font-mono">
                  {data.paymentNumber}
                </p>
                <button
                  onClick={handleCopy}
                  className="text-zinc-400 hover:text-zinc-700 transition-colors p-1"
                  title="Salin nomor VA"
                >
                  {copied ? (
                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                    </svg>
                  )}
                </button>
              </div>
              <p className="text-xs text-zinc-500 mt-2 capitalize">
                {data.paymentMethod.replace(/_/g, ' ')}
              </p>
            </div>
          )}

          {/* Payment details */}
          <div className="mt-5 space-y-2">
            {data.upsellHjk && data.basePrice ? (
              <>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">KontenStudioAI (semua tools)</span>
                  <span className="text-zinc-700">{formatRupiah(data.basePrice)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">Hak Jual Kembali</span>
                  <span className="text-zinc-700">{formatRupiah(29000)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">Biaya admin</span>
                  <span className="text-zinc-700">{formatRupiah(data.fee)}</span>
                </div>
              </>
            ) : (
              <>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">Harga produk</span>
                  <span className="text-zinc-700">{formatRupiah(data.totalPayment - data.fee)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">Biaya admin</span>
                  <span className="text-zinc-700">{formatRupiah(data.fee)}</span>
                </div>
              </>
            )}
            <div className="flex justify-between text-sm font-bold border-t border-zinc-100 pt-2">
              <span className="text-zinc-900">Total Bayar</span>
              <span className="text-zinc-900">{formatRupiah(data.totalPayment)}</span>
            </div>
          </div>

          {/* Countdown */}
          <div className="mt-5 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 flex items-center justify-between">
            <span className="text-xs text-amber-700">Selesaikan pembayaran dalam</span>
            <span className={`text-sm font-bold ${timeLeft === 'Expired' ? 'text-red-600' : 'text-amber-800'}`}>
              {timeLeft}
            </span>
          </div>

          {/* Status indicator */}
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-zinc-400">
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            <span>Menunggu pembayaran...</span>
          </div>

          {/* Instructions */}
          <div className="mt-4 bg-zinc-50 rounded-xl p-4">
            <p className="text-xs font-semibold text-zinc-600 mb-1.5">Cara bayar:</p>
            {isQris ? (
              <ol className="text-xs text-zinc-500 space-y-1 list-decimal list-inside">
                <li>Buka aplikasi e-wallet atau m-banking</li>
                <li>Pilih menu Scan QR / QRIS</li>
                <li>Scan QR code di atas</li>
                <li>Konfirmasi pembayaran</li>
              </ol>
            ) : (
              <ol className="text-xs text-zinc-500 space-y-1 list-decimal list-inside">
                <li>Buka aplikasi m-banking atau ATM</li>
                <li>Pilih menu Transfer ke Virtual Account</li>
                <li>Masukkan nomor VA di atas</li>
                <li>Pastikan nominal sesuai, lalu konfirmasi</li>
              </ol>
            )}
          </div>

          {/* Helpful note */}
          <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-3 flex items-start gap-2">
            <svg className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
            </svg>
            <p className="text-[11px] text-blue-700 leading-relaxed">
              Halaman ini aman untuk ditinggal sementara kamu buka aplikasi pembayaran.
              Status akan otomatis berubah setelah pembayaran berhasil.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
