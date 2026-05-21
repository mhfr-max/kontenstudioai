'use client'

import Image from 'next/image'
import PricingSection from '@/components/landing/PricingSection'
import StickyMobileCta from '@/components/landing/StickyMobileCta'
import WhatsAppFloat from '@/components/landing/WhatsAppFloat'
import ExitIntentPopup from '@/components/landing/ExitIntentPopup'
import Button from '@/components/ui/Button'
import { formatRupiah } from '@/lib/utils'
import { trackPixelEvent } from '@/lib/pixel'

interface PromoAidaPageProps {
  price: number
  promoActive: boolean
  promoPrice: number
  productName: string
}

const tools = [
  { icon: '📸', name: 'AI Product Photoshoot', benefit: '8+ style preset — foto produk jadi foto model dalam hitungan detik', manualPrice: 'Rp 150rb–500rb / sesi foto' },
  { icon: '🎬', name: 'Script Generator', benefit: 'Script video siap rekam — hook, problem, solution, CTA', manualPrice: 'Rp 50rb–150rb / script' },
  { icon: '📝', name: 'Caption Generator', benefit: 'Caption siap posting — tinggal copas ke IG, TikTok, Shopee', manualPrice: 'Rp 25rb–75rb / caption' },
  { icon: '🔍', name: 'Image to Prompt', benefit: 'Reverse-engineer prompt dari foto referensi yang kamu suka', manualPrice: 'Riset manual 30 menit+' },
  { icon: '🎥', name: 'Video to Prompt', benefit: 'Dapat ide konten dari video kompetitor yang viral', manualPrice: 'Riset manual 30 menit+' },
  { icon: '🔊', name: 'Text to Voice', benefit: 'Voiceover tanpa rekam — langsung jadi audio siap pakai', manualPrice: 'Rp 50rb–100rb / voiceover' },
]

const testimonials = [
  {
    before: 'Tiap mau posting, stuck mikirin caption & script. Akhirnya nggak jadi posting.',
    after: 'Sekarang upload foto → langsung dapet script + caption. Posting tiap hari udah bukan beban.',
    name: 'Rina S.',
    role: 'Creator TikTok · 15K followers',
    avatar: '👩',
    metric: 'Hemat 2-3 jam per hari',
  },
  {
    before: 'Foto produk saya flat, kalah saing sama seller lain yang punya budget gede buat foto.',
    after: 'Sekarang foto produk saya keliatan selevel brand besar. Yang saya keluarin cuma Rp 197rb sekali.',
    name: 'Budi P.',
    role: 'Affiliator Shopee · Top 5% Seller',
    avatar: '👨',
    metric: 'CTR naik sejak ganti visual',
  },
  {
    before: 'Mau hire content creator tapi budget UMKM nggak sampai. Bikin sendiri hasilnya amatir.',
    after: 'Tools ini kayak punya tim konten sendiri. Foto, script, caption — semua beres dalam 5 menit.',
    name: 'Dewi A.',
    role: 'Owner Toko Online · Fashion',
    avatar: '👩‍💼',
    metric: 'Konten 5x lebih banyak per minggu',
  },
]

const faqs = [
  { q: 'Ini bayar sekali aja atau langganan?', a: 'Sekali bayar. Nggak ada biaya bulanan, nggak auto-debit. Akses selamanya.' },
  { q: 'Apa yang saya dapat setelah bayar?', a: 'Langsung dapat akses ke 6 AI tools: Product Photo, Script, Caption, Image to Prompt, Video to Prompt, dan Text to Voice. Link akses dikirim via email.' },
  { q: 'Saya nggak bisa desain, bisa pakai?', a: 'Justru ini dibuat buat yang nggak bisa desain. Upload foto → pilih style → jadi. Simpel.' },
  { q: 'Bisa dipakai untuk produk apa aja?', a: 'Fashion, skincare, makanan, elektronik — selama ada foto produk, bisa dipakai.' },
  { q: 'Harga ini sampai kapan?', a: 'Harga launch ini bisa berubah kapan saja setelah batch awal habis. Nggak ada jaminan harga ini masih ada besok.' },
  { q: 'Kalau nggak cocok gimana?', a: 'Hubungi kami via WhatsApp. Kalau tools-nya memang nggak sesuai, kami bantu sampai bisa atau kembalikan uang kamu.' },
]

