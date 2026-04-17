'use client'

import Image from 'next/image'
import PricingSection from '@/components/landing/PricingSection'
import StickyMobileCta from '@/components/landing/StickyMobileCta'
import ExitIntentPopup from '@/components/landing/ExitIntentPopup'
import Button from '@/components/ui/Button'
import { formatRupiah } from '@/lib/utils'
import { trackPixelEvent } from '@/lib/pixel'
import {
  Clock,
  ImageIcon,
  Banknote,
  Camera,
  FileText,
  MessageSquareText,
  Search,
  Video,
  Volume2,
  Zap,
  Lightbulb,
  Wrench,
  Users,
  SendHorizonal,
  Tag,
  MessageCircle,
  Wallet,
  Infinity,
  RefreshCw,
  Sparkles,
} from 'lucide-react'

interface PromoAffiliatorPageProps {
  price: number
  promoActive: boolean
  promoPrice: number
  productName: string
}

export default function PromoAffiliatorPage({
  price,
  promoActive,
  promoPrice,
  productName,
}: PromoAffiliatorPageProps) {
  const displayPrice = promoActive ? promoPrice : price

  const scrollToPricing = () => {
    trackPixelEvent('AddToCart', { contentName: 'KontenStudioAI', currency: 'IDR' })
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <main className="flex-1">

        {/* ═══════════════════════════════════════════════
            A — ATTENTION: Grab affiliator's attention hard
        ═══════════════════════════════════════════════ */}
        <section className="relative pt-8 pb-6 sm:pt-14 sm:pb-10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-purple-50/40 via-white to-white" />
          <div className="relative max-w-xl mx-auto px-5 sm:px-6">
            <div className="text-center">
              <div className="inline-flex items-center gap-1.5 bg-purple-100 text-purple-700 text-xs font-bold px-3 py-1 rounded-full mb-3">
                <Tag className="w-3.5 h-3.5" /> Tools Rahasia Affiliator & Dropshipper
              </div>

              <h1 className="text-[1.6rem] sm:text-3xl lg:text-4xl font-extrabold text-zinc-900 leading-[1.12] tracking-tight">
                Upload <span className="text-purple-600">puluhan produk per hari</span> dengan konten berkualitas - {' '}
                <span className="text-zinc-500">tanpa tim, tanpa ribet</span>
              </h1>

              <p className="mt-3 text-sm sm:text-base text-zinc-600 max-w-md mx-auto leading-relaxed">
                Foto model AI + script + caption{' '}
                <strong className="text-zinc-900">otomatis untuk setiap produk dalam hitungan detik.</strong>{' '}
                Semakin banyak produk dipromosikan = semakin besar peluang komisi.
              </p>

              <div className="mt-5 flex flex-col sm:flex-row gap-2 justify-center">
                <Button size="lg" onClick={scrollToPricing} className="text-base px-8 py-3.5 bg-purple-600 hover:bg-purple-700 shadow-lg shadow-purple-500/25">
                  Cuma {formatRupiah(displayPrice)} Akses Selamanya
                </Button>
              </div>

              <div className="mt-2.5 flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs text-zinc-400">
                <span>✔ Unlimited produk</span>
                <span>✔ Sekali bayar selamanya</span>
                <span>✔ 6 AI tools</span>
                <span>✔ ~2 menit per produk</span>
              </div>
            </div>

            {/* Visual: Transformation Equation + Style Gallery */}
            <div className="mt-6 max-w-sm mx-auto">
              <p className="text-[11px] font-bold text-zinc-500 text-center uppercase tracking-wider mb-2">1 foto produk → foto + script + caption dalam 2 menit</p>
              <div className="space-y-2.5">

                {/* Equation: Product photo → AI → Model result */}
                <div className="flex items-center gap-1.5 sm:gap-2">
                  {/* Left: Flat product photo */}
                  <div className="flex-1 min-w-0 bg-red-50/60 rounded-xl border border-red-200 p-1.5 sm:p-2">
                    <span className="text-[9px] sm:text-[10px] font-bold text-red-600 block mb-1">📷 Foto Produk</span>
                    <div className="relative aspect-square rounded-lg overflow-hidden bg-zinc-100">
                      <Image src="/images/before.webp" alt="Foto produk flat dari supplier" fill className="object-cover" sizes="120px" priority />
                    </div>
                    <p className="text-[8px] sm:text-[9px] text-red-500 mt-1 leading-tight">Dari supplier / marketplace</p>
                  </div>

                  {/* Center: AI transformation badge */}
                  <div className="flex flex-col items-center gap-0.5 shrink-0">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/30 animate-pulse">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-[8px] font-bold text-purple-600">AI</span>
                  </div>

                  {/* Right: AI result (larger emphasis) */}
                  <div className="flex-[1.3] min-w-0 bg-green-50/60 rounded-xl border-2 border-green-300 p-1.5 sm:p-2 shadow-sm shadow-green-200/50">
                    <span className="text-[9px] sm:text-[10px] font-bold text-green-700 block mb-1">✨ Hasil AI Kamu</span>
                    <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-purple-50">
                      <Image src="/images/after.webp" alt="Foto model AI memakai produk" fill className="object-cover" sizes="160px" priority />
                    </div>
                    <p className="text-[8px] sm:text-[9px] text-green-600 font-semibold mt-1 leading-tight">Unik, cuma kamu yang punya</p>
                  </div>
                </div>

                {/* Multi-style gallery */}
                <div className="bg-zinc-50 rounded-xl border border-zinc-200 p-2.5">
                  <p className="text-[10px] font-bold text-zinc-600 text-center mb-2">1 foto produk → banyak gaya konten</p>
                  <div className="flex gap-2 overflow-x-auto snap-x snap-mandatory pb-1 scrollbar-hide">
                    {[
                      { src: '/images/style-cafe.webp', label: 'Cafe Aesthetic' },
                      { src: '/images/style-car.webp', label: 'Selfie di Mobil' },
                      { src: '/images/style-mirror.webp', label: 'Mirror Selfie' },
                      { src: '/images/style-outdoor.webp', label: 'Outdoor Nature' },
                    ].map((style) => (
                      <div key={style.label} className="snap-start shrink-0 w-[72px]">
                        <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-zinc-200 border border-zinc-300">
                          <Image src={style.src} alt={`Style: ${style.label}`} fill className="object-cover" sizes="72px" />
                        </div>
                        <p className="text-[8px] text-zinc-500 text-center mt-1 font-medium leading-tight">{style.label}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-[9px] text-zinc-400 text-center mt-1.5">8 style preset siap pakai · variasi unlimited</p>
                </div>

                {/* Demo GIF Workflow — HIDDEN: uncomment saat video sudah siap
                <div className="bg-zinc-800 rounded-xl overflow-hidden">
                  <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider text-center pt-2.5 pb-1.5 flex items-center justify-center gap-1">
                    <Video className="w-3 h-3 shrink-0" />
                    <span>Demo workflow — foto Shopee → konten jadi</span>
                  </div>
                  <div className="relative mx-auto w-[180px] sm:w-[200px] pb-3">
                    <div className="relative rounded-xl overflow-hidden border-2 border-zinc-700 bg-zinc-900">
                      <img
                        src="/images/demo-workflow.gif"
                        alt="Demo workflow KontenStudioAI: upload foto produk → foto model AI + script + caption siap posting"
                        className="w-full h-auto"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
                */}

                {/* Mass production indicator */}
                <div className="bg-purple-50 border border-purple-200 rounded-xl p-2.5 text-center">
                  <p className="text-xs font-bold text-purple-700 inline-flex items-center gap-1"><RefreshCw className="w-3.5 h-3.5" /> Tinggal upload → klik → jadi. Ulangi tanpa batas.</p>
                  <p className="text-[10px] text-purple-500 mt-0.5">50 produk? 100 produk? Tinggal upload, generate, posting.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social proof counter */}
        <div className="bg-white border-y border-zinc-200 py-3">
          <div className="max-w-xl mx-auto px-5 sm:px-6">
            <div className="flex items-center justify-center gap-6 sm:gap-8 text-center">
              <div>
                <p className="text-lg sm:text-xl font-extrabold text-purple-600">500+</p>
                <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-medium">User Aktif</p>
              </div>
              <div className="w-px h-8 bg-zinc-200" />
              <div>
                <p className="text-lg sm:text-xl font-extrabold text-purple-600">15.000+</p>
                <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-medium">Konten Di-generate</p>
              </div>
              <div className="w-px h-8 bg-zinc-200" />
              <div>
                <p className="text-lg sm:text-xl font-extrabold text-purple-600">4.8/5</p>
                <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-medium">Rating User</p>
              </div>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════
            I — INTEREST: Show the real affiliator problems
        ═══════════════════════════════════════════════ */}
        <section className="py-7 sm:py-10 bg-zinc-900 text-white">
          <div className="max-w-xl mx-auto px-5 sm:px-6">
            <h2 className="text-lg sm:text-xl font-bold text-center mb-1">
              Kenapa affiliator lain bisa upload <span className="text-purple-400">50-100 produk/hari</span> dan kamu stuck di 2-3?
            </h2>
            <p className="text-xs text-zinc-400 text-center mb-5">Ini bottleneck yang bikin komisi kamu segitu-gitu aja.</p>

            <div className="space-y-2.5">
              {[
                {
                  icon: <Clock className="w-5 h-5 text-red-400" />,
                  problem: 'Bikin konten 1 produk = 30-60 menit. Mau promosi 50 produk? 25 jam??',
                  detail: 'Foto, edit, bikin script, tulis caption: semuanya manual per produk. Nggak mungkin scale.',
                  impact: 'Produksi konten terlalu lambat. Produk yang bisa dipromosikan terbatas.',
                },
                {
                  icon: <ImageIcon className="w-5 h-5 text-red-400" />,
                  problem: 'Pakai foto supplier = konten kamu 100% sama dengan affiliator lain',
                  detail: 'Supplier kirim 3-5 foto yang sama ke ribuan affiliator. Orang lihat konten kamu = konten orang lain.',
                  impact: 'Visual pasaran, CTR rendah, link nggak diklik.',
                },
                {
                  icon: <Banknote className="w-5 h-5 text-red-400" />,
                  problem: 'Hire freelancer untuk 50 produk? Rp 5-10 juta per bulan.',
                  detail: 'Foto Rp 100rb/produk × 50 = Rp 5jt. Belum caption, script, voiceover.',
                  impact: 'Budget nggak realistis untuk produksi massal.',
                },
              ].map((item) => (
                <div key={item.problem} className="bg-zinc-800 rounded-xl p-3.5 border border-zinc-700">
                  <div className="flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-red-950/60 border border-red-800/30 flex items-center justify-center shrink-0 mt-0.5">{item.icon}</div>
                    <div>
                      <p className="text-sm font-bold text-white leading-snug">{item.problem}</p>
                      <p className="text-xs text-zinc-400 mt-1 leading-snug">{item.detail}</p>
                      <p className="text-[11px] text-red-400 mt-1 font-medium">→ {item.impact}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 bg-purple-900/30 border border-purple-800/50 rounded-xl p-3.5 text-center">
              <p className="text-sm font-bold text-purple-300">
                Rumus affiliator simpel:<br />
                <span className="text-white text-base">Lebih banyak produk × konten bagus = lebih banyak komisi.</span><br />
                <span className="text-purple-400 text-xs mt-1 block">Masalahnya: bikin &ldquo;konten bagus&rdquo; untuk &ldquo;banyak produk&rdquo; itu yang susah. Sampai sekarang.</span>
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════
            I — INTEREST (part 2): The solution overview
        ═══════════════════════════════════════════════ */}
        <section className="py-7 sm:py-10 bg-white">
          <div className="max-w-xl mx-auto px-5 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 text-center mb-2">
              Produksi konten untuk <span className="text-purple-600">50 produk dalam 1 jam</span>, sendirian.
            </h2>
            <p className="text-sm text-zinc-500 text-center max-w-md mx-auto mb-6">
              Nggak perlu belajar desain. Nggak perlu mikir copywriting. Upload foto produk → AI langsung kerjain semuanya. Per produk ~2 menit. Kamu tinggal posting.
            </p>

            {/* Workflow demo */}
            <div className="bg-zinc-50 rounded-2xl border border-zinc-200 p-4 sm:p-5">
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-4 text-center">Workflow Produksi Massal Affiliator</p>

              <div className="space-y-3">
                {[
                  {
                    step: '1',
                    title: 'Ambil foto produk dari supplier / marketplace',
                    desc: 'Screenshot langsung dari Shopee, Tokopedia, TikTok Shop. Nggak perlu kualitas tinggi.',
                    time: '10 dtk',
                    color: 'bg-zinc-200 text-zinc-700',
                  },
                  {
                    step: '2',
                    title: 'Upload → AI generate foto model + style unik',
                    desc: '8 style preset siap pakai. Hasilnya foto unik yang nggak dimiliki affiliator lain. Tinggal klik.',
                    time: '30 dtk',
                    color: 'bg-purple-100 text-purple-700',
                  },
                  {
                    step: '3',
                    title: 'Generate script + caption + voiceover sekaligus',
                    desc: 'AI bikin script hook, caption dengan hashtag, dan voiceover: semua otomatis dari 1 input produk.',
                    time: '30 dtk',
                    color: 'bg-purple-100 text-purple-700',
                  },
                  {
                    step: '4',
                    title: 'Download semua → posting + tempel link affiliasi',
                    desc: 'Foto model AI + script + voiceover + prompt video siap pakai. Upload foto & audio ke TikTok, IG, Shopee — atau lanjut ke AI video generator pakai prompt-nya.',
                    time: '30 dtk',
                    color: 'bg-green-100 text-green-700',
                  },
                ].map((s) => (
                  <div key={s.step} className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-purple-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">{s.step}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-zinc-800">{s.title}</p>
                      </div>
                      <p className="text-xs text-zinc-500 mt-0.5 leading-snug">{s.desc}</p>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 mt-0.5 ${s.color}`}>~{s.time}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-200">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-white rounded-lg border border-zinc-200 p-2">
                    <p className="text-lg font-extrabold text-purple-600">~2 mnt</p>
                    <p className="text-[10px] text-zinc-500">per produk</p>
                  </div>
                  <div className="bg-white rounded-lg border border-zinc-200 p-2">
                    <p className="text-lg font-extrabold text-purple-600">30+</p>
                    <p className="text-[10px] text-zinc-500">produk/jam</p>
                  </div>
                  <div className="bg-white rounded-lg border border-zinc-200 p-2">
                    <p className="text-lg font-extrabold text-purple-600">100+</p>
                    <p className="text-[10px] text-zinc-500">produk/hari</p>
                  </div>
                </div>
                <p className="text-xs text-zinc-400 mt-2 text-center">Kualitas tetap konsisten dari produk ke-1 sampai ke-100</p>
              </div>
            </div>

            <div className="mt-5 text-center">
              <Button size="md" onClick={scrollToPricing} className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700">
                Ambil Promo, Cuma · {formatRupiah(displayPrice)} →
              </Button>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════
            D — DESIRE: Build desire with affiliator-specific value
        ═══════════════════════════════════════════════ */}
        <section className="py-7 sm:py-10 bg-zinc-50">
          <div className="max-w-xl mx-auto px-5 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 text-center mb-2">
              6 tools = <span className="text-purple-600">mesin produksi konten</span> affiliator
            </h2>
            <p className="text-sm text-zinc-500 text-center max-w-md mx-auto mb-5">
              Setiap tools didesain untuk speed & volume: bukan buat bikin 1 konten per hari, tapi puluhan.
            </p>

            <div className="space-y-2.5">
              {[
                {
                  icon: <Camera className="w-5 h-5" />,
                  name: 'AI Product Photo',
                  solution: 'Upload foto → 30 detik → foto model AI unik. 8 style preset. Repeat unlimited.',
                  result: 'Foto unik unlimited: produk ke-50 sama cepatnya dengan produk ke-1',
                },
                {
                  icon: <FileText className="w-5 h-5" />,
                  name: 'Script Generator',
                  solution: 'Input nama produk → 10 detik → script video lengkap (hook, problem, solution, CTA).',
                  result: '50 script video siap rekam dalam waktu kurang dari 10 menit',
                },
                {
                  icon: <MessageSquareText className="w-5 h-5" />,
                  name: 'Caption Generator',
                  solution: 'Input produk → caption original + hashtag instant. 100 caption pun kualitasnya tetap.',
                  result: 'Setiap produk punya caption unik & fresh, tanpa burnout',
                },
                {
                  icon: <Search className="w-5 h-5" />,
                  name: 'Image to Prompt',
                  solution: 'Lihat foto/konten bagus → upload → dapat prompt-nya. Apply ke semua produk sekaligus.',
                  result: 'Clone style top performer lalu apply massal ke semua produk',
                },
                {
                  icon: <Video className="w-5 h-5" />,
                  name: 'Video to Prompt',
                  solution: 'Upload video konten bagus → AI extract struktur, hook, angle, dan gaya visual → dapat prompt detail siap pakai di Veo, Leonardo, atau Kling AI.',
                  result: '1 riset = prompt blueprint yang bisa dipakai untuk puluhan produk sekaligus',
                },
                {
                  icon: <Volume2 className="w-5 h-5" />,
                  name: 'Text to Voice',
                  solution: 'Copas script → AI generate voiceover. Per audio cuma 10 detik. Tanpa rekam.',
                  result: '50 voiceover dalam 10 menit, suara tetap konsisten & profesional',
                },
              ].map((tool) => (
                <div key={tool.name} className="bg-white rounded-xl p-4 border border-zinc-200 hover:border-purple-200 transition-colors">
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">{tool.icon}</div>
                    <p className="text-sm font-bold text-zinc-900">{tool.name}</p>
                  </div>
                  <div className="space-y-1.5 ml-[42px]">
                    <div className="flex items-start gap-2">
                      <Zap className="w-3.5 h-3.5 text-purple-500 shrink-0 mt-0.5" />
                      <p className="text-xs text-zinc-600 leading-snug">{tool.solution}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <svg className="w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <p className="text-xs text-green-700 leading-snug font-semibold">{tool.result}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 text-center">
              <Button size="md" onClick={scrollToPricing} className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 shadow-lg shadow-purple-500/25">
                Ambil 6 Tools Ini · {formatRupiah(displayPrice)} Sekali Bayar →
              </Button>
              <p className="text-[11px] text-zinc-400 mt-2">Sekali bayar, akses selamanya. Langsung aktif.</p>
            </div>
          </div>
        </section>

        {/* BONUS: Telegram Community
        ═══════════════════════════════════════════════ */}
        <section className="py-7 sm:py-10 bg-gradient-to-b from-purple-50 to-white">
          <div className="max-w-xl mx-auto px-5 sm:px-6">
            <div className="text-center mb-5">
              <span className="inline-flex items-center gap-1.5 bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full mb-3">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12v10H4V12"/><path d="M2 7h20v5H2z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>
                BONUS EKSKLUSIF
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-900">
                Gabung <span className="text-purple-600">Komunitas Affiliator</span> di Telegram
              </h2>
              <p className="text-sm text-zinc-500 mt-1 max-w-md mx-auto">
                Bukan cuma tools, kamu juga dapat akses ke grup eksklusif yang nggak bisa dibeli terpisah.
              </p>
            </div>

            <div className="bg-white rounded-2xl border-2 border-purple-200 p-5 sm:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-[#2AABEE] rounded-xl flex items-center justify-center text-white shrink-0">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-900">Grup Telegram KontenStudioAI</p>
                  <p className="text-[11px] text-zinc-500">Khusus member. Langsung aktif setelah pembelian.</p>
                </div>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    icon: <Lightbulb className="w-4.5 h-4.5" />,
                    title: 'Sharing strategi & tips affiliasi',
                    desc: 'Tips produk winning, strategi konten, cara scale: semua dishare di grup oleh sesama affiliator.',
                  },
                  {
                    icon: <Wrench className="w-4.5 h-4.5" />,
                    title: 'Support langsung & cepat',
                    desc: 'Kendala teknis? Tanya langsung di grup, dapat jawaban cepat dari tim & sesama member.',
                  },
                  {
                    icon: <Users className="w-4.5 h-4.5" />,
                    title: 'Networking & early access',
                    desc: 'Kolaborasi, sharing supplier, tukar insight + akses early bird setiap produk baru.',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3 p-3 bg-zinc-50 rounded-xl">
                    <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">{item.icon}</div>
                    <div>
                      <p className="text-sm font-bold text-zinc-800">{item.title}</p>
                      <p className="text-xs text-zinc-500 mt-0.5 leading-snug">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-zinc-200">
                <div className="flex items-center justify-between bg-purple-50 rounded-xl p-3">
                  <div>
                    <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Nilai akses komunitas</p>
                    <p className="text-lg font-extrabold text-zinc-400 line-through">Rp 500.000+</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-green-600 uppercase font-bold tracking-wider">Untuk member</p>
                    <p className="text-lg font-extrabold text-green-600">GRATIS</p>
                  </div>
                </div>
                <p className="text-[11px] text-zinc-400 mt-2 text-center">Otomatis dapat akses setelah pembelian. Link dikirim via email.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-7 sm:py-10 bg-zinc-50">
          <div className="max-w-xl mx-auto px-5 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 text-center mb-2">
              Apa yang biasa affiliator <span className="text-red-600">habiskan per bulan</span>
            </h2>
            <p className="text-sm text-zinc-500 text-center mb-5">Bandingkan sendiri.</p>

            <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
              <div className="grid grid-cols-2 text-center text-xs font-bold">
                <div className="bg-red-50 text-red-700 py-2.5 border-r border-zinc-200">❌ Cara Lama</div>
                <div className="bg-green-50 text-green-700 py-2.5">✅ Pakai KontenStudioAI</div>
              </div>
              {[
                ['Foto produk freelancer\nRp 150rb/produk', 'AI Photo unlimited\nSekali bayar'],
                ['Copywriter caption\nRp 100rb/batch', 'Caption AI instant\n5 detik per caption'],
                ['Script video manual\n1-2 jam/script', 'Script AI otomatis\n10 detik/script'],
                ['Riset konten kompetitor\n30 mnt+ manual', 'Image/Video to Prompt\nOtomatis'],
                ['Voiceover freelancer\nRp 50-200rb/audio', 'Text to Voice AI\nUnlimited'],
                ['Total: Rp 500rb-2jt+/bulan', `Total: ${formatRupiah(displayPrice)} SEKALI`],
              ].map(([bad, good], i) => (
                <div
                  key={bad}
                  className={`grid grid-cols-2 text-[11px] border-t border-zinc-100 ${i === 5 ? 'font-bold' : ''}`}
                >
                  <div className={`p-2.5 border-r border-zinc-100 whitespace-pre-line ${i === 5 ? 'text-red-700 bg-red-50' : 'text-red-600 bg-red-50/30'}`}>{bad}</div>
                  <div className={`p-2.5 whitespace-pre-line ${i === 5 ? 'text-green-800 bg-green-50' : 'text-green-700 bg-green-50/30'}`}>{good}</div>
                </div>
              ))}
            </div>

            <div className="mt-5 bg-purple-600 rounded-xl p-5 text-center text-white">
              <p className="text-xs text-purple-200 uppercase tracking-wider font-medium">Investasi affiliator cerdas:</p>
              <p className="text-3xl font-extrabold mt-1">{formatRupiah(displayPrice)}</p>
              <p className="text-sm font-bold text-yellow-300 mt-1">SEKALI BAYAR. AKSES SELAMANYA.</p>
              <p className="text-xs text-purple-200 mt-2">Balik modal dari 1 komisi. Sisanya profit.</p>
            </div>

            <div className="mt-3 text-center">
              <p className="text-xs text-red-600 font-semibold">Harga launch ini bisa naik kapan saja setelah batch awal habis.</p>
            </div>
          </div>
        </section>

        {/* Confidence badge */}
        <section className="pb-2 pt-7 sm:pt-10 bg-zinc-50">
          <div className="max-w-lg mx-auto px-4 sm:px-6">
            <div className="bg-purple-50 border-2 border-purple-200 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-purple-100 flex items-center justify-center shrink-0">
                <Users className="w-7 h-7 text-purple-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-purple-800">Kamu tidak sendirian setelah beli</p>
                <p className="text-xs text-purple-700 mt-0.5 leading-snug">
                  Langsung aktif setelah bayar. Stuck atau ada pertanyaan? Komunitas Telegram dan tim siap bantu sampai kamu bisa generate konten sendiri.
                </p>
              </div>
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
            FAQ — Affiliator-specific objections
        ═══════════════════════════════════════════════ */}
        <section className="py-7 sm:py-10 bg-white">
          <div className="max-w-xl mx-auto px-5 sm:px-6">
            <h2 className="text-lg sm:text-xl font-bold text-zinc-900 text-center mb-1">
              Pertanyaan dari sesama affiliator
            </h2>
            <p className="text-xs text-zinc-500 text-center mb-5">Pertanyaan yang sering muncul sebelum beli.</p>

            <div className="space-y-2">
              {[
                {
                  q: 'Bisa dipakai untuk produk affiliasi dari platform mana aja?',
                  a: 'Bisa. Shopee, Tokopedia, TikTok Shop, Lazada: selama kamu punya foto produknya, bisa dipakai. Bahkan foto screenshot dari listing pun bisa.',
                },
                {
                  q: 'Ini bayar sekali aja? Nggak ada biaya bulanan?',
                  a: 'Betul, sekali bayar selamanya. Nggak ada auto-debit, nggak ada biaya bulanan.',
                },
                {
                  q: 'Saya nggak ngerti AI / teknologi. Bisa pakai?',
                  a: 'Tinggal upload foto → pilih style → klik generate. Sesimpel posting story Instagram. Nggak perlu skill teknis apapun.',
                },
                {
                  q: 'Foto AI-nya bisa langsung dipakai buat konten promosi?',
                  a: 'Bisa langsung. Download → posting ke TikTok, IG, atau marketplace. Nggak perlu editing tambahan.',
                },
                {
                  q: 'Setelah bayar, kapan akses tools aktif?',
                  a: 'Langsung aktif. Setelah pembayaran dikonfirmasi, akses tools dan undangan grup Telegram langsung dikirim ke email kamu.',
                },
                {
                  q: 'Apakah tools ini bisa generate video otomatis?',
                  a: 'Tools ini menghasilkan semua bahan yang kamu butuhkan untuk bikin video: foto model AI siap pakai, script video lengkap (hook → problem → CTA), voiceover, dan prompt video detail yang langsung bisa dipakai di Veo, Leonardo AI, atau Kling AI. Jadi kamu nggak perlu riset atau nulis prompt dari nol — tinggal copy-paste ke AI video generator pilihanmu, video jadi.',
                },
                {
                  q: 'Grup Telegram-nya isinya apa?',
                  a: 'Sharing strategi affiliasi, tips produk winning, support cepat dari tim, dan info early bird produk baru.',
                },
              ].map((faq) => (
                <details key={faq.q} className="group bg-zinc-50 rounded-xl border border-zinc-200 overflow-hidden">
                  <summary className="flex items-center justify-between p-3.5 cursor-pointer text-sm font-semibold text-zinc-800 hover:bg-zinc-100 transition-colors">
                    <span>{faq.q}</span>
                    <svg className="w-4 h-4 text-zinc-400 shrink-0 ml-2 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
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
            FINAL CTA — Affiliator-specific close
        ═══════════════════════════════════════════════ */}
        <section className="py-10 sm:py-14 bg-zinc-900">
          <div className="max-w-xl mx-auto px-5 sm:px-6 text-center">
            <p className="text-xs font-bold text-purple-400 uppercase tracking-wider mb-3">Ini bukan soal skill, ini soal VOLUME</p>

            <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
              Affiliator yang upload 100 produk/hari vs 5 produk/hari: siapa yang lebih banyak dapat komisi?
            </h2>

            <p className="mt-4 text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
              Yang menang di affiliasi bukan yang paling pintar,
              tapi yang paling produktif. Tools ini mengubah kamu dari
              <strong className="text-red-400"> 3-5 produk/hari</strong> menjadi
              <strong className="text-green-400"> 50-100+ produk/hari</strong> dengan konten berkualitas.
            </p>

            <div className="mt-5 inline-flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs text-zinc-500">
              <span className="inline-flex items-center gap-1"><MessageCircle className="w-3 h-3" /> Komunitas Telegram</span>
              <span className="inline-flex items-center gap-1"><Wallet className="w-3 h-3" /> Sekali bayar</span>
              <span className="inline-flex items-center gap-1"><Infinity className="w-3 h-3" /> Akses selamanya</span>
              <span className="inline-flex items-center gap-1"><RefreshCw className="w-3 h-3" /> Update gratis</span>
              <span className="inline-flex items-center gap-1"><Users className="w-3 h-3" /> Support komunitas aktif</span>
            </div>

            <div className="mt-5">
              <Button
                size="lg"
                onClick={scrollToPricing}
                className="w-full sm:w-auto text-base px-10 py-4 bg-purple-600 hover:bg-purple-700 shadow-lg shadow-purple-500/25"
              >
                Mulai Sekarang · {formatRupiah(displayPrice)} →
              </Button>
            </div>
            <p className="mt-3 text-xs text-zinc-500">
              Langsung aktif setelah bayar. Produk pertama bisa di-generate dalam 2 menit.
            </p>
          </div>
        </section>
      </main>

      <StickyMobileCta
        ctaText={`Mulai Sekarang · ${formatRupiah(displayPrice)}`}
        subText="Sekali bayar, akses selamanya"
        buttonClassName="bg-purple-600 hover:bg-purple-700 shadow-purple-500/25"
      />
      <ExitIntentPopup
        heading="Yakin mau pergi?"
        body={`Affiliator lain sudah produksi <strong>50-100 konten/hari</strong> dengan tools ini. Jangan sampai kamu ketinggalan.`}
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
