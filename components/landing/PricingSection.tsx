'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import Button from '@/components/ui/Button'
import { formatRupiah } from '@/lib/utils'
import { trackPixelEvent, getMetaBrowserContext } from '@/lib/pixel'

interface PricingSectionProps {
  price: number
  promoActive: boolean
  promoPrice: number
  productName: string
  accentColor?: 'purple'
}

const checklist = [
  'AI Product Photo Generator',
  'Script Generator',
  'Caption Generator',
  'Image to Prompt',
  'Video to Prompt',
  'Text to Voice',
  'Update fitur gratis termasuk UGC (coming soon)',
  'Akses selamanya tanpa batas',
  'Akses langsung setelah bayar via email',
]

export default function PricingSection({
  price,
  promoActive,
  promoPrice,
  productName,
  accentColor = 'purple',
}: PricingSectionProps) {
  const displayPrice = promoActive ? promoPrice : price
  const [customerName, setCustomerName] = useState('')
  const [customerEmail, setCustomerEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const sectionRef = useRef<HTMLElement>(null)
  const trackedRef = useRef(false)

  // QRIS modal state
  const [paymentData, setPaymentData] = useState<{
    invoiceId: string
    paymentNumber: string
    totalPayment: number
    fee: number
    expiredAt: string
    paymentMethod: string
  } | null>(null)
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'paid'>('pending')
  const [timeLeft, setTimeLeft] = useState('')
  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Payment method selection — shown after form submit
  const [showMethodPicker, setShowMethodPicker] = useState(false)

  const colorMap = {
    purple: {
      heading: 'text-purple-600',
      anchorBg: 'bg-purple-50',
      anchorText: 'text-purple-700',
      headerGradient: 'from-purple-600 to-purple-700',
      headerSubtle: 'text-purple-100',
      headerStrike: 'text-purple-200',
      headerSecondary: 'text-purple-200',
      focusRing: 'focus:ring-purple-500',
      buttonBg: 'bg-purple-600 hover:bg-purple-700 shadow-lg shadow-purple-500/25',
    },
  }
  const c = colorMap[accentColor]

  // Track ViewContent when pricing section is visible
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !trackedRef.current) {
          trackedRef.current = true
          trackPixelEvent('ViewContent', {
            contentName: 'PricingSection',
            value: displayPrice,
            currency: 'IDR',
          })
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [displayPrice])

  // Cleanup polling & countdown on unmount
  useEffect(() => {
    return () => {
      if (pollingRef.current) clearInterval(pollingRef.current)
      if (countdownRef.current) clearInterval(countdownRef.current)
    }
  }, [])

  const startPolling = useCallback((invoiceId: string) => {
    if (pollingRef.current) clearInterval(pollingRef.current)
    pollingRef.current = setInterval(async () => {
      try {
        const res = await fetch('/api/checkout/status', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ invoice_id: invoiceId }),
        })
        const data = await res.json()
        if (data.status === 'paid') {
          setPaymentStatus('paid')
          if (pollingRef.current) clearInterval(pollingRef.current)
          if (countdownRef.current) clearInterval(countdownRef.current)
        }
      } catch {
        // Ignore polling errors, will retry
      }
    }, 3000)
  }, [])

  const startCountdown = useCallback((expiredAt: string) => {
    if (countdownRef.current) clearInterval(countdownRef.current)
    const update = () => {
      const now = Date.now()
      const expiry = new Date(expiredAt).getTime()
      const diff = expiry - now
      if (diff <= 0) {
        setTimeLeft('Expired')
        if (countdownRef.current) clearInterval(countdownRef.current)
        if (pollingRef.current) clearInterval(pollingRef.current)
        return
      }
      const mins = Math.floor(diff / 60000)
      const secs = Math.floor((diff % 60000) / 1000)
      setTimeLeft(`${mins}:${secs.toString().padStart(2, '0')}`)
    }
    update()
    countdownRef.current = setInterval(update, 1000)
  }, [])

  const closeModal = () => {
    setPaymentData(null)
    setPaymentStatus('pending')
    setShowMethodPicker(false)
    setTimeLeft('')
    if (pollingRef.current) clearInterval(pollingRef.current)
    if (countdownRef.current) clearInterval(countdownRef.current)
  }

  const handleBuy = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Track InitiateCheckout — with email for CAPI matching; deduped via eventID
    trackPixelEvent('InitiateCheckout', {
      email: customerEmail,
      value: displayPrice,
      currency: 'IDR',
    })

    // Show payment method picker modal
    setShowMethodPicker(true)
  }

  const paymentMethods = [
    { id: 'qris', label: 'QRIS', desc: 'GoPay, OVO, DANA, ShopeePay, dll', icon: '📱' },
    { id: 'bri_va', label: 'BRI Virtual Account', desc: 'Transfer via BRI', icon: '🏦' },
    { id: 'bni_va', label: 'BNI Virtual Account', desc: 'Transfer via BNI', icon: '🏦' },
    { id: 'cimb_niaga_va', label: 'CIMB Niaga VA', desc: 'Transfer via CIMB Niaga', icon: '🏦' },
    { id: 'permata_va', label: 'Permata VA', desc: 'Transfer via Permata', icon: '🏦' },
    { id: 'maybank_va', label: 'Maybank VA', desc: 'Transfer via Maybank', icon: '🏦' },
    { id: 'bri_va' as const, label: 'ATM Bersama', desc: 'Transfer via ATM Bersama', icon: '🏧' },
  ] as const

  const processCheckout = async (method: string) => {
    setShowMethodPicker(false)
    setLoading(true)
    setError('')

    const { fbc, fbp } = getMetaBrowserContext()

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerEmail,
          paymentMethod: method,
          fbc,
          fbp,
        }),
      })
      const data = await res.json()
      if (data.invoice_id && data.qr_string) {
        setPaymentData({
          invoiceId: data.invoice_id,
          paymentNumber: data.qr_string,
          totalPayment: data.total_payment,
          fee: data.fee,
          expiredAt: data.expired_at,
          paymentMethod: data.payment_method,
        })
        setPaymentStatus('pending')
        startPolling(data.invoice_id)
        startCountdown(data.expired_at)
      } else {
        setError(data.error || 'Terjadi kesalahan, coba lagi.')
      }
    } catch {
      setError('Gagal menghubungi server. Coba lagi.')
    } finally {
      setLoading(false)
    }
  }

  const isQris = paymentData?.paymentMethod === 'qris'

  return (
    <section id="pricing" ref={sectionRef} className="py-14 sm:py-20 bg-zinc-50">
      <div className="max-w-lg mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
            Satu Harga,{' '}
            <span className={c.heading}>Tanpa Biaya Bulanan</span>
          </h2>
          <p className="mt-4 text-lg text-zinc-600 max-w-md mx-auto">
            Semua tools utama dalam satu akses. Bayar sekali, pakai selamanya.
          </p>
        </div>

        {/* Urgency — believable limited-time offer */}
        {promoActive && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6 text-center">
            <p className="text-sm font-semibold text-amber-800">🎉 Harga launch khusus — hemat {formatRupiah(price - displayPrice)}</p>
            <p className="text-xs text-amber-600 mt-1">Harga akan naik ke {formatRupiah(price)} setelah masa promo berakhir</p>
          </div>
        )}

        {/* Value anchor */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-5 sm:p-6 mb-6">
          <p className="text-sm font-semibold text-zinc-900 mb-4">
            Lebih hemat dibanding beli atau bikin manual:
          </p>
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-600">AI Photo Tool</span>
              <span className="text-zinc-400 line-through">Rp299.000</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-600">Script Generator</span>
              <span className="text-zinc-400 line-through">Rp199.000</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-600">Caption Generator</span>
              <span className="text-zinc-400 line-through">Rp99.000</span>
            </div>
            <div className="border-t border-zinc-100 pt-2.5 flex items-center justify-between">
              <span className="text-sm text-zinc-500">Total nilai</span>
              <span className="text-sm text-zinc-400 line-through">Rp597.000</span>
            </div>
          </div>
          <div className={`mt-4 ${c.anchorBg} rounded-xl px-4 py-3 text-center`}>
            <p className={`${c.anchorText} font-bold text-lg`}>
              Hari ini cukup {formatRupiah(displayPrice)}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-zinc-200 overflow-hidden">
          {/* Header */}
          <div className={`bg-gradient-to-r ${c.headerGradient} px-8 py-6 text-center`}>
            <p className={`${c.headerSubtle} text-sm font-medium`}>{productName}</p>
            <div className="mt-3 flex items-center justify-center gap-3">
              {promoActive && (
                <span className={`text-xl ${c.headerStrike} line-through`}>
                  {formatRupiah(price)}
                </span>
              )}
              <span className="text-4xl sm:text-5xl font-extrabold text-white">
                {formatRupiah(displayPrice)}
              </span>
            </div>
            <p className={`mt-2 ${c.headerSecondary} text-sm`}>Sekali bayar · Tanpa langganan</p>
          </div>

          {/* Benefits */}
          <div className="px-6 sm:px-8 py-8">
            <ul className="space-y-4">
              {checklist.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-green-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  <span className="text-zinc-700">{item}</span>
                </li>
              ))}
            </ul>

            {/* Garansi / Risk Reversal */}
            <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
              <svg className="w-6 h-6 text-green-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
              <div>
                <p className="text-sm font-semibold text-green-800">Garansi Pendampingan Penuh</p>
                <p className="text-xs text-green-700 mt-1">
                  Stuck atau bingung? Tim kami bantu langsung via Telegram sampai kamu berhasil generate konten sendiri. Bukan cuma tools — kamu dapat support personal tanpa batas.
                </p>
              </div>
            </div>

            {/* Inline Checkout Form */}
            <div className="mt-8 border-t border-zinc-100 pt-6">
              <p className="text-sm font-semibold text-zinc-900 mb-4">Isi data untuk checkout:</p>

              {error && (
                <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg border border-red-200 mb-4">
                  {error}
                </div>
              )}

              <form onSubmit={handleBuy} className="space-y-3">
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-lg border border-zinc-300 text-zinc-900 focus:outline-none focus:ring-2 ${c.focusRing} focus:border-transparent text-sm`}
                  placeholder="Nama lengkap"
                />
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-lg border border-zinc-300 text-zinc-900 focus:outline-none focus:ring-2 ${c.focusRing} focus:border-transparent text-sm`}
                  placeholder="Email aktif kamu"
                />
                {/* Trust badges above button */}
                <div className="flex items-center justify-center gap-1.5 text-[10px] text-zinc-400 mb-2">
                  <svg className="w-3.5 h-3.5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
                  <span>Pembayaran terenkripsi & aman</span>
                </div>

                <Button type="submit" size="lg" className={`w-full ${c.buttonBg}`} disabled={loading}>
                  {loading ? 'Memproses...' : `Beli Sekarang — ${formatRupiah(displayPrice)}`}
                </Button>
              </form>
            </div>

            {/* Payment methods */}
            <div className="mt-5 space-y-3 text-center">
              <div className="flex flex-wrap items-center justify-center gap-2">
                {['BCA', 'Mandiri', 'BRI', 'BNI', 'GoPay', 'OVO', 'DANA', 'QRIS'].map((method) => (
                  <span key={method} className="inline-flex items-center px-2.5 py-1 bg-zinc-100 border border-zinc-200 rounded-md text-[10px] font-semibold text-zinc-600">
                    {method}
                  </span>
                ))}
              </div>
              <p className="text-xs text-zinc-400">
                Pembayaran aman via Pakasir. Transfer bank &amp; e-wallet tersedia.
              </p>
              <div className="flex flex-col items-center gap-1 text-xs text-zinc-500">
                <span>✔ Sekali bayar, akses selamanya</span>
                <span>✔ Tidak ada biaya bulanan</span>
                <span>✔ Langsung aktif setelah pembayaran</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Method Picker Modal */}
      {showMethodPicker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowMethodPicker(false)} />
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-sm max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain">
            <div className={`sticky top-0 z-10 bg-gradient-to-r ${c.headerGradient} px-5 py-3.5 flex items-center justify-between rounded-t-3xl`}>
              <p className="text-white font-semibold text-sm">Pilih Metode Pembayaran</p>
              <button onClick={() => setShowMethodPicker(false)} className="text-white/70 hover:text-white transition-colors p-1" aria-label="Tutup">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-4 space-y-2">
              {paymentMethods.map((m) => (
                <button
                  key={m.id + m.label}
                  onClick={() => processCheckout(m.id)}
                  disabled={loading}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border border-zinc-200 hover:border-zinc-400 hover:bg-zinc-50 transition-colors text-left disabled:opacity-50"
                >
                  <span className="text-xl">{m.icon}</span>
                  <div>
                    <p className="text-sm font-semibold text-zinc-900">{m.label}</p>
                    <p className="text-[11px] text-zinc-500">{m.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Payment Detail Modal (QRIS / VA) */}
      {paymentData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={paymentStatus === 'paid' ? closeModal : undefined} />

          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-sm max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain">
            {paymentStatus === 'paid' ? (
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-zinc-900">Pembayaran Berhasil!</h3>
                <p className="mt-2 text-sm text-zinc-600">
                  Terima kasih! Link akses akan dikirim ke email <strong>{customerEmail}</strong> dalam beberapa menit.
                </p>
                <p className="mt-1 text-xs text-zinc-400">Cek juga folder spam/promosi jika belum muncul.</p>
                <button onClick={closeModal} className="mt-6 w-full py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-colors">
                  Tutup
                </button>
              </div>
            ) : (
              <>
                <div className={`sticky top-0 z-10 bg-gradient-to-r ${c.headerGradient} px-5 py-3.5 flex items-center justify-between rounded-t-3xl`}>
                  <div>
                    <p className="text-white font-semibold text-sm">
                      {isQris ? 'Scan QRIS untuk Bayar' : 'Transfer Virtual Account'}
                    </p>
                    <p className="text-white/70 text-[11px] mt-0.5">Order: {paymentData.invoiceId}</p>
                  </div>
                  <button onClick={closeModal} className="text-white/70 hover:text-white transition-colors p-1" aria-label="Tutup">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="p-5">
                  {isQris ? (
                    /* QRIS — show QR code */
                    <div className="bg-white border-2 border-zinc-100 rounded-2xl p-3 flex justify-center">
                      <QRCodeSVG
                        value={paymentData.paymentNumber}
                        size={180}
                        level="M"
                        includeMargin={false}
                        className="w-full max-w-[180px] h-auto"
                      />
                    </div>
                  ) : (
                    /* VA — show virtual account number */
                    <div className="bg-zinc-50 border-2 border-zinc-100 rounded-2xl p-4 text-center">
                      <p className="text-xs text-zinc-500 mb-1">Nomor Virtual Account</p>
                      <div className="flex items-center justify-center gap-2">
                        <p className="text-2xl font-bold text-zinc-900 tracking-wider font-mono">
                          {paymentData.paymentNumber}
                        </p>
                        <button
                          onClick={() => navigator.clipboard.writeText(paymentData.paymentNumber)}
                          className="text-zinc-400 hover:text-zinc-700 transition-colors p-1"
                          title="Salin nomor VA"
                        >
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                          </svg>
                        </button>
                      </div>
                      <p className="text-xs text-zinc-500 mt-2 capitalize">
                        {paymentData.paymentMethod.replace(/_/g, ' ')}
                      </p>
                    </div>
                  )}

                  {/* Payment details */}
                  <div className="mt-3.5 space-y-1.5">
                    <div className="flex justify-between text-sm">
                      <span className="text-zinc-500">Harga produk</span>
                      <span className="text-zinc-700">{formatRupiah(paymentData.totalPayment - paymentData.fee)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-zinc-500">Biaya admin</span>
                      <span className="text-zinc-700">{formatRupiah(paymentData.fee)}</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold border-t border-zinc-100 pt-1.5">
                      <span className="text-zinc-900">Total Bayar</span>
                      <span className="text-zinc-900">{formatRupiah(paymentData.totalPayment)}</span>
                    </div>
                  </div>

                  {/* Countdown */}
                  <div className="mt-3.5 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2 flex items-center justify-between">
                    <span className="text-xs text-amber-700">Selesaikan pembayaran dalam</span>
                    <span className={`text-sm font-bold ${timeLeft === 'Expired' ? 'text-red-600' : 'text-amber-800'}`}>
                      {timeLeft}
                    </span>
                  </div>

                  {/* Status indicator */}
                  <div className="mt-3 flex items-center justify-center gap-2 text-xs text-zinc-400">
                    <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
                    <span>Menunggu pembayaran...</span>
                  </div>

                  {/* Instructions */}
                  <div className="mt-3 bg-zinc-50 rounded-xl p-3">
                    <p className="text-[11px] font-semibold text-zinc-600 mb-1">Cara bayar:</p>
                    {isQris ? (
                      <ol className="text-[11px] text-zinc-500 space-y-0.5 list-decimal list-inside">
                        <li>Buka aplikasi e-wallet atau m-banking</li>
                        <li>Pilih menu Scan QR / QRIS</li>
                        <li>Scan QR code di atas</li>
                        <li>Konfirmasi pembayaran</li>
                      </ol>
                    ) : (
                      <ol className="text-[11px] text-zinc-500 space-y-0.5 list-decimal list-inside">
                        <li>Buka aplikasi m-banking atau ATM</li>
                        <li>Pilih menu Transfer ke Virtual Account</li>
                        <li>Masukkan nomor VA di atas</li>
                        <li>Pastikan nominal sesuai, lalu konfirmasi</li>
                      </ol>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