export default function PromoAidaPage({
  price,
  promoActive,
  promoPrice,
  productName,
}: PromoAidaPageProps) {
  const displayPrice = promoActive ? promoPrice : price

  const scrollToPricing = () => {
    trackPixelEvent('AddToCart', { contentName: 'KontenStudioAI', currency: 'IDR' })
    const formEl = document.getElementById('checkout-form')
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' })
      setTimeout(() => document.getElementById('checkout-name')?.focus(), 600)
    }
  }

  return (
    <>
      <main className="flex-1">
        {/* ═══════════════════════════════════════
            1. HERO — Hard-hitting pain + solution
        ═══════════════════════════════════════ */}
        <section className="relative pt-8 pb-5 sm:pt-12 sm:pb-7 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-red-50/30 via-white to-white" />
          <div className="relative max-w-xl mx-auto px-4 sm:px-6">
            <div className="text-center">
              <div className="inline-flex items-center gap-1.5 bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full mb-3 animate-pulse">
                🔥 Harga Launch — Bisa naik kapan saja
              </div>

              <h1 className="text-[1.65rem] sm:text-3xl lg:text-4xl font-extrabold text-zinc-900 leading-[1.12] tracking-tight">
                Foto Produk Jelek ={' '}
                <span className="text-red-600">Scroll Lewat, Nggak Ada Yang Beli</span>
              </h1>

              <p className="mt-2.5 text-sm sm:text-base text-zinc-700 max-w-md mx-auto leading-relaxed">
                Kompetitor kamu udah pakai{' '}
                <strong className="text-zinc-900">foto model, script hook, dan caption yang convert.</strong>{' '}
                Kamu masih posting foto seadanya.{' '}
                <span className="text-red-600 font-semibold">Pantas kalah saing.</span>
              </p>

              <div className="mt-4">
                <Button size="lg" onClick={scrollToPricing} className="w-full sm:w-auto text-base px-8 py-3.5">
                  ⚡ Ambil 6 AI Tools — {formatRupiah(displayPrice)} Sekali Bayar
                </Button>
              </div>

              <div className="mt-2.5 space-y-1">
                <p className="text-xs text-red-600 font-semibold">
                  ⏰ Harga naik setelah batch awal habis. Nggak ada countdown palsu.
                </p>
                <p className="text-xs text-zinc-400">
                  ✔ Sekali bayar · ✔ Akses selamanya · ✔ Garansi uang kembali
                </p>
              </div>
            </div>

            {/* Hero Visual — Before/After */}
            <div className="mt-5 max-w-sm mx-auto">
              <div className="space-y-2">
                <div className="bg-red-50/50 rounded-xl border border-red-200 p-2">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span className="text-xs">❌</span>
                    <span className="text-[10px] font-bold text-red-600">SEBELUM — Foto produk biasa (nggak ada yang nge-klik)</span>
                  </div>
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-zinc-100">
                    <Image src="/images/before.webp" alt="Foto produk asli" fill className="object-cover" sizes="(max-width: 384px) 100vw, 384px" priority />
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="flex items-center gap-1 bg-purple-600 px-3 py-1 rounded-full">
                    <span className="text-[10px] font-bold text-white">⚡ 30 DETIK PROSES AI</span>
                  </div>
                </div>

                <div className="bg-green-50/50 rounded-xl border-2 border-green-300 p-2 shadow-lg shadow-green-100/50">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span className="text-xs">✅</span>
                    <span className="text-[10px] font-bold text-green-700">SESUDAH — Foto model AI (langsung menarik perhatian)</span>
                  </div>
                  <div className="relative aspect-[16/10] rounded-lg overflow-hidden bg-purple-50">
                    <Image src="/images/after.webp" alt="Foto model AI" fill className="object-cover" sizes="(max-width: 384px) 100vw, 384px" priority />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  <div className="bg-white rounded-lg border border-zinc-200 p-2 relative">
                    <span className="absolute -top-1.5 -right-1.5 text-[8px] font-bold text-white bg-green-500 px-1.5 py-0.5 rounded-full">AUTO</span>
                    <span className="text-[10px] font-semibold text-zinc-600">🎬 Script</span>
                    <p className="text-[9px] text-zinc-400 leading-relaxed line-clamp-3 font-mono mt-1">
                      {`[Hook] "Masih posting foto flat?"\n[Problem] Orang scroll lewat.\n[CTA] Coba ini 👇`}
                    </p>
                  </div>
                  <div className="bg-white rounded-lg border border-zinc-200 p-2 relative">
                    <span className="absolute -top-1.5 -right-1.5 text-[8px] font-bold text-white bg-green-500 px-1.5 py-0.5 rounded-full">AUTO</span>
                    <span className="text-[10px] font-semibold text-zinc-600">📝 Caption</span>
                    <p className="text-[9px] text-zinc-400 leading-relaxed line-clamp-3 font-mono mt-1">
                      {`Produk sama, tapi kok beda 😍\n✅ Foto model AI\n✅ Script hook ready`}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            2. PAIN AGITATION — Make it feel EXPENSIVE
        ═══════════════════════════════════════ */}
        <section className="py-6 sm:py-8 bg-zinc-900 text-white">
          <div className="max-w-xl mx-auto px-4 sm:px-6">
            <h2 className="text-lg sm:text-xl font-bold text-center mb-1">
              Ini yang terjadi <span className="text-red-400">SETIAP HARI</span> kalau kamu diam aja:
            </h2>
            <p className="text-xs text-zinc-400 text-center mb-4">Bukan menakut-nakuti — ini kenyataan.</p>

            <div className="space-y-2">
              {[
                { icon: '💀', text: 'Foto produk kamu di-scroll lewat karena keliatan murahan', sub: 'Sementara kompetitor pakai foto model → klik rate mereka naik, kamu stagnan' },
                { icon: '🕐', text: 'Habis 2-3 jam mikirin caption & script — akhirnya nggak jadi posting', sub: '2-3 jam per hari = 60-90 jam per bulan. Waktu yang bisa dipakai jualan.' },
                { icon: '💸', text: 'Hire freelancer? Rp 500rb–2jt per konten. Budget UMKM jebol.', sub: 'Atau bikin sendiri dengan hasil amatir. Dua-duanya rugi.' },
                { icon: '📉', text: 'Posting tiap hari tapi engagement & sales tetap gitu-gitu aja', sub: 'Bukan karena produknya jelek. Tapi karena kontennya nggak bikin orang berhenti scroll.' },
              ].map((item) => (
                <div key={item.text} className="bg-zinc-800 rounded-xl p-3 border border-zinc-700">
                  <div className="flex items-start gap-2.5">
                    <span className="text-base mt-0.5 shrink-0">{item.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-white leading-snug">{item.text}</p>
                      <p className="text-xs text-zinc-400 mt-0.5 leading-snug">{item.sub}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 bg-red-900/30 border border-red-800/50 rounded-xl p-3 text-center">
              <p className="text-sm font-bold text-red-300">Total kerugian waktu &amp; opportunity: Rp 1–5 juta per bulan.</p>
              <p className="text-xs text-red-400/80 mt-1">Dan itu baru biaya yang keliatan. Yang nggak keliatan: sales yang hilang karena konten kamu kalah menarik.</p>
            </div>

            <div className="mt-4 text-center">
              <Button size="md" onClick={scrollToPricing} className="bg-white text-zinc-900 hover:bg-zinc-100">
                Stop Rugi — Ambil Tools-nya →
              </Button>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            3. HOW IT WORKS — 3 steps
        ═══════════════════════════════════════ */}
        <section className="py-7 sm:py-10 bg-white">
          <div className="max-w-xl mx-auto px-4 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 text-center mb-1">
              Simpel. <span className="text-purple-600">3 langkah.</span> Selesai.
            </h2>
            <p className="text-xs text-zinc-500 text-center mb-5">Nggak perlu skill desain. Nggak perlu ngerti AI. Tinggal pakai.</p>

            <div className="space-y-3">
              {[
                { step: '1', title: 'Upload foto produk kamu', desc: 'Foto HP biasa pun bisa. Nggak harus kualitas studio.', time: '10 detik' },
                { step: '2', title: 'Pilih tools yang mau dipakai', desc: 'Mau foto model? Script? Caption? Voiceover? Semua tinggal klik.', time: '5 detik' },
                { step: '3', title: 'Download & langsung posting', desc: 'Hasilnya siap pakai. Copas, posting, jualan. Done.', time: '15 detik' },
              ].map((s) => (
                <div key={s.step} className="flex items-start gap-3 p-3 bg-zinc-50 rounded-xl border border-zinc-100">
                  <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center text-sm font-bold shrink-0">{s.step}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-zinc-800">{s.title}</p>
                    <p className="text-xs text-zinc-500 mt-0.5">{s.desc}</p>
                  </div>
                  <span className="text-[10px] font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full shrink-0 mt-0.5">~{s.time}</span>
                </div>
              ))}
            </div>

            <p className="mt-3 text-center text-sm font-semibold text-purple-700">
              {'⚡ Total waktu: < 30 detik. Bandingkan sama 2 jam bikin manual.'}
            </p>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            4. TOOL VALUE STACK — Price anchoring
        ═══════════════════════════════════════ */}
        <section className="py-7 sm:py-10 bg-zinc-50">
          <div className="max-w-xl mx-auto px-4 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 text-center mb-1">
              6 tools yang biasanya <span className="text-red-600 line-through">mahal kalau beli satuan</span>
            </h2>
            <p className="text-sm text-zinc-500 text-center max-w-md mx-auto mb-5">Sekarang kamu dapat semua dalam 1 akses. Cek sendiri berapa yang biasa orang habiskan:</p>

            <div className="space-y-2">
              {tools.map((tool) => (
                <div key={tool.name} className="flex items-start gap-3 p-3 bg-white rounded-xl border border-zinc-200">
                  <span className="text-xl mt-0.5 shrink-0">{tool.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-zinc-800">{tool.name}</p>
                    <p className="text-xs text-zinc-500 leading-snug mt-0.5">{tool.benefit}</p>
                  </div>
                  <span className="text-[10px] font-medium text-red-500 bg-red-50 px-2 py-1 rounded-full shrink-0 line-through whitespace-nowrap">{tool.manualPrice}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 bg-purple-600 rounded-xl p-4 text-center text-white">
              <p className="text-xs font-medium text-purple-200 uppercase tracking-wide">Kalau dihitung manual, kamu butuh:</p>
              <p className="text-2xl font-extrabold mt-1">Rp 500rb – 2 juta+</p>
              <p className="text-xs text-purple-200 mt-0.5">per bulan untuk hasil yang sama</p>
              <div className="mt-3 pt-3 border-t border-purple-500">
                <p className="text-xs text-purple-200">Dengan KontenStudioAI, cukup:</p>
                <p className="text-3xl font-extrabold mt-1">{formatRupiah(displayPrice)}</p>
                <p className="text-xs font-semibold text-yellow-300 mt-0.5">SEKALI BAYAR. AKSES SELAMANYA.</p>
              </div>
            </div>

            <div className="mt-3 text-center">
              <Button size="lg" onClick={scrollToPricing} className="w-full sm:w-auto">
                {'Ambil Sekarang — '}{formatRupiah(displayPrice)}{' →'}
              </Button>
              <p className="text-xs text-red-600 font-semibold mt-2">⚠️ Harga ini khusus batch awal. Setelah kuota habis, harga naik.</p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            5. SOCIAL PROOF — Before/After testimonials
        ═══════════════════════════════════════ */}
        <section className="py-7 sm:py-10 bg-white">
          <div className="max-w-xl mx-auto px-4 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 text-center mb-1">
              Mereka udah <span className="text-purple-600">ngerasain bedanya</span>
            </h2>
            <p className="text-xs text-zinc-500 text-center mb-5">Review dari user yang udah pakai buat jualan</p>

            <div className="space-y-3">
              {testimonials.map((t) => (
                <div key={t.name} className="bg-zinc-50 rounded-xl p-3.5 border border-zinc-100">
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <div className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center text-lg shrink-0">{t.avatar}</div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-zinc-900">{t.name}</p>
                      <p className="text-[11px] text-zinc-500">{t.role}</p>
                    </div>
                    <div className="ml-auto flex gap-0.5 shrink-0">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-start gap-2">
                      <span className="text-[10px] font-bold text-red-500 bg-red-50 px-1.5 py-0.5 rounded shrink-0 mt-0.5">BEFORE</span>
                      <p className="text-xs text-zinc-500 leading-snug">&ldquo;{t.before}&rdquo;</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-[10px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded shrink-0 mt-0.5">AFTER</span>
                      <p className="text-xs text-zinc-700 leading-snug font-medium">&ldquo;{t.after}&rdquo;</p>
                    </div>
                  </div>
                  <div className="mt-2 pt-2 border-t border-zinc-100">
                    <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full">📊 {t.metric}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 bg-zinc-900 rounded-xl p-3 text-center">
              <p className="text-xs font-semibold text-zinc-400 mb-2">COCOK BUAT KAMU YANG:</p>
              <div className="flex flex-wrap justify-center gap-1.5">
                {[
                  'Affiliator yang butuh konten cepat',
                  'Seller yang pengen visual lebih pro',
                  'UMKM yang nggak punya budget agency',
                  'Creator yang capek bikin dari nol',
                ].map((a) => (
                  <span key={a} className="text-[11px] font-medium text-white bg-zinc-800 px-2.5 py-1 rounded-full border border-zinc-700">✓ {a}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            6. PRICING — Comparison + checkout
        ═══════════════════════════════════════ */}
        <div className="bg-zinc-50">
          <div className="max-w-lg mx-auto px-4 sm:px-6 pt-7 sm:pt-10">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 text-center mb-1">
              Pilih: terus <span className="text-red-600">buang waktu &amp; uang</span>, atau selesaikan sekarang
            </h2>
            <p className="text-sm text-zinc-500 text-center mb-4">Hitung sendiri — tools ini bisa hemat berapa buat kamu per bulan.</p>

            <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden mb-2">
              <div className="grid grid-cols-2 text-center text-xs font-bold">
                <div className="bg-red-50 text-red-700 py-2 border-r border-zinc-200">❌ Tanpa Tools</div>
                <div className="bg-green-50 text-green-700 py-2">✅ Dengan KontenStudioAI</div>
              </div>
              {[
                ['Foto flat, di-scroll lewat', 'Foto model AI, bikin orang berhenti scroll'],
                ['2-3 jam mikir caption', '30 detik generate caption'],
                ['Rp 500rb+/bln freelancer', 'Sekali bayar selamanya'],
                ['Posting nggak konsisten', 'Posting tiap hari, konten nggak habis'],
              ].map(([bad, good]) => (
                <div key={bad} className="grid grid-cols-2 text-[11px] border-t border-zinc-100">
                  <div className="p-2.5 text-red-600 border-r border-zinc-100 bg-red-50/30">{bad}</div>
                  <div className="p-2.5 text-green-700 font-medium bg-green-50/30">{good}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <PricingSection
          price={price}
          promoActive={promoActive}
          promoPrice={promoPrice}
          productName={productName}
        />

        {/* ═══════════════════════════════════════
            7. FAQ — Kill objections
        ═══════════════════════════════════════ */}
        <section className="py-7 sm:py-10 bg-white">
          <div className="max-w-xl mx-auto px-4 sm:px-6">
            <h2 className="text-lg sm:text-xl font-bold text-zinc-900 text-center mb-1">Masih ragu? Baca dulu.</h2>
            <p className="text-xs text-zinc-500 text-center mb-4">Pertanyaan yang sering ditanya sebelum beli.</p>

            <div className="space-y-2">
              {faqs.map((faq) => (
                <details key={faq.q} className="group bg-zinc-50 rounded-xl border border-zinc-200 overflow-hidden">
                  <summary className="flex items-center justify-between p-3 cursor-pointer text-sm font-semibold text-zinc-800 hover:bg-zinc-100 transition-colors">
                    <span>{faq.q}</span>
                    <svg className="w-4 h-4 text-zinc-400 shrink-0 ml-2 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </summary>
                  <div className="px-3 pb-3 text-sm text-zinc-600 leading-relaxed">{faq.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            8. FINAL CTA — Loss aversion close
        ═══════════════════════════════════════ */}
        <section className="py-8 sm:py-10 bg-zinc-900">
          <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
            <p className="text-xs font-bold text-red-400 uppercase tracking-wider mb-2">⚠️ Jangan skip ini</p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
              Besok kamu masih posting konten yang sama.
              <br />
              <span className="text-red-400">Hasilnya? Ya tetap sama.</span>
            </h2>

            <p className="mt-3 text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
              Kamu bisa terus mikir, atau bisa ambil tools-nya sekarang dan mulai bikin konten yang beneran
              bikin orang berhenti scroll. Harga {formatRupiah(displayPrice)} ini{' '}
              <strong className="text-white">lebih murah dari 1x sesi foto produk</strong>.
            </p>

            <div className="mt-4 inline-flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs text-zinc-400">
              <span>📸 6 AI Tools</span>
              <span>💰 Sekali bayar</span>
              <span>♾️ Akses selamanya</span>
              <span>🔄 Update gratis</span>
              <span>🛡️ Garansi uang kembali</span>
            </div>

            <div className="mt-5">
              <Button
                size="lg"
                onClick={scrollToPricing}
                className="w-full sm:w-auto text-base px-8 py-3.5 bg-purple-600 hover:bg-purple-700"
              >
                {'Ambil Akses Sekarang — '}{formatRupiah(displayPrice)}{' →'}
              </Button>
            </div>
            <p className="mt-2 text-xs text-zinc-500">Langsung aktif setelah bayar. Nggak pakai nunggu.</p>
          </div>
        </section>
      </main>

      <StickyMobileCta />
      <WhatsAppFloat />
      <ExitIntentPopup />

      <footer className="bg-zinc-950 text-zinc-500 py-6">
        <div className="max-w-4xl mx-auto px-4 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} KontenStudioAI. Semua hak dilindungi.</p>
        </div>
      </footer>
    </>
  )
}
