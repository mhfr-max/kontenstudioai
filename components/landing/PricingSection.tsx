'use client'

import { useState, useEffect, useRef } from 'react'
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
  'Update fitur gratis + UGC (coming soon)',
  'Akses selamanya tanpa batas',
  'Akses aktif langsung via email',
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
  const [addUpsell, setAddUpsell] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const sectionRef = useRef<HTMLElement>(null)
  const trackedRef = useRef(false)

  const UPSELL_PRICE = 29000
  const totalPrice = addUpsell ? displayPrice + UPSELL_PRICE : displayPrice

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
    { id: 'qris',         label: 'QRIS',              desc: 'GoPay, OVO, DANA, ShopeePay, dll', logo: '/images/payment/qris.png',    fallback: '📱' },
    { id: 'bri_va',      label: 'BRI Virtual Account', desc: 'Transfer via BRI',               logo: '/images/payment/bri.png',     fallback: '🏦' },
    { id: 'bni_va',      label: 'BNI Virtual Account', desc: 'Transfer via BNI',               logo: '/images/payment/bni.png',     fallback: '🏦' },
    { id: 'cimb_niaga_va', label: 'CIMB Niaga VA',   desc: 'Transfer via CIMB Niaga',          logo: '/images/payment/cimb.png',    fallback: '🏦' },
    { id: 'permata_va',  label: 'Permata VA',          desc: 'Transfer via Permata',            logo: '/images/payment/permata.png', fallback: '🏦' },
    { id: 'maybank_va',  label: 'Maybank VA',          desc: 'Transfer via Maybank',            logo: '/images/payment/maybank.png', fallback: '🏦' },
    { id: 'bri_va' as const, label: 'ATM Bersama',   desc: 'Transfer via ATM Bersama',         logo: '/images/payment/atmbersama.png', fallback: '🏧' },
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
          addUpsell,
          fbc,
          fbp,
        }),
      })
      const data = await res.json()
      if (data.invoice_id) {
        // Redirect to dedicated payment page
        window.location.href = `/payment/${data.invoice_id}`
      } else {
        setError(data.error || 'Terjadi kesalahan, coba lagi.')
        setLoading(false)
      }
    } catch {
      setError('Gagal menghubungi server. Coba lagi.')
      setLoading(false)
    }
  }

  return (
    <section id="pricing" ref={sectionRef} className="py-10 sm:py-16 bg-zinc-50">
      <div className="max-w-lg mx-auto px-4 sm:px-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900">
            Satu Harga,{' '}
            <span className={c.heading}>Tanpa Biaya Bulanan</span>
          </h2>
          <p className="mt-2 text-base text-zinc-600 max-w-md mx-auto">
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

        {/* Value anchor — compact inline */}
        <div className={`${c.anchorBg} rounded-2xl border border-purple-100 px-4 py-3 mb-5 flex items-center justify-between gap-3`}>
          <p className="text-sm text-zinc-600">
            Nilai tools: <span className="line-through text-zinc-400">Rp597.000</span>
          </p>
          <p className={`${c.anchorText} font-bold text-base shrink-0`}>
            Hari ini {formatRupiah(displayPrice)}
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-zinc-200 overflow-hidden">
          {/* Header */}
          <div className={`bg-gradient-to-r ${c.headerGradient} px-6 py-4 text-center`}>
            <p className={`${c.headerSubtle} text-xs font-medium`}>{productName}</p>
            <div className="mt-1.5 flex items-center justify-center gap-3">
              {promoActive && (
                <span className={`text-lg ${c.headerStrike} line-through`}>
                  {formatRupiah(price)}
                </span>
              )}
              <span className="text-3xl sm:text-4xl font-extrabold text-white">
                {formatRupiah(displayPrice)}
              </span>
            </div>
            <p className={`mt-1 ${c.headerSecondary} text-xs`}>Sekali bayar · Tanpa langganan</p>
          </div>

          {/* Benefits */}
          <div className="px-5 sm:px-6 py-5">
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2.5">
              {checklist.map((item) => (
                <li key={item} className="flex items-start gap-1.5">
                  <svg className="w-4 h-4 text-green-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  <span className="text-xs text-zinc-700 leading-snug">{item}</span>
                </li>
              ))}
            </ul>

            {/* Garansi / Risk Reversal — compact */}
            <div className="mt-4 bg-green-50 border border-green-200 rounded-xl px-4 py-2.5 flex items-center gap-2.5">
              <svg className="w-5 h-5 text-green-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
              <div>
                <p className="text-xs font-semibold text-green-800">Garansi Pendampingan Penuh</p>
                <p className="text-[11px] text-green-700 leading-snug">
                  Stuck? Tim kami bantu via Telegram sampai kamu berhasil. Support personal tanpa batas.
                </p>
              </div>
            </div>

            {/* Inline Checkout Form */}
            <div id="checkout-form" className="mt-8 border-t border-zinc-100 pt-6">
              <p className="text-sm font-semibold text-zinc-900 mb-4">Isi data untuk checkout:</p>

              {error && (
                <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg border border-red-200 mb-4">
                  {error}
                </div>
              )}

              <form onSubmit={handleBuy} className="space-y-3">
                <input
                  id="checkout-name"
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

                {/* Order Bump: Hak Jual Kembali */}
                <label className={`flex items-start gap-3 cursor-pointer rounded-xl border-2 p-3.5 transition-colors ${
                  addUpsell
                    ? 'border-amber-400 bg-amber-50'
                    : 'border-zinc-200 bg-zinc-50 hover:border-zinc-300'
                }`}>
                  <input
                    type="checkbox"
                    checked={addUpsell}
                    onChange={(e) => setAddUpsell(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-amber-500 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-sm font-bold text-zinc-900">+ Tambahkan Hak Jual Kembali</span>
                      <span className="text-[10px] font-bold text-amber-700 bg-amber-100 border border-amber-200 px-1.5 py-0.5 rounded-full">+Rp 29.000</span>
                    </div>
                    <p className="text-xs text-zinc-500 mt-0.5 leading-snug">
                      Jual ulang akses ke pembeli kamu sendiri &amp; kantongi 100% hasilnya. Tanpa bagi hasil.
                    </p>
                  </div>
                </label>

                {/* Price breakdown if upsell active */}
                {addUpsell && (
                  <div className="bg-white border border-zinc-200 rounded-xl px-4 py-3 text-xs space-y-1.5">
                    <div className="flex justify-between text-zinc-500">
                      <span>KontenStudioAI (semua tools)</span>
                      <span>{formatRupiah(displayPrice)}</span>
                    </div>
                    <div className="flex justify-between text-zinc-500">
                      <span>Hak Jual Kembali</span>
                      <span>{formatRupiah(UPSELL_PRICE)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-zinc-900 border-t border-zinc-100 pt-1.5">
                      <span>Total</span>
                      <span>{formatRupiah(totalPrice)}</span>
                    </div>
                  </div>
                )}

                {/* Trust badges above button */}
                <div className="flex items-center justify-center gap-1.5 text-[10px] text-zinc-400 mb-2">
                  <svg className="w-3.5 h-3.5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
                  <span>Pembayaran terenkripsi &amp; aman</span>
                </div>

                <Button type="submit" size="lg" className={`w-full ${c.buttonBg}`} disabled={loading}>
                  {loading ? 'Memproses...' : `Beli Sekarang — ${formatRupiah(totalPrice)}`}
                </Button>
              </form>
            </div>

            {/* Payment methods */}
            <div className="mt-5 space-y-3 text-center">
              <div className="flex flex-wrap items-center justify-center gap-2">
                {['BCA', 'Mandiri', 'BRI', 'BNI', 'GoPay', 'OVO', 'DANA', 'QRIS'].map((label) => (
                  <span key={label} className="inline-flex items-center justify-center h-8 px-3 bg-white border border-zinc-200 rounded-md text-[10px] font-semibold text-zinc-600">
                    {label}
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
                  <span className="w-10 h-10 flex items-center justify-center shrink-0">
                    <img
                      src={m.logo}
                      alt={m.label}
                      className="w-10 h-10 object-contain"
                      onError={(e) => {
                        const el = e.currentTarget
                        el.style.display = 'none'
                        const fb = el.nextElementSibling as HTMLElement | null
                        if (fb) fb.style.display = 'inline'
                      }}
                    />
                    <span className="text-xl hidden">{m.fallback}</span>
                  </span>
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
    </section>
  )
}
