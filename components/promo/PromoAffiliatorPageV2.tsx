'use client'

import Image from 'next/image'
import PricingSection from '@/components/landing/PricingSection'
import StickyMobileCta from '@/components/landing/StickyMobileCta'
import ExitIntentPopup from '@/components/landing/ExitIntentPopup'
import Button from '@/components/ui/Button'
import { formatRupiah } from '@/lib/utils'
import { trackPixelEvent } from '@/lib/pixel'
import { Sparkles, Clapperboard } from 'lucide-react'

interface PromoAffiliatorPageV2Props {
  price: number
  promoActive: boolean
  promoPrice: number
  productName: string
}

export default function PromoAffiliatorPageV2({
  price,
  promoActive,
  promoPrice,
  productName,
}: PromoAffiliatorPageV2Props) {
  const displayPrice = promoActive ? promoPrice : price

  const scrollToPricing = () => {
    trackPixelEvent('AddToCart', { contentName: 'KontenStudioAI', currency: 'IDR' })
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <main className="flex-1">

        {/* ═══════════════════════════════════════════════
            HERO — The full 20-second pitch. Above the fold.
            Must convert on its own without scrolling.
        ═══════════════════════════════════════════════ */}
        <section className="relative pt-8 pb-8 sm:pt-14 sm:pb-12 overflow-hidden bg-white">
          <div className="absolute inset-0 bg-gradient-to-b from-purple-50/50 via-white to-white pointer-events-none" />
          <div className="relative max-w-lg mx-auto px-5 sm:px-6">

            {/* Micro social proof — topmost, 1 line */}
            <p className="text-center text-[11px] text-zinc-500 font-medium mb-4">
              ⭐ 500+ affiliator sudah pakai &nbsp;·&nbsp; 15.000+ konten digenerate
            </p>

            {/* Eyebrow tag */}
            <div className="text-center mb-3">
              <span className="inline-flex items-center gap-1.5 bg-purple-100 text-purple-700 text-xs font-bold px-3 py-1 rounded-full">
                Tools WAJIB Affiliator &amp; Dropshipper
              </span>
            </div>

            {/* Headline — identity-first, pain recognition */}
            <h1 className="text-[1.75rem] sm:text-[2rem] lg:text-[2.25rem] font-extrabold text-zinc-900 leading-[1.1] tracking-tight text-center">
              Sudah posting tiap hari.<br />
              Sudah coba berbagai produk.<br />
              <span className="text-red-500">Tapi komisimu masih segitu-segitu aja?</span>
            </h1>

            {/* Subheadline — empathy + pivot to productivity */}
            <p className="mt-3 text-sm sm:text-base text-zinc-600 text-center leading-relaxed max-w-md mx-auto">
              Bukan karena kamu kurang rajin.<br /><br />
              Yang menang di affiliasi bukan yang paling rajin — yang paling{' '}
              <strong className="text-zinc-900">produktif</strong>.{' '}
              Dan bottleneck produktivitas kamu ada di satu tempat yang mungkin belum pernah kamu sadari.
            </p>

            {/* Before → After visual — THE core proof */}
            <div className="mt-6 flex items-center gap-2 sm:gap-3 max-w-sm mx-auto">
              {/* Before */}
              <div className="flex-1 min-w-0">
                <div className="bg-red-50 border border-red-200 rounded-xl p-2 text-center">
                  <p className="text-[9px] font-bold text-red-600 uppercase tracking-wider mb-1.5">Foto Supplier</p>
                  <div className="relative aspect-square rounded-lg overflow-hidden bg-zinc-100">
                    <Image
                      src="/images/before.webp"
                      alt="Foto produk flat dari supplier"
                      fill
                      className="object-cover"
                      sizes="140px"
                      priority
                    />
                  </div>
                  <p className="text-[9px] text-red-400 mt-1.5 font-medium">sama dgn ribuan orang</p>
                </div>
              </div>

              {/* Arrow + AI badge */}
              <div className="flex flex-col items-center gap-1 shrink-0">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center shadow-lg shadow-purple-500/30 animate-pulse">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <span className="text-[9px] font-bold text-purple-600">~2 mnt</span>
              </div>

              {/* After */}
              <div className="flex-1 min-w-0">
                <div className="bg-green-50 border-2 border-green-300 rounded-xl p-2 text-center shadow-sm shadow-green-200/40">
                  <p className="text-[9px] font-bold text-green-700 uppercase tracking-wider mb-1.5">Foto Model AI Kamu</p>
                  <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-purple-50">
                    <Image
                      src="/images/after.webp"
                      alt="Foto model AI memakai produk, unik hanya milik kamu"
                      fill
                      className="object-cover"
                      sizes="140px"
                      priority
                    />
                  </div>
                  <p className="text-[9px] text-green-600 font-bold mt-1.5">cuma kamu yang punya ✓</p>
                </div>
              </div>
            </div>

            {/* Proposition statement — what the product does */}
            <div className="mt-3 text-center">
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                KontenStudioAI mengubah 1 foto supplier biasa menjadi{' '}
                <strong className="text-zinc-900">foto model AI + script + caption</strong> dalam{' '}
                <strong className="text-purple-700">~2 menit</strong>.
              </p>
              <p className="text-xs sm:text-sm text-zinc-700 mt-1 font-semibold">
                50 produk sehari. Sendirian. Tanpa freelancer. Tanpa desainer.
              </p>
            </div>

            {/* CTA — primary, with price */}
            <div className="mt-6">
              <Button
                size="lg"
                onClick={scrollToPricing}
                className="w-full text-base py-4 bg-purple-600 hover:bg-purple-700 shadow-lg shadow-purple-500/25"
              >
                Mulai Sekarang · {formatRupiah(displayPrice)} Sekali Bayar
              </Button>
              <div className="mt-2.5 flex flex-wrap justify-center gap-x-3 gap-y-1 text-[11px] text-zinc-400">
                <span>✔ Unlimited produk</span>
                <span>✔ Sekali bayar selamanya</span>
                <span>✔ 6 AI tools</span>
                <span>✔ ~2 menit per produk</span>
                <span>✔ Garansi 7 hari uang kembali</span>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════
            PROBLEM — 3 lines, scannable in 5 seconds
        ═══════════════════════════════════════════════ */}
        <section className="py-8 sm:py-10 bg-zinc-900 text-white">
          <div className="max-w-lg mx-auto px-5 sm:px-6">
            <h2 className="text-lg sm:text-xl font-bold text-center mb-1">
              Kenapa kamu stuck di{' '}
              <span className="text-red-400">3-5 produk/hari</span>?
            </h2>
            <p className="text-xs text-zinc-400 text-center mb-5">Ini 3 alasannya.</p>

            <div className="space-y-3">
              {[
                {
                  emoji: '📸',
                  text: 'Foto supplier sama persis dengan ribuan affiliator lain → konten pasaran, CTR rendah, link nggak diklik',
                },
                {
                  emoji: '⏱️',
                  text: '1 produk = 30-60 menit bikin konten manual → mau 50 produk berarti 25-50 jam?',
                },
                {
                  emoji: '💸',
                  text: 'Hire freelancer untuk 50 produk/bulan = Rp 5-10 juta → nggak masuk akal untuk affiliator',
                },
              ].map((item) => (
                <div key={item.emoji} className="flex items-start gap-3 bg-zinc-800/70 rounded-xl px-4 py-3 border border-zinc-700/50">
                  <span className="text-lg shrink-0 mt-0.5">{item.emoji}</span>
                  <p className="text-sm text-zinc-200 leading-snug">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 bg-purple-900/40 border border-purple-700/50 rounded-xl px-4 py-3.5 text-center">
              <p className="text-sm font-bold text-white">
                Rumus affiliator:{' '}
                <span className="text-purple-300">lebih banyak produk × konten unik</span>{' '}
                = lebih banyak komisi.
              </p>
              <p className="text-xs text-zinc-400 mt-1">
                KontenStudioAI selesaikan keduanya dalam ~2 menit per produk.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════
            HOW IT WORKS — 3 steps, no fluff
        ═══════════════════════════════════════════════ */}
        <section className="py-8 sm:py-10 bg-white">
          <div className="max-w-lg mx-auto px-5 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 text-center mb-2">
              Cara pakainya{' '}
              <span className="text-purple-600">gampang banget</span>
            </h2>
            <p className="text-sm text-zinc-500 text-center mb-6 max-w-sm mx-auto">
              Nggak perlu belajar desain atau copywriting. Tinggal upload → klik → jadi.
            </p>

            <div className="grid grid-cols-3 gap-3 text-center">
              {[
                { step: '1', time: '10 dtk', label: 'Ambil foto produk dari supplier / marketplace', bg: 'bg-zinc-100', text: 'text-zinc-600' },
                { step: '2', time: '30 dtk', label: 'AI generate foto model + script + caption', bg: 'bg-purple-100', text: 'text-purple-700' },
                { step: '3', time: '30 dtk', label: 'Download → tempel link affiliasi → posting', bg: 'bg-green-100', text: 'text-green-700' },
              ].map((s) => (
                <div key={s.step} className="flex flex-col items-center gap-2">
                  <div className={`w-10 h-10 rounded-full ${s.bg} ${s.text} flex items-center justify-center text-lg font-extrabold`}>
                    {s.step}
                  </div>
                  <span className={`text-[10px] font-bold ${s.text} bg-opacity-60 ${s.bg} px-2 py-0.5 rounded-full`}>
                    ~{s.time}
                  </span>
                  <p className="text-xs text-zinc-600 leading-snug">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Stats row */}
            <div className="mt-6 grid grid-cols-3 gap-2 text-center">
              {[
                { value: '~2 mnt', label: 'per produk' },
                { value: '30+', label: 'produk/jam' },
                { value: '100+', label: 'produk/hari' },
              ].map((stat) => (
                <div key={stat.label} className="bg-purple-50 border border-purple-100 rounded-xl py-3">
                  <p className="text-xl font-extrabold text-purple-700">{stat.value}</p>
                  <p className="text-[10px] text-zinc-500 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Style variations — moved from hero */}
            <div className="mt-5 bg-zinc-50 rounded-2xl border border-zinc-200 p-3">
              <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider text-center mb-2.5">
                1 foto → banyak gaya konten
              </p>
              <div className="flex gap-2 overflow-x-auto snap-x snap-mandatory pb-1 scrollbar-hide">
                {[
                  { src: '/images/style-cafe.webp', label: 'Cafe Aesthetic' },
                  { src: '/images/style-car.webp', label: 'Selfie di Mobil' },
                  { src: '/images/style-mirror.webp', label: 'Mirror Selfie' },
                  { src: '/images/style-outdoor.webp', label: 'Outdoor Nature' },
                ].map((style) => (
                  <div key={style.label} className="snap-start shrink-0 w-[76px]">
                    <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-zinc-200 border border-zinc-300">
                      <Image src={style.src} alt={`Style: ${style.label}`} fill className="object-cover" sizes="76px" />
                    </div>
                    <p className="text-[8px] text-zinc-500 text-center mt-1 font-medium leading-tight">{style.label}</p>
                  </div>
                ))}
              </div>
              <p className="text-[9px] text-zinc-400 text-center mt-1.5">8 style preset · variasi unlimited · 6 tools total</p>
            </div>

            <div className="mt-5 text-center">
              <Button size="md" onClick={scrollToPricing} className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 shadow-lg shadow-purple-500/25">
                Ambil Akses — {formatRupiah(displayPrice)} Sekali Bayar →
              </Button>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════
            BONUS — Compact, value-stacking before pricing
        ═══════════════════════════════════════════════ */}
        <section className="py-7 sm:py-9 bg-zinc-50">
          <div className="max-w-lg mx-auto px-5 sm:px-6">
            <div className="text-center mb-4">
              <span className="inline-flex items-center gap-1.5 bg-purple-100 text-purple-700 text-xs font-bold px-3 py-1 rounded-full">
                🎁 2 Bonus — Sudah Termasuk, Tanpa Biaya Tambahan
              </span>
            </div>

            <div className="space-y-3">
              {/* Bonus 1: Telegram */}
              <div className="bg-white rounded-xl border border-zinc-200 p-4 flex items-start gap-3">
                <div className="w-10 h-10 bg-[#2AABEE] rounded-xl flex items-center justify-center text-white shrink-0">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <p className="text-sm font-bold text-zinc-900">Grup Komunitas Affiliator (Telegram)</p>
                    <span className="text-[10px] font-bold text-green-600 bg-green-50 border border-green-200 px-2 py-0.5 rounded-full shrink-0">GRATIS</span>
                  </div>
                  <p className="text-xs text-zinc-500 leading-snug">
                    Produk winning terbaru, support cepat dari tim, dan networking sesama affiliator aktif.
                    Kalau stuck, kamu tidak sendirian.
                  </p>
                </div>
              </div>

              {/* Bonus 2: Leonardo AI */}
              <div className="bg-white rounded-xl border border-amber-200 p-4 flex items-start gap-3">
                <div className="w-10 h-10 bg-amber-400 rounded-xl flex items-center justify-center text-zinc-900 shrink-0">
                  <Clapperboard className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <p className="text-sm font-bold text-zinc-900">Video Produk Unlimited di Leonardo AI — Gratis</p>
                    <span className="text-[10px] font-bold text-green-600 bg-green-50 border border-green-200 px-2 py-0.5 rounded-full shrink-0">GRATIS</span>
                  </div>
                  <p className="text-xs text-zinc-500 leading-snug">
                    Panduan dapat token Leonardo AI tiap hari tanpa bayar — combine dengan{' '}
                    <strong className="text-zinc-700">Video to Prompt</strong> untuk video produk unlimited.
                    Dikirim via email setelah pembelian.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-zinc-400 mt-3 text-center">Kedua bonus aktif otomatis setelah pembelian dikonfirmasi.</p>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════
            COST COMPARISON — Anchoring
        ═══════════════════════════════════════════════ */}
        <section className="py-8 sm:py-10 bg-zinc-50">
          <div className="max-w-lg mx-auto px-5 sm:px-6">
            <h2 className="text-xl font-bold text-zinc-900 text-center mb-2">
              Bandingkan biayanya
            </h2>
            <p className="text-sm text-zinc-500 text-center mb-5">Cara lama vs pakai AI.</p>

            <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
              <div className="grid grid-cols-2 text-center text-xs font-bold">
                <div className="bg-red-50 text-red-700 py-2.5 border-r border-zinc-200">❌ Cara Lama</div>
                <div className="bg-green-50 text-green-700 py-2.5">✅ KontenStudioAI</div>
              </div>
              {[
                ['Foto freelancer Rp 100-150rb/produk', 'Foto AI unlimited → sekali bayar'],
                ['Script + caption: 1-2 jam manual', 'Script + caption: 10 detik/produk'],
                ['Voiceover freelancer Rp 50-200rb/audio', 'Text to Voice unlimited → sudah termasuk'],
                ['50 produk = Rp 5-10 juta/bulan', `50 produk = ${formatRupiah(displayPrice)} TOTAL`],
              ].map(([bad, good], i) => (
                <div
                  key={bad}
                  className={`grid grid-cols-2 text-[11px] border-t border-zinc-100 ${i === 3 ? 'font-bold' : ''}`}
                >
                  <div className={`p-3 border-r border-zinc-100 whitespace-pre-line leading-snug ${i === 3 ? 'text-red-700 bg-red-50' : 'text-red-600'}`}>
                    {bad}
                  </div>
                  <div className={`p-3 whitespace-pre-line leading-snug ${i === 3 ? 'text-green-800 bg-green-50' : 'text-green-700'}`}>
                    {good}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 bg-purple-600 rounded-xl px-5 py-4 text-center text-white">
              <p className="text-xs text-purple-200 uppercase tracking-wider font-medium">Balik modal dari 1 komisi. Sisanya profit.</p>
              <p className="text-3xl font-extrabold mt-1">{formatRupiah(displayPrice)}</p>
              <p className="text-sm font-bold text-yellow-300 mt-0.5">SEKALI BAYAR. AKSES SELAMANYA.</p>
            </div>
          </div>
        </section>

        {/* Pricing checkout */}
        <PricingSection
          price={price}
          promoActive={promoActive}
          promoPrice={promoPrice}
          productName={productName}
          accentColor="purple"
        />

        {/* ═══════════════════════════════════════════════
            FAQ — 4 deal-breaker questions only
        ═══════════════════════════════════════════════ */}
        <section className="py-8 sm:py-10 bg-white">
          <div className="max-w-lg mx-auto px-5 sm:px-6">
            <h2 className="text-lg sm:text-xl font-bold text-zinc-900 text-center mb-5">
              Pertanyaan yang sering ditanya
            </h2>

            <div className="space-y-2">
              {[
                {
                  q: 'Ini bayar sekali aja? Nggak ada biaya bulanan?',
                  a: 'Betul, sekali bayar selamanya. Nggak ada auto-debit, nggak ada biaya bulanan tersembunyi.',
                },
                {
                  q: 'Saya nggak ngerti AI / teknologi. Bisa pakai?',
                  a: 'Sesimpel posting story Instagram. Upload foto → pilih style → klik generate. Nggak perlu skill teknis apapun.',
                },
                {
                  q: 'Bisa untuk produk dari platform mana aja?',
                  a: 'Bisa. Shopee, Tokopedia, TikTok Shop, Lazada: selama kamu punya foto produknya, bisa dipakai. Bahkan screenshot dari listing pun bisa.',
                },
                {
                  q: 'Setelah bayar, kapan akses tools aktif?',
                  a: 'Langsung aktif. Setelah pembayaran dikonfirmasi, link akses dan undangan grup Telegram langsung dikirim ke email kamu.',
                },
              ].map((faq) => (
                <details key={faq.q} className="group bg-zinc-50 rounded-xl border border-zinc-200 overflow-hidden">
                  <summary className="flex items-center justify-between p-3.5 cursor-pointer text-sm font-semibold text-zinc-800 hover:bg-zinc-100 transition-colors">
                    <span>{faq.q}</span>
                    <svg
                      className="w-4 h-4 text-zinc-400 shrink-0 ml-2 group-open:rotate-180 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </summary>
                  <div className="px-3.5 pb-3.5 text-[13px] text-zinc-600 leading-relaxed">{faq.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════
            FINAL CTA — Short & sharp
        ═══════════════════════════════════════════════ */}
        <section className="py-10 sm:py-14 bg-zinc-900">
          <div className="max-w-lg mx-auto px-5 sm:px-6 text-center">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
              Yang upload 100 produk/hari vs 5 produk/hari:{' '}
              <span className="text-purple-400">siapa yang lebih banyak dapat komisi?</span>
            </h2>
            <p className="mt-3 text-sm text-zinc-400 max-w-sm mx-auto leading-relaxed">
              Mulai dari{' '}
              <strong className="text-red-400">3-5 produk/hari</strong>{' '}
              → jadi{' '}
              <strong className="text-green-400">50-100+ produk/hari</strong>.
              Dengan konten unik, bukan foto pasaran supplier.
            </p>

            <div className="mt-6">
              <Button
                size="lg"
                onClick={scrollToPricing}
                className="w-full sm:w-auto text-base px-10 py-4 bg-purple-600 hover:bg-purple-700 shadow-lg shadow-purple-500/25"
              >
                Mulai Sekarang · {formatRupiah(displayPrice)} →
              </Button>
              <p className="mt-2.5 text-xs text-zinc-500">
                Sekali bayar · akses selamanya · langsung aktif setelah bayar
              </p>
            </div>
          </div>
        </section>
      </main>

      <StickyMobileCta
        ctaText={`Mulai Sekarang · ${formatRupiah(displayPrice)}`}
        subText="Sekali bayar, langsung aktif"
        buttonClassName="bg-purple-600 hover:bg-purple-700 shadow-purple-500/25"
      />
      <ExitIntentPopup
        heading="Foto supplier kamu sama dengan ribuan affiliator lain."
        body={`Upload 1 foto → dapat foto model AI unik + script + caption dalam <strong>~2 menit</strong>. Bukan sewa freelancer, bukan belajar desain.`}
        urgency="Harga launch bisa naik kapan saja"
        ctaText={`Mulai Sekarang · ${formatRupiah(displayPrice)}`}
      />

      <footer className="bg-zinc-950 text-zinc-500 py-6">
        <div className="max-w-4xl mx-auto px-4 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} KontenStudioAI. Semua hak dilindungi.</p>
        </div>
      </footer>
    </>
  )
}
