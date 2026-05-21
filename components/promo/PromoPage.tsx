'use client'

import { useState } from 'react'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import StickyMobileCta from '@/components/landing/StickyMobileCta'
import WhatsAppFloat from '@/components/landing/WhatsAppFloat'
import ExitIntentPopup from '@/components/landing/ExitIntentPopup'
import Button from '@/components/ui/Button'
import { trackPixelEvent, getMetaBrowserContext } from '@/lib/pixel'
import { formatRupiah } from '@/lib/utils'
import Image from 'next/image'

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
  },
}

interface PromoPageProps {
  price: number
  promoActive: boolean
  promoPrice: number
  productName: string
}

// ─── Static data ───────────────────────────────────────────────

const painPoints = [
  'Foto produk dari supplier sama persis dengan 10.000 affiliator lain. Orang scroll → lihat foto déjà vu → langsung skip.',
  'Bikin 1 video manual butuh 30–60 menit (cari sampel, foto, edit, voiceover). Kompetitor upload 50 video sehari pakai AI.',
  'Sewa freelancer foto + script + voiceover = Rp 500rb–2jt per bulan. Modal habis sebelum komisi keluar.',
]

const tools = [
  { icon: '🖼️', title: 'AI Product Photo', desc: 'Generate foto model AI dari foto produk. 8+ preset visual, unlimited generate.' },
  { icon: '✍️', title: 'Script Generator', desc: 'Script TikTok/Reels otomatis dari nama produk. 50 script per hari, 10 detik per script.' },
  { icon: '📝', title: 'Caption Generator', desc: 'Caption + hashtag instan, multibahasa, tanpa burnout.' },
  { icon: '🎙️', title: 'Text to Voice', desc: 'Voiceover AI tanpa rekam manual. 50 voiceover per hari.' },
  { icon: '🎨', title: 'Image to Prompt', desc: 'Lihat foto kompetitor → AI generate prompt untuk replikasi style.' },
  { icon: '🎬', title: 'Video to Prompt', desc: 'Reverse-engineer video viral → blueprint untuk konten kamu.' },
]

const comparisonRows = [
  { old: 'Foto produk freelancer: Rp 150rb/produk', newCol: '✓ AI Product Photo unlimited' },
  { old: 'Caption writer: Rp 100rb/batch', newCol: '✓ Caption Generator unlimited' },
  { old: 'Script video: Rp 1jt', newCol: '✓ Script Generator unlimited' },
  { old: 'Voiceover artist: Rp 300rb', newCol: '✓ Text to Voice unlimited' },
  { old: 'Video editor: Rp 70rb/video', newCol: '✓ Image/Video to Prompt' },
]

const betaBenefits = [
  'Akses semua tools selamanya (tidak ada langganan bulanan, ever)',
  'Update tools baru gratis selamanya',
  'Akses ke Telegram founder (saya jawab langsung)',
  'Garansi 7 hari uang kembali, no questions asked',
]

const faqs = [
  {
    q: 'Apakah hasilnya benar-benar pakai AI atau template?',
    a: 'Murni AI generate. Tiap foto, script, caption unik per produk. Bukan template recycle.',
  },
  {
    q: 'Saya tidak ngerti AI / teknologi. Bisa pakai ini?',
    a: 'Bisa. Tinggal upload foto, pilih preset, klik generate. Tidak ada coding atau setting ribet. Kalau bingung, ada video tutorial di Telegram + saya jawab langsung.',
  },
  {
    q: 'Ini benar sekali bayar? Tidak ada biaya tersembunyi?',
    a: 'Iya, sekali Rp 149.000 selamanya. Tidak ada biaya bulanan, tidak ada biaya per-generate, tidak ada upgrade plan tersembunyi.',
  },
  {
    q: 'Kalau ternyata tidak cocok bagaimana?',
    a: 'Chat saya di WhatsApp dalam 7 hari pertama, uang balik 100%, tanpa pertanyaan.',
  },
  {
    q: 'Setelah bayar, kapan saya bisa pakai?',
    a: 'Akses dikirim instant ke email kamu setelah pembayaran terverifikasi (max 5 menit). Langsung bisa generate konten pertama dalam 10 menit.',
  },
]

// ─── Sub-components ────────────────────────────────────────────

