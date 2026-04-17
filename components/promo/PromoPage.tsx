'use client'

import { motion, type Variants } from 'framer-motion'
import Image from 'next/image'
import PricingSection from '@/components/landing/PricingSection'
import StickyMobileCta from '@/components/landing/StickyMobileCta'
import WhatsAppFloat from '@/components/landing/WhatsAppFloat'
import ExitIntentPopup from '@/components/landing/ExitIntentPopup'
import Button from '@/components/ui/Button'
import { trackPixelEvent } from '@/lib/pixel'

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
  },
}

interface PromoPageProps {
  price: number
  promoActive: boolean
  promoPrice: number
  productName: string
}

// --- Static data ---

const scriptSnippet = `[Hook] "Kamu masih pakai foto produk seadanya?"
[Problem] Foto yang sama, tapi fotonya beda...
[Solution] Langsung keliatan lebih mahal.`

const captionSnippet = `Foto produk kamu masih kalah saing? 😩

Upload 1 foto → jadi foto model AI
✅ 8+ style preset
✅ Langsung siap posting`

const problems = [
  'Foto produk terlihat biasa — kalah dari kompetitor',
  'Tidak menarik saat pertama kali dilihat calon pembeli',
  'Bingung bikin script, caption, atau konten jualan',
  'Sudah coba bikin konten, tapi tetap kurang meyakinkan',
]

const testimonials = [
  {
    text: 'Gila sih, foto produk jadi kayak difoto di studio profesional. Cuma butuh beberapa detik doang!',
    name: 'Rina S.',
    role: 'Creator TikTok',
    avatar: '👩',
    badge: '📈 Hemat 2+ jam per hari',
  },
  {
    text: 'Konversi affiliate naik drastis setelah pakai foto produk dari KontenStudioAI. Worth it banget.',
    name: 'Budi P.',
    role: 'Affiliator Shopee',
    avatar: '👨',
    badge: '📈 Konversi naik setelah pakai',
  },
  {
    text: 'Script & caption langsung jadi, tinggal copas. Ga perlu mikir lagi mau nulis apa. Beneran menghemat waktu.',
    name: 'Dewi A.',
    role: 'Owner Online Shop',
    avatar: '👩‍💼',
    badge: '📈 Hemat Rp500rb+ per sesi',
  },
]

export default function PromoPage({ price, promoActive, promoPrice, productName }: PromoPageProps) {
  const scrollToPricing = () => {
    trackPixelEvent('AddToCart', { contentName: 'KontenStudioAI', currency: 'IDR' })
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <main className="flex-1">
        {/* ─── HERO ─────────────────────────────────────────── */}
        <section className="relative pt-12 pb-8 sm:pt-16 sm:pb-12 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-purple-50/60 via-white to-white" />
          <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Copy */}
              <motion.div
                className="text-center lg:text-left"
                variants={fadeIn}
                initial="hidden"
                animate="visible"
              >
                <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 text-xs font-medium px-3 py-1 rounded-full mb-4">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-600" />
                  </span>
                  🔥 Harga spesial — terbatas hari ini
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-900 leading-[1.1] tracking-tight">
                  Foto Produk Biasa ={' '}
                  <span className="text-purple-600">Susah Laku</span>
                </h1>

                <p className="mt-4 text-base sm:text-lg text-zinc-600 max-w-md mx-auto lg:mx-0 leading-relaxed">
                  Ubah jadi konten siap jualan dalam hitungan detik — foto model, script, dan caption tanpa ribet desain.
                </p>

                <div className="mt-5 flex flex-col sm:flex-row gap-2.5 justify-center lg:justify-start">
                  <Button size="lg" onClick={scrollToPricing}>
                    Dapatkan Akses Sekarang
                  </Button>
                </div>

                <p className="mt-3 text-xs text-zinc-400">
                  ✔ Sekali bayar&nbsp;&nbsp;✔ Tanpa langganan&nbsp;&nbsp;✔ Langsung bisa dipakai
                </p>
              </motion.div>

              {/* Social Proof Quick Bar */}
              <motion.div
                className="flex flex-wrap justify-center lg:justify-start gap-3 mt-6 lg:hidden"
                variants={fadeIn}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.2 }}
              >
                {[
                  { icon: '🛠️', text: '6 AI Tools' },
                  { icon: '🎨', text: '8+ Style Preset' },
                  { icon: '📝', text: '4 Framework Script' },
                ].map((item) => (
                  <span key={item.text} className="inline-flex items-center gap-1.5 bg-purple-50 text-purple-700 text-[10px] font-medium px-2.5 py-1 rounded-full border border-purple-100">
                    {item.icon} {item.text}
                  </span>
                ))}
              </motion.div>

              {/* Visual — product → content */}
              <motion.div
                variants={fadeIn}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.1 }}
              >
                <div className="w-full max-w-sm mx-auto">
                  <p className="text-center text-xs text-zinc-400 mb-3 font-medium">
                    1 foto → jadi konten siap jualan
                  </p>
                  <div className="space-y-2.5">
                    {/* Product photo */}
                    <div className="bg-zinc-50 rounded-xl border border-zinc-200 p-2.5">
                      <span className="text-[10px] font-medium text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-full">
                        Foto Produk Biasa
                      </span>
                      <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-zinc-100 mt-1.5">
                        <Image
                          src="/images/before.webp"
                          alt="Foto produk asli"
                          fill
                          className="object-cover"
                          sizes="(max-width: 384px) 100vw, 384px"
                          priority
                        />
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="flex justify-center">
                      <div className="flex items-center gap-1.5 text-purple-500">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
                        </svg>
                        <span className="text-[10px] font-semibold text-purple-600">AI Generate</span>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
                        </svg>
                      </div>
                    </div>

                    {/* AI Model result (dominant) */}
                    <div className="bg-white rounded-xl border-2 border-purple-200 p-2.5 shadow-md shadow-purple-100/40 relative">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-medium text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">
                          Foto Model AI
                        </span>
                        <span className="text-[9px] font-semibold text-white bg-purple-600 px-1.5 py-0.5 rounded-full">
                          Generated
                        </span>
                      </div>
                      <div className="relative aspect-[16/10] rounded-lg overflow-hidden bg-purple-50">
                        <Image
                          src="/images/after.webp"
                          alt="Foto model AI"
                          fill
                          className="object-cover"
                          sizes="(max-width: 384px) 100vw, 384px"
                          priority
                        />
                      </div>
                    </div>

                    {/* Script + Caption side by side */}
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-white rounded-xl border border-zinc-200 p-2.5">
                        <span className="text-[10px] font-medium text-zinc-500 bg-zinc-50 px-1.5 py-0.5 rounded-full">
                          🎬 Script
                        </span>
                        <p className="text-[10px] text-zinc-400 leading-relaxed line-clamp-2 font-mono mt-1.5">
                          {scriptSnippet}
                        </p>
                      </div>
                      <div className="bg-white rounded-xl border border-zinc-200 p-2.5">
                        <span className="text-[10px] font-medium text-zinc-500 bg-zinc-50 px-1.5 py-0.5 rounded-full">
                          📝 Caption
                        </span>
                        <p className="text-[10px] text-zinc-400 leading-relaxed line-clamp-2 font-mono mt-1.5">
                          {captionSnippet}
                        </p>
                      </div>
                    </div>

                    <p className="text-center text-[10px] text-purple-500 font-medium">
                      ⚡ Siap dalam hitungan detik
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ─── SOCIAL PROOF BAR ───────────────────────────── */}
        <section className="py-4 sm:py-6 bg-purple-50/60 border-y border-purple-100 hidden sm:block">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="flex justify-center gap-8 sm:gap-12">
              {[
                { icon: '🛠️', value: '6 AI Tools', sub: 'Dalam 1 Akses' },
                { icon: '🎨', value: '8+ Style Preset', sub: 'Foto Model AI' },
                { icon: '📝', value: '4 Framework', sub: 'PAS, AIDA, BAB, CPAS' },
              ].map((item) => (
                <div key={item.value} className="text-center">
                  <p className="text-lg font-bold text-purple-700">{item.icon} {item.value}</p>
                  <p className="text-xs text-zinc-500">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── PROBLEM (SHORT) ─────────────────────────────── */}
        <section className="py-10 sm:py-14 bg-white">
          <div className="max-w-2xl mx-auto px-4 sm:px-6">
            <motion.div
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 text-center mb-6">
                Kenapa konten sering{' '}
                <span className="text-red-500">kalah?</span>
              </h2>
              <div className="space-y-3">
                {problems.map((text) => (
                  <div
                    key={text}
                    className="flex items-start gap-3 p-3 rounded-lg bg-red-50/60 border border-red-100"
                  >
                    <span className="text-red-400 mt-0.5 shrink-0">✕</span>
                    <p className="text-sm text-zinc-700">{text}</p>
                  </div>
                ))}
              </div>

              {/* Solution bridge */}
              <div className="mt-6 p-4 rounded-xl bg-purple-50 border border-purple-100 text-center">
                <p className="text-sm text-purple-700 font-medium">
                  ✅ KontenStudioAI menyelesaikan semua ini — cukup upload 1 foto, sisanya AI yang kerjakan.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ─── RESULT / OUTPUT ─────────────────────────────── */}
        <section className="py-10 sm:py-14 bg-zinc-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <motion.div
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 text-center mb-2">
                Lihat hasilnya — {' '}
                <span className="text-purple-600">langsung siap pakai</span>
              </h2>
              <p className="text-center text-sm text-zinc-500 mb-8">
                Tanpa edit ulang. Langsung bisa dipakai untuk jualan.
              </p>

              <div className="grid sm:grid-cols-3 gap-4">
                {/* Model photo */}
                <div className="bg-white rounded-xl border-2 border-purple-200 p-3 sm:col-span-1 shadow-md shadow-purple-100/30">
                  <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">
                    📸 Foto Model AI
                  </span>
                  <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-purple-50 mt-2">
                    <Image
                      src="/images/after.webp"
                      alt="Foto model AI"
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </div>
                  <p className="text-[10px] text-purple-500 font-medium mt-2 text-center">8+ style preset · Siap pakai langsung</p>
                </div>

                {/* Script */}
                <div className="bg-white rounded-xl border border-zinc-200 p-3">
                  <span className="text-xs font-medium text-zinc-500 bg-zinc-50 px-2 py-0.5 rounded-full">
                    🎬 Script (Format PAS)
                  </span>
                  <div className="bg-zinc-50 rounded-lg p-3 mt-2 text-xs text-zinc-600 leading-relaxed whitespace-pre-line font-mono line-clamp-6">
                    {scriptSnippet}
                  </div>
                  <p className="text-[10px] text-zinc-400 font-medium mt-2 text-center">4 framework tersedia · Tanpa edit ulang</p>
                </div>

                {/* Caption */}
                <div className="bg-white rounded-xl border border-zinc-200 p-3">
                  <span className="text-xs font-medium text-zinc-500 bg-zinc-50 px-2 py-0.5 rounded-full">
                    📝 Caption + SEO
                  </span>
                  <div className="bg-zinc-50 rounded-lg p-3 mt-2 text-xs text-zinc-600 leading-relaxed whitespace-pre-line font-mono line-clamp-6">
                    {captionSnippet}
                  </div>
                  <p className="text-[10px] text-zinc-400 font-medium mt-2 text-center">Multi variasi · Langsung upload</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ─── PRICING (reuse existing) ────────────────────── */}
        <PricingSection
          price={price}
          promoActive={promoActive}
          promoPrice={promoPrice}
          productName={productName}
        />

        {/* ─── SOCIAL PROOF (SHORT) ────────────────────────── */}
        <section className="py-10 sm:py-14 bg-white">
          <div className="max-w-2xl mx-auto px-4 sm:px-6">
            <motion.div
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 text-center mb-6">
                Apa kata pengguna?
              </h2>
              <div className="space-y-4">
                {testimonials.map((t) => (
                  <div key={t.name} className="bg-white rounded-xl p-5 border border-zinc-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-xl">
                        {t.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-zinc-900">{t.name}</p>
                        <p className="text-xs text-zinc-500">{t.role}</p>
                      </div>
                      <div className="ml-auto flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-zinc-700 leading-relaxed mb-3">&ldquo;{t.text}&rdquo;</p>
                    <span className="inline-block text-xs font-medium text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-100">
                      {t.badge}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ─── FINAL CTA ───────────────────────────────────── */}
        <section className="py-12 sm:py-16 bg-gradient-to-br from-purple-600 to-purple-800">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
              Kalau konten terlihat lebih rapi, peluang dilihat juga ikut naik
            </h2>
            <div className="mt-6">
              <Button
                size="lg"
                variant="secondary"
                className="bg-white text-purple-700 hover:bg-purple-50"
                onClick={scrollToPricing}
              >
                Mulai Sekarang →
              </Button>
            </div>
            <p className="mt-3 text-xs text-purple-200/80">
              Sekali bayar, akses selamanya. Tanpa langganan.
            </p>
          </div>
        </section>
      </main>

      <StickyMobileCta />
      <WhatsAppFloat />
      <ExitIntentPopup />

      {/* Minimal footer */}
      <footer className="bg-zinc-900 text-zinc-400 py-6">
        <div className="max-w-4xl mx-auto px-4 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} KontenStudioAI. Semua hak dilindungi.</p>
        </div>
      </footer>
    </>
  )
}