const PRICING_CHECKLIST = [
  'AI Product Photo Generator',
  'Script Generator (50/hari)',
  'Caption Generator (unlimited)',
  'Text to Voice (50/hari)',
  'Image to Prompt',
  'Video to Prompt',
  'Update fitur gratis selamanya',
  'Akses selamanya tanpa batas',
]

const PAYMENT_METHODS = [
  { id: 'qris', label: 'QRIS', desc: 'GoPay, OVO, DANA, ShopeePay, dll' },
  { id: 'bri_va', label: 'BRI Virtual Account', desc: 'Transfer via BRI' },
  { id: 'bni_va', label: 'BNI Virtual Account', desc: 'Transfer via BNI' },
  { id: 'cimb_niaga_va', label: 'CIMB Niaga Virtual Account', desc: 'Transfer via CIMB Niaga' },
] as const

function CheckoutModal({
  price,
  promoActive,
  promoPrice,
  productName,
  onClose,
}: {
  price: number
  promoActive: boolean
  promoPrice: number
  productName: string
  onClose: () => void
}) {
  const displayPrice = promoActive ? promoPrice : price
  const [step, setStep] = useState<'form' | 'method'>('form')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    trackPixelEvent('InitiateCheckout', { contentName: 'KontenStudioAI', currency: 'IDR', value: displayPrice })
    setStep('method')
  }

  const handleMethod = async (methodId: string) => {
    setLoading(true)
    setError('')
    const { fbc, fbp } = getMetaBrowserContext()
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: name,
          customerEmail: email,
          paymentMethod: methodId,
          addUpsell: false,
          fbc,
          fbp,
        }),
      })
      const data = await res.json()
      if (data.invoice_id) {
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
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" role="dialog" aria-modal="true" aria-label="Checkout">
      <div className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="relative w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-5 flex items-start justify-between">
          <div>
            <p className="text-purple-200 text-xs mb-1">{productName}</p>
            <p className="text-white text-3xl font-extrabold">{formatRupiah(displayPrice)}</p>
            <p className="text-purple-200 text-xs mt-0.5">Sekali bayar · Tanpa langganan</p>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white p-1 rounded-lg transition-colors mt-0.5" aria-label="Tutup">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="px-6 py-5">
          {step === 'form' ? (
            <form onSubmit={handleFormSubmit} className="space-y-3">
              <p className="text-sm font-semibold text-zinc-900 mb-1">Masukkan data kamu:</p>
              {error && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">{error}</p>
              )}
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama lengkap"
                className="w-full px-4 py-3 rounded-xl border border-zinc-300 text-zinc-900 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                autoFocus
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email aktif (akses dikirim ke sini)"
                className="w-full px-4 py-3 rounded-xl border border-zinc-300 text-zinc-900 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
              />
              <Button type="submit" size="lg" className="w-full">
                Pilih Metode Pembayaran →
              </Button>
              <p className="text-[11px] text-center text-zinc-400">🔒 Data kamu aman. Tidak akan dibagikan ke pihak manapun.</p>
            </form>
          ) : (
            <div>
              <p className="text-sm font-semibold text-zinc-900 mb-4">Pilih metode pembayaran:</p>
              {error && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-lg mb-3">{error}</p>
              )}
              {loading ? (
                <div className="text-center py-10 text-zinc-500 text-sm">Memproses pesanan...</div>
              ) : (
                <div className="space-y-2">
                  {PAYMENT_METHODS.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => handleMethod(m.id)}
                      className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl border border-zinc-200 hover:border-purple-400 hover:bg-purple-50/40 text-left transition-all group"
                    >
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-zinc-900 group-hover:text-purple-700">{m.label}</p>
                        <p className="text-xs text-zinc-400">{m.desc}</p>
                      </div>
                      <svg className="w-4 h-4 text-zinc-300 group-hover:text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  ))}
                </div>
              )}
              {!loading && (
                <button onClick={() => setStep('form')} className="mt-4 text-xs text-zinc-400 hover:text-zinc-600 flex items-center gap-1 transition-colors">
                  ← Ubah data
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}


function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="border border-zinc-200 rounded-xl overflow-hidden">
      <button
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left bg-white hover:bg-purple-50/40 transition-colors"
        onClick={onToggle}
        aria-expanded={open}
      >
        <span className="text-sm font-semibold text-zinc-900">{q}</span>
        <span className={`shrink-0 text-purple-600 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="px-5 py-4 text-sm text-zinc-600 leading-relaxed border-t border-zinc-100 bg-white">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function VideoPlayer({ youtubeId, label }: { youtubeId: string; label: string }) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="rounded-2xl overflow-hidden bg-zinc-900 aspect-video relative shadow-xl shadow-zinc-900/10">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&iv_load_policy=3&color=white&playsinline=1`}
          className="absolute inset-0 w-full h-full"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          title={label}
        />
      ) : (
        <button
          onClick={() => setPlaying(true)}
          className="absolute inset-0 w-full h-full group"
          aria-label={`Play video: ${label}`}
        >
          {/* YouTube maxres thumbnail — loads fast, no iframe overhead */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`}
            alt={label}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
          {/* Subtle dark gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent group-hover:from-black/40 transition-colors" />
          {/* Custom play button — purple-branded, no YouTube red */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div className="w-20 h-20 rounded-full bg-white/95 group-hover:bg-white group-hover:scale-110 transition-all duration-200 shadow-2xl flex items-center justify-center">
              <svg className="w-9 h-9 text-purple-600 ml-1.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <p className="text-sm font-medium text-white drop-shadow-md text-center px-6">{label}</p>
          </div>
        </button>
      )}
    </div>
  )
}

// ─── Main Component ────────────────────────────────────────────

export default function PromoPage({ price, promoActive, promoPrice, productName }: PromoPageProps) {
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null)

  const scrollToPricing = () => {
    trackPixelEvent('AddToCart', { contentName: 'KontenStudioAI', currency: 'IDR' })
    setCheckoutOpen(true)
  }

  return (
    <>
      <main className="flex-1">

        {/* ═══════════════════════════════════════════════════════ */}
        {/* SECTION 1 — HERO                                       */}
        {/* ═══════════════════════════════════════════════════════ */}
        <section className="relative pt-14 pb-10 sm:pt-20 sm:pb-16 overflow-hidden bg-gradient-to-b from-purple-50/70 via-white to-white">
          <div className="relative max-w-[720px] mx-auto px-4 sm:px-6 text-center">
            <motion.div variants={fadeIn} initial="hidden" animate="visible">
              <span className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
                🚀 Founder&apos;s Launch · Harga early adopter
              </span>
            </motion.div>
            <motion.h1
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.05 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-900 leading-[1.1] tracking-tight"
            >
              Upload 50 Produk Affiliasi{' '}
              <span className="text-purple-600">Per Hari.</span>{' '}
              Sendirian.
            </motion.h1>
            <motion.p
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.1 }}
              className="mt-4 text-base sm:text-lg text-zinc-600 max-w-[540px] mx-auto leading-relaxed"
            >
              Tanpa sampel. Tanpa freelancer. Tanpa skill editing. Cuma butuh foto produk dari
              supplier — AI yang kerjakan sisanya dalam 2 menit.
            </motion.p>
            <motion.div
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.15 }}
              className="mt-8 max-w-lg mx-auto"
            >
              <VideoPlayer youtubeId="WpK8WuQqkmQ" label="Demo: Upload foto → Generate → Download (30 detik)" />
            </motion.div>
            <motion.div
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.2 }}
              className="mt-8"
            >
              <Button size="lg" onClick={scrollToPricing} className="text-base px-10">
                Akses Sekarang — Rp 149.000 →
              </Button>
            </motion.div>
            <motion.div
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.25 }}
              className="mt-4 flex flex-col sm:flex-row sm:justify-center gap-2 sm:gap-5"
            >
              {['Sekali bayar, akses selamanya', 'Garansi 7 hari uang kembali', 'Aktif instant setelah bayar'].map((item) => (
                <span key={item} className="flex items-center justify-center gap-1.5 text-sm text-zinc-700">
                  <span className="text-emerald-500 font-bold" aria-hidden="true">✓</span>{item}
                </span>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════ */}
        {/* SECTION 2 — PAIN AGITATION                             */}
        {/* ═══════════════════════════════════════════════════════ */}
        <section className="py-12 sm:py-20 bg-white">
          <div className="max-w-[720px] mx-auto px-4 sm:px-6">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 text-center mb-8">
                Kenapa CTR konten affiliasimu rendah?
              </h2>
              <div className="space-y-4">
                {painPoints.map((text, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-red-50/60 border border-red-100">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-red-100 text-red-500 flex items-center justify-center text-xs font-bold mt-0.5 select-none" aria-hidden="true">✕</span>
                    <p className="text-sm text-zinc-700 leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-center text-base font-bold text-zinc-900">
                Masalahnya bukan kamu kurang rajin — toolsnya yang sudah berbeda zaman.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════ */}
        {/* SECTION 3 — SOLUTION REVEAL                            */}
        {/* ═══════════════════════════════════════════════════════ */}
        <section className="py-12 sm:py-20 bg-purple-50/40">
          <div className="max-w-[720px] mx-auto px-4 sm:px-6 text-center">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 mb-4">
                Kenalin: KontenStudioAI
              </h2>
              <p className="text-base text-zinc-600 max-w-[540px] mx-auto leading-relaxed">
                Tool yang pakai AI untuk generate foto model, script TikTok, caption, dan voiceover
                dari 1 foto produk. Hasilnya unik per produk, kualitas studio, dalam 2 menit. Cukup
                upload, pilih preset, klik generate.
              </p>
              <button
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                className="mt-6 inline-flex items-center gap-1.5 text-purple-600 font-semibold text-sm hover:text-purple-700 transition-colors"
              >
                Lihat Cara Kerjanya ↓
              </button>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════ */}
        {/* SECTION 4 — HOW IT WORKS / DEMO                        */}
        {/* ═══════════════════════════════════════════════════════ */}
        <section id="how-it-works" className="py-12 sm:py-20 bg-white">
          <div className="max-w-[720px] mx-auto px-4 sm:px-6">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 text-center mb-10">
                3 Langkah dari Foto Supplier ke Konten Siap Upload
              </h2>
              <div className="space-y-6">
                {[
                  { n: '1', title: 'Upload foto produk', desc: 'Screenshot dari Shopee/Tokopedia juga bisa. Tidak perlu sampel fisik.' },
                  { n: '2', title: 'Pilih preset visual', desc: '8 preset siap pakai (mirror selfie, in-car, butik, outdoor, dll) — atau bikin preset sendiri.' },
                  { n: '3', title: 'Klik Generate, download hasilnya', desc: 'Foto AI + script TikTok + caption + voiceover, semua dalam 1 paket. Siap upload.' },
                ].map((step) => (
                  <div key={step.n} className="flex items-start gap-5">
                    <div className="shrink-0 w-10 h-10 rounded-full bg-purple-600 text-white font-bold text-lg flex items-center justify-center shadow-md shadow-purple-500/20">
                      {step.n}
                    </div>
                    <div className="pt-1">
                      <h3 className="text-base font-bold text-zinc-900">{step.title}</h3>
                      <p className="text-sm text-zinc-600 mt-1 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════ */}
        {/* SECTION 5 — OUTPUT SHOWCASE                            */}
        {/* ═══════════════════════════════════════════════════════ */}
        <section className="py-12 sm:py-20 bg-zinc-50">
          <div className="max-w-[720px] mx-auto px-4 sm:px-6">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 text-center mb-2">
                Hasil yang Akan Kamu Produksi
              </h2>
              <p className="text-center text-sm text-zinc-500 mb-8">
                Semua gambar di bawah ini di-generate pakai KontenStudioAI dari foto produk biasa.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-xl overflow-hidden relative bg-purple-100"
                  >
                    <Image
                      src={`/images/showcase/showcase-${String(i + 1).padStart(2, '0')}.webp`}
                      alt={`Hasil AI showcase ${i + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <p className="mt-6 text-center text-sm text-zinc-500">
                Tidak ada satu pun model nyata. Tidak ada studio fisik. Tidak ada photographer.
                Cukup foto produk + 2 menit.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════ */}
        {/* SECTION 6 — TOOLS LIST                                 */}
        {/* ═══════════════════════════════════════════════════════ */}
        <section className="py-12 sm:py-20 bg-white">
          <div className="max-w-[720px] mx-auto px-4 sm:px-6">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 text-center mb-10">
                6 Tools, 1 Harga, Akses Selamanya
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tools.map((tool) => (
                  <div
                    key={tool.title}
                    className="flex items-start gap-4 p-5 rounded-2xl border border-zinc-100 bg-white shadow-sm hover:border-purple-200 hover:shadow-md hover:shadow-purple-100/30 transition-all"
                  >
                    <span className="text-[32px] leading-none shrink-0" aria-hidden="true">{tool.icon}</span>
                    <div>
                      <h3 className="text-sm font-bold text-zinc-900">{tool.title}</h3>
                      <p className="text-xs text-zinc-500 mt-1 leading-relaxed">{tool.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-start gap-4 p-5 rounded-2xl border-2 border-dashed border-purple-200 bg-purple-50/40">
                <span className="text-[32px] leading-none shrink-0" aria-hidden="true">🎁</span>
                <div>
                  <h3 className="text-sm font-bold text-zinc-900">Komunitas Telegram Eksklusif</h3>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed">Q&amp;A, update tools, networking affiliator</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════ */}
        {/* SECTION 7 — FOUNDER STORY                              */}
        {/* ═══════════════════════════════════════════════════════ */}
        <section className="py-12 sm:py-20 bg-purple-50/40">
          <div className="max-w-[720px] mx-auto px-4 sm:px-6">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 text-center mb-10">
                Kenapa Saya Bikin Tool Ini
              </h2>
              <div className="flex flex-col sm:flex-row items-start gap-8 mb-8">
                <div className="shrink-0 mx-auto sm:mx-0">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg relative">
                    <Image
                      src="/images/founder.svg"
                      alt="Foto founder"
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                </div>
                <p className="text-sm font-semibold text-zinc-900 self-center sm:self-start sm:mt-2">Halo, saya <strong>[Nama Founder]</strong>.</p>
              </div>
              <blockquote className="border-l-4 border-purple-400 pl-6 space-y-4 text-sm text-zinc-700 leading-relaxed">
                <p>
                  Saya sendiri pernah jadi affiliator yang stuck di 5 produk per hari. Pulang
                  kerja jam 6 sore, edit video sampai jam 12 malam, GMV stagnan di angka kecil.
                  Sementara di FYP saya lihat akun-akun affiliator yang upload puluhan video
                  sehari — mustahil rasanya.
                </p>
                <p>
                  Setelah research, saya sadar: mereka tidak lebih rajin. Mereka pakai stack
                  tools AI yang dibangun untuk speed. Saya coba rakit sendiri — bayar Midjourney,
                  ChatGPT, ElevenLabs, Canva Pro — total Rp 1,2jt per bulan. Mahal, ribet, harus
                  pindah-pindah app.
                </p>
                <p>
                  Akhirnya saya bikin sendiri tool yang gabungkan semuanya jadi 1, untuk
                  affiliator Indonesia, dengan harga sekali bayar. Itulah KontenStudioAI.
                  Sekarang saya pakai sendiri tiap hari, dan saya buka untuk affiliator lain yang
                  mau scale tanpa burnout.
                </p>
                <footer className="mt-2">
                  <p className="font-semibold text-zinc-900">— [Nama], Founder KontenStudioAI</p>
                </footer>
              </blockquote>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════ */}
        {/* SECTION 8 — FOUNDER'S BETA DISCLOSURE                  */}
        {/* ═══════════════════════════════════════════════════════ */}
        <section className="py-12 sm:py-20 bg-white">
          <div className="max-w-[720px] mx-auto px-4 sm:px-6">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
              <div className="border-2 border-purple-300 rounded-2xl p-7 sm:p-10 bg-white shadow-lg shadow-purple-100/30">
                <div className="flex justify-center mb-5">
                  <span className="inline-flex items-center gap-2 bg-purple-600 text-white text-xs font-bold px-4 py-2 rounded-full tracking-wide">
                    🟣 BETA LAUNCH · APRIL 2026
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 text-center mb-5">
                  Kamu Salah Satu yang Pertama
                </h2>
                <p className="text-sm text-zinc-600 leading-relaxed mb-4">
                  Tool ini baru launch April 2026. Saat ini 100 slot{' '}
                  <strong>founder&apos;s price Rp 149.000</strong> dibuka untuk early adopter.
                  Setelah 100 slot terisi, harga naik ke <strong>Rp 299.000</strong>.
                </p>
                <p className="text-sm text-zinc-600 leading-relaxed mb-6">
                  Kenapa harganya murah di awal? Karena saya butuh feedback langsung dari user
                  pertama untuk improve produk. Sebagai gantinya, kamu dapat:
                </p>
                <ul className="space-y-3 mb-8">
                  {betaBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 text-sm text-zinc-700">
                      <span className="text-emerald-500 font-bold shrink-0 mt-0.5" aria-hidden="true">✓</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-6 py-4">
                  <span className="text-amber-700 font-semibold text-sm">Slot tersisa:</span>
                  <span className="text-2xl font-extrabold text-amber-700">87 / 100</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════ */}
        {/* SECTION 9 — VALUE BREAKDOWN                            */}
        {/* ═══════════════════════════════════════════════════════ */}
        <section className="py-12 sm:py-20 bg-purple-50/40">
          <div className="max-w-[720px] mx-auto px-4 sm:px-6">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 text-center mb-8">
                Bandingkan: Cara Lama vs Cara Baru
              </h2>
              <div className="rounded-2xl overflow-hidden border border-zinc-200 shadow-sm mb-8">
                <div className="grid grid-cols-2">
                  <div className="bg-zinc-100 px-4 py-3 border-b border-zinc-200">
                    <p className="text-[11px] font-bold text-zinc-600 uppercase tracking-wide">Cara Lama (Per Bulan)</p>
                  </div>
                  <div className="bg-emerald-50 px-4 py-3 border-b border-zinc-200">
                    <p className="text-[11px] font-bold text-emerald-600 uppercase tracking-wide">Pakai KontenStudioAI</p>
                  </div>
                  {comparisonRows.map((row, i) => (
                    <>
                      <div key={`old-${i}`} className={`px-4 py-3 text-xs text-zinc-600 border-b border-zinc-100 ${i % 2 === 0 ? 'bg-white' : 'bg-zinc-50'}`}>
                        {row.old}
                      </div>
                      <div key={`new-${i}`} className={`px-4 py-3 text-xs text-emerald-700 font-medium border-b border-zinc-100 ${i % 2 === 0 ? 'bg-white' : 'bg-emerald-50/30'}`}>
                        {row.newCol}
                      </div>
                    </>
                  ))}
                  <div className="px-4 py-3 bg-zinc-100 text-xs font-bold text-zinc-700">
                    Total: Rp 1,5–2jt / bulan
                  </div>
                  <div className="px-4 py-3 bg-emerald-50 text-xs font-bold text-emerald-700">
                    Rp 149.000 SEKALI
                  </div>
                </div>
              </div>
              <p className="text-center font-bold text-zinc-900">Investasi sekali. Akses selamanya.</p>
            </motion.div>
          </div>
        </section>

        {/* ─── Pricing Card ────────────────────────────────────── */}
        <section id="pricing" className="py-12 sm:py-20 bg-zinc-50">
          <div className="max-w-[480px] mx-auto px-4 sm:px-6">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
              <div className="bg-white rounded-3xl shadow-xl border border-zinc-200 overflow-hidden">
                {/* Pricing header */}
                <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-6 text-center">
                  <p className="text-purple-200 text-xs mb-2 font-medium">{productName}</p>
                  {promoActive && (
                    <p className="text-purple-300 text-base line-through mb-0.5">{formatRupiah(price)}</p>
                  )}
                  <p className="text-4xl font-extrabold text-white">{formatRupiah(promoActive ? promoPrice : price)}</p>
                  <p className="text-purple-200 text-xs mt-1.5">Sekali bayar · Tanpa langganan · Selamanya</p>
                </div>
                {/* Checklist */}
                <div className="px-6 py-6">
                  <ul className="space-y-2.5 mb-5">
                    {PRICING_CHECKLIST.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        <span className="text-sm text-zinc-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                  {/* Guarantee */}
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 flex items-center gap-2.5 mb-5">
                    <span className="text-emerald-600 text-lg shrink-0" aria-hidden="true">🛡️</span>
                    <p className="text-xs text-emerald-800 font-medium">Garansi 7 hari uang kembali — no questions asked</p>
                  </div>
                  {/* CTA */}
                  <Button size="lg" className="w-full" onClick={scrollToPricing}>
                    Beli Sekarang — {formatRupiah(promoActive ? promoPrice : price)} →
                  </Button>
                  <p className="text-[11px] text-center text-zinc-400 mt-3">
                    Tersedia: QRIS · BRI · BNI · CIMB Niaga
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Checkout Modal */}
        <AnimatePresence>
          {checkoutOpen && (
            <CheckoutModal
              price={price}
              promoActive={promoActive}
              promoPrice={promoPrice}
              productName={productName}
              onClose={() => setCheckoutOpen(false)}
            />
          )}
        </AnimatePresence>


        {/* ═══════════════════════════════════════════════════════ */}
        {/* SECTION 10 — RISK REVERSAL / GUARANTEE                 */}
        {/* ═══════════════════════════════════════════════════════ */}
        <section className="py-12 sm:py-20 bg-white">
          <div className="max-w-[720px] mx-auto px-4 sm:px-6 text-center">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-3xl mx-auto mb-5" aria-hidden="true">
                🛡️
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 mb-4">
                Garansi 7 Hari Uang Kembali
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed max-w-md mx-auto mb-4">
                Coba semua tools selama 7 hari. Kalau merasa tidak sesuai ekspektasi karena alasan
                apapun — bahkan kalau cuma &ldquo;feeling-nya kurang cocok&rdquo; — chat saya di
                WhatsApp, uang balik 100%, tanpa pertanyaan.
              </p>
              <p className="text-sm text-zinc-600 leading-relaxed max-w-md mx-auto mb-8">
                Saya bisa kasih garansi ini karena saya yakin produknya. Risiko ada di saya, bukan di kamu.
              </p>
              <a
                href="https://wa.me/628XXXXXXXXXX?text=Halo%2C+saya+mau+refund+KontenStudioAI"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors min-h-[48px]"
              >
                <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Hubungi via WhatsApp →
              </a>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════ */}
        {/* SECTION 11 — FAQ                                       */}
        {/* ═══════════════════════════════════════════════════════ */}
        <section className="py-12 sm:py-20 bg-zinc-50">
          <div className="max-w-[720px] mx-auto px-4 sm:px-6">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 text-center mb-8">
                Pertanyaan yang Sering Ditanya
              </h2>
              <div className="space-y-3">
                {faqs.map((item, idx) => (
                  <FaqItem
                    key={item.q}
                    q={item.q}
                    a={item.a}
                    open={openFaqIdx === idx}
                    onToggle={() => setOpenFaqIdx(openFaqIdx === idx ? null : idx)}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════ */}
        {/* SECTION 12 — FINAL CTA                                 */}
        {/* ═══════════════════════════════════════════════════════ */}
        <section className="py-14 sm:py-24 bg-gradient-to-br from-purple-600 to-purple-800">
          <div className="max-w-[720px] mx-auto px-4 sm:px-6 text-center">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug mb-4">
                Mulai Produksi Konten 50× Lebih Cepat. Hari Ini.
              </h2>
              <p className="text-purple-200 text-sm mb-8 max-w-md mx-auto leading-relaxed">
                100 slot founder&apos;s price. Setelah itu naik ke Rp 299.000. Garansi 7 hari uang
                kembali — jadi tidak ada risiko untuk coba.
              </p>
              <Button
                size="lg"
                className="bg-white text-purple-700 hover:bg-purple-50 text-base"
                onClick={scrollToPricing}
              >
                Ambil Founder&apos;s Price — Rp 149.000 →
              </Button>
              <p className="mt-5 text-xs text-purple-200/80">
                🔒 Pembayaran aman · 📧 Akses instant · 💬 Support founder
              </p>
            </motion.div>
          </div>
        </section>

      </main>

      <StickyMobileCta
        ctaText="Akses Sekarang — Rp 149.000"
        subText="Harga naik ke Rp 299.000 setelah 100 slot"
      />
      <WhatsAppFloat />
      <ExitIntentPopup onCta={() => setCheckoutOpen(true)} />

      <footer className="bg-zinc-900 text-zinc-400 py-8">
        <div className="max-w-[720px] mx-auto px-4 text-center">
          <p className="text-sm font-medium text-zinc-300 mb-2">KontenStudioAI</p>
          <p className="text-xs">&copy; {new Date().getFullYear()} KontenStudioAI. Semua hak dilindungi.</p>
        </div>
      </footer>
    </>
  )
}
