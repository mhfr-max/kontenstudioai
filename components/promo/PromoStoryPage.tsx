'use client'

import Image from 'next/image'
import PricingSection from '@/components/landing/PricingSection'
import StickyMobileCta from '@/components/landing/StickyMobileCta'
import WhatsAppFloat from '@/components/landing/WhatsAppFloat'
import ExitIntentPopup from '@/components/landing/ExitIntentPopup'
import Button from '@/components/ui/Button'
import { formatRupiah } from '@/lib/utils'
import { trackPixelEvent } from '@/lib/pixel'

interface PromoStoryPageProps {
  price: number
  promoActive: boolean
  promoPrice: number
  productName: string
}

export default function PromoStoryPage({
  price,
  promoActive,
  promoPrice,
  productName,
}: PromoStoryPageProps) {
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
            CHAPTER 1: THE HOOK — Open loop
        ═══════════════════════════════════════ */}
        <section className="pt-10 pb-8 sm:pt-16 sm:pb-12 bg-white">
          <div className="max-w-lg mx-auto px-5 sm:px-6">
            <p className="text-xs font-semibold text-purple-600 uppercase tracking-widest mb-4">Kisah Nyata Seller Online</p>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-900 leading-[1.15] tracking-tight">
              &ldquo;Kenapa produk saya nggak laku, padahal barangnya bagus?&rdquo;
            </h1>

            <div className="mt-6 space-y-4 text-[15px] sm:text-base text-zinc-700 leading-[1.75]">
              <p>
                Rina buka toko online sudah 8 bulan. Produknya bagus — skincare lokal, bahan alami, harga masuk akal.
                Tapi penjualannya? <strong className="text-zinc-900">Hampir nol.</strong>
              </p>

              <p>
                Setiap hari dia posting. Foto produk di atas meja, background seadanya, caption copas dari Google.
                Engagement? <span className="text-red-600 font-semibold">3 likes. 0 komentar. 0 penjualan.</span>
              </p>

              <p>
                Dia lihat kompetitor yang jual produk mirip — <strong className="text-zinc-900">foto mereka keliatan premium,
                caption mereka bikin orang penasaran, video mereka masuk FYP.</strong>
              </p>

              <p className="text-zinc-500 italic">
                &ldquo;Mereka pasti punya tim konten. Pasti modal gede. Saya mana bisa saingin itu.&rdquo;
              </p>
            </div>

            <div className="mt-6 bg-amber-50 border-l-4 border-amber-400 px-4 py-3 rounded-r-lg">
              <p className="text-sm text-amber-800 font-medium">
                Kalau kamu pernah berpikir seperti ini — baca terus. Karena yang terjadi selanjutnya mengubah segalanya.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            CHAPTER 2: THE STRUGGLE — Deepen the pain
        ═══════════════════════════════════════ */}
        <section className="py-8 sm:py-12 bg-zinc-50">
          <div className="max-w-lg mx-auto px-5 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 leading-snug mb-6">
              Yang nggak orang tahu: <span className="text-red-600">Rina hampir menyerah.</span>
            </h2>

            <div className="space-y-4 text-[15px] sm:text-base text-zinc-700 leading-[1.75]">
              <p>
                Dia coba hire freelancer buat foto produk. <strong className="text-zinc-900">Kena Rp 750.000 untuk 5 foto.</strong>{' '}
                Hasilnya? Lumayan, tapi habis seminggu fotonya sudah terpakai semua. Mau foto lagi? Bayar lagi.
              </p>

              <p>
                Dia coba bikin script sendiri untuk konten video. <strong className="text-zinc-900">3 jam — masih stuck di kalimat pembuka.</strong>{' '}
                Akhirnya pakai template yang generik. Video di-post, nggak ada yang nonton.
              </p>

              <p>
                Dia coba belajar Canva, belajar editing, belajar copywriting. Setiap malam begadang.
                Tapi hasilnya? <span className="text-red-600 font-semibold">Masih kalah sama yang pakai 1 foto doang tapi keliatan premium.</span>
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { icon: '💸', label: 'Rp 750rb+', desc: 'Habis untuk foto yang cuma cukup seminggu' },
                { icon: '⏰', label: '3+ jam/hari', desc: 'Bikin konten yang engagement-nya tetap nol' },
                { icon: '😩', label: 'Stress & overwhelmed', desc: 'Harus jadi fotografer, copywriter, editor sendirian' },
                { icon: '📉', label: '0 penjualan', desc: 'Padahal produknya beneran bagus' },
              ].map((item) => (
                <div key={item.label} className="bg-white rounded-xl p-3.5 border border-zinc-200">
                  <span className="text-lg">{item.icon}</span>
                  <p className="text-sm font-bold text-zinc-900 mt-1.5">{item.label}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-4 text-[15px] sm:text-base text-zinc-700 leading-[1.75]">
              <p>
                Rina mulai berpikir: <em>&ldquo;Mungkin memang nggak semua orang bisa sukses jualan online.
                Mungkin saya harus terima kenyataan.&rdquo;</em>
              </p>

              <p className="font-semibold text-zinc-900">
                Sampai suatu malam, dia nemu sesuatu yang mengubah semuanya.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            CHAPTER 3: THE DISCOVERY — The turning point
        ═══════════════════════════════════════ */}
        <section className="py-8 sm:py-12 bg-white">
          <div className="max-w-lg mx-auto px-5 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 leading-snug mb-6">
              &ldquo;Tunggu... ini beneran cuma dari <span className="text-purple-600">1 foto produk saya?</span>&rdquo;
            </h2>

            <div className="space-y-4 text-[15px] sm:text-base text-zinc-700 leading-[1.75]">
              <p>
                Rina iseng upload foto skincare-nya ke sebuah tools AI. Pilih style &ldquo;Cafe Aesthetic&rdquo;.
                Klik generate.
              </p>

              <p className="font-semibold text-zinc-900 text-lg">
                30 detik kemudian, dia kaget.
              </p>

              <p>
                Foto produknya — yang tadinya cuma di atas meja putih — sekarang keliatan{' '}
                <strong className="text-zinc-900">kayak foto brand premium yang biasa dia lihat di Instagram.</strong>{' '}
                Produk yang sama. Tapi kesannya <span className="text-purple-600 font-semibold">beda 180 derajat</span>.
              </p>
            </div>

            {/* Before / After Visual */}
            <div className="mt-6 space-y-3">
              <div className="bg-red-50/60 rounded-xl border border-red-200 p-3">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded-full">SEBELUM</span>
                  <span className="text-[11px] text-red-500">Foto asli Rina — background meja, pencahayaan seadanya</span>
                </div>
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-zinc-100">
                  <Image src="/images/before.webp" alt="Foto produk sebelum" fill className="object-cover" sizes="(max-width: 512px) 100vw, 512px" priority />
                </div>
              </div>

              <div className="flex justify-center">
                <div className="flex items-center gap-1.5 bg-purple-600 px-4 py-1.5 rounded-full shadow-lg shadow-purple-200">
                  <span className="text-xs font-bold text-white">⚡ AI transform dalam 30 detik</span>
                </div>
              </div>

              <div className="bg-green-50/60 rounded-xl border-2 border-green-300 p-3 shadow-lg shadow-green-100/30">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">SESUDAH</span>
                  <span className="text-[11px] text-green-600">Hasil AI — produk yang sama, kesan yang beda</span>
                </div>
                <div className="relative aspect-[16/10] rounded-lg overflow-hidden bg-purple-50">
                  <Image src="/images/after.webp" alt="Foto produk sesudah AI" fill className="object-cover" sizes="(max-width: 512px) 100vw, 512px" priority />
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-[15px] sm:text-base text-zinc-700 leading-[1.75]">
              <p>
                Tapi yang bikin dia makin kaget: <strong className="text-zinc-900">tools itu nggak cuma bikin foto.</strong>
              </p>

              <p>
                Dia klik tab lain — <strong>Script Generator</strong>. Ketik nama produknya. 10 detik kemudian,
                muncul script video lengkap: hook yang bikin orang berhenti scroll, problem yang relatable,
                dan CTA yang ngena.
              </p>

              <p>
                Dia coba lagi — <strong>Caption Generator</strong>. Caption siap posting dengan hashtag
                muncul dalam 5 detik.
              </p>

              <p className="font-semibold text-zinc-900">
                Yang biasanya butuh seharian... sekarang selesai dalam waktu kurang dari{' '}
                <span className="text-purple-600">5 menit</span>.
              </p>
            </div>

            <div className="mt-5">
              <Button size="md" onClick={scrollToPricing} className="w-full sm:w-auto">
                Saya Mau Coba Tools Ini →
              </Button>
              <p className="text-xs text-zinc-400 mt-2 text-center sm:text-left">
                Sekali bayar · Akses selamanya · Garansi uang kembali
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            CHAPTER 4: THE TRANSFORMATION — Show the results
        ═══════════════════════════════════════ */}
        <section className="py-8 sm:py-12 bg-zinc-900 text-white">
          <div className="max-w-lg mx-auto px-5 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-bold leading-snug mb-2">
              Seminggu kemudian, <span className="text-purple-400">segalanya berubah.</span>
            </h2>
            <p className="text-sm text-zinc-400 mb-6">Ini yang terjadi setelah Rina pakai tools itu setiap hari.</p>

            <div className="space-y-3">
              {[
                {
                  day: 'Hari ke-1',
                  text: 'Upload 3 foto produk → dapat 3 foto model AI, 3 script, 3 caption. Total waktu: 15 menit.',
                  highlight: '15 menit vs seharian bikin manual',
                },
                {
                  day: 'Hari ke-3',
                  text: 'Posting konsisten 2x sehari. Engagement mulai naik. Dapat DM pertanyaan produk.',
                  highlight: 'Engagement naik 3x lipat',
                },
                {
                  day: 'Hari ke-5',
                  text: 'Video dengan script AI masuk FYP kecil. 12K views. Langsung dapat 4 orderan.',
                  highlight: '4 orderan dari 1 video',
                },
                {
                  day: 'Hari ke-7',
                  text: 'Sudah punya stok konten untuk 2 minggu ke depan. Chat Shopee ramai. Rating naik.',
                  highlight: 'Stok konten 2 minggu dalam 1 jam',
                },
              ].map((item) => (
                <div key={item.day} className="bg-zinc-800 rounded-xl p-4 border border-zinc-700">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[10px] font-bold text-purple-400 bg-purple-900/50 px-2 py-0.5 rounded-full">{item.day}</span>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">{item.text}</p>
                  <p className="text-xs font-bold text-green-400 mt-2">📊 {item.highlight}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-gradient-to-r from-purple-600 to-purple-700 rounded-xl p-4 text-center">
              <p className="text-xs font-medium text-purple-200 uppercase tracking-wide mb-1">Dari hampir menyerah menjadi:</p>
              <p className="text-2xl font-extrabold text-white">&ldquo;Kok bisa secepat ini?&rdquo;</p>
              <p className="text-sm text-purple-200 mt-2">
                Bukan karena Rina tiba-tiba jago desain. Bukan karena dia hire tim mahal.
                <br />
                <strong className="text-white">Tapi karena dia pakai tools yang tepat.</strong>
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            CHAPTER 5: THE REVEAL — What is this tool?
        ═══════════════════════════════════════ */}
        <section className="py-8 sm:py-12 bg-white">
          <div className="max-w-lg mx-auto px-5 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 leading-snug text-center mb-2">
              Tools yang Rina pakai namanya{' '}
              <span className="text-purple-600">KontenStudioAI</span>
            </h2>
            <p className="text-sm text-zinc-500 text-center max-w-md mx-auto mb-6">
              6 tools AI dalam 1 platform — semua yang kamu butuhkan untuk bikin konten jualan yang profesional.
            </p>

            <div className="space-y-2.5">
              {[
                {
                  icon: '📸',
                  name: 'AI Product Photo',
                  story: 'Yang bikin foto Rina keliatan premium. Upload 1 foto produk → pilih dari 8 style preset (Cafe Aesthetic, Studio Minimalis, Outdoor Nature, dll) → dapat foto model AI profesional.',
                  time: '30 detik',
                },
                {
                  icon: '🎬',
                  name: 'Script Generator',
                  story: 'Yang bikin video Rina masuk FYP. Input nama produk → AI buatkan script lengkap dengan hook, problem, solution, dan CTA yang proven.',
                  time: '10 detik',
                },
                {
                  icon: '📝',
                  name: 'Caption Generator',
                  story: 'Yang bikin Rina nggak pernah stuck nulis lagi. Input produk → caption siap posting dengan hashtag muncul instant.',
                  time: '5 detik',
                },
                {
                  icon: '🔍',
                  name: 'Image to Prompt',
                  story: 'Lihat foto produk kompetitor yang bagus? Upload → AI kasih tahu prompt-nya supaya kamu bisa bikin yang serupa.',
                  time: '10 detik',
                },
                {
                  icon: '🎥',
                  name: 'Video to Prompt',
                  story: 'Video kompetitor viral? Upload → AI breakdown kontennya jadi ide dan prompt yang bisa kamu pakai.',
                  time: '15 detik',
                },
                {
                  icon: '🔊',
                  name: 'Text to Voice',
                  story: 'Malu rekam suara sendiri? Ketik teks → langsung jadi voiceover profesional. Tinggal tempel di video.',
                  time: '10 detik',
                },
              ].map((tool) => (
                <div key={tool.name} className="bg-zinc-50 rounded-xl p-4 border border-zinc-100 hover:border-purple-200 transition-colors">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl mt-0.5 shrink-0">{tool.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-zinc-900">{tool.name}</p>
                        <span className="text-[10px] font-semibold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full shrink-0">~{tool.time}</span>
                      </div>
                      <p className="text-[13px] text-zinc-600 leading-relaxed mt-1">{tool.story}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 bg-purple-50 border border-purple-200 rounded-xl p-4 text-center">
              <p className="text-sm text-purple-800">
                <strong>Total waktu bikin semua konten:</strong>{' '}
                <span className="text-purple-600 font-bold">kurang dari 5 menit</span>
              </p>
              <p className="text-xs text-purple-600 mt-1">vs 3-5 jam kalau bikin manual atau hire freelancer</p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            CHAPTER 6: THE MIRROR — "This is you"
        ═══════════════════════════════════════ */}
        <section className="py-8 sm:py-12 bg-zinc-50">
          <div className="max-w-lg mx-auto px-5 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 text-center leading-snug mb-2">
              Cerita Rina mungkin <span className="text-purple-600">ceritamu juga.</span>
            </h2>
            <p className="text-sm text-zinc-500 text-center mb-6">Cek — kamu masuk yang mana?</p>

            <div className="space-y-2.5">
              {[
                {
                  who: '🛒 Seller / UMKM',
                  pain: 'Produk bagus tapi foto nggak meyakinkan. Kalah saing sama yang modalnya lebih gede.',
                  after: 'Foto produk keliatan selevel brand besar. Pembeli langsung percaya.',
                },
                {
                  who: '📱 Affiliator',
                  pain: 'Harus bikin materi promosi sendiri tapi nggak punya skill desain.',
                  after: 'Materi promosi siap pakai dalam hitungan detik. Tinggal posting, komisi mengalir.',
                },
                {
                  who: '🎬 Content Creator',
                  pain: 'Capek mikir ide konten tiap hari. Stuck di script, stuck di caption.',
                  after: 'Stok konten untuk berminggu-minggu. Posting jadi konsisten, engagement naik.',
                },
                {
                  who: '🏪 Social Commerce',
                  pain: 'Jualan di Shopee/TikTok Shop tapi visual kalah menarik.',
                  after: 'Thumbnail dan konten yang bikin orang berhenti scroll dan klik.',
                },
              ].map((item) => (
                <div key={item.who} className="bg-white rounded-xl p-4 border border-zinc-200">
                  <p className="text-sm font-bold text-zinc-900 mb-2">{item.who}</p>
                  <div className="space-y-1.5">
                    <div className="flex items-start gap-2">
                      <span className="text-red-500 text-xs mt-0.5 shrink-0">❌</span>
                      <p className="text-[13px] text-zinc-500 leading-snug">{item.pain}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-green-500 text-xs mt-0.5 shrink-0">✅</span>
                      <p className="text-[13px] text-zinc-700 leading-snug font-medium">{item.after}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 text-center">
              <Button size="md" onClick={scrollToPricing} className="w-full sm:w-auto">
                Ya, Saya Butuh Ini →
              </Button>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            CHAPTER 7: SOCIAL PROOF — Others like you
        ═══════════════════════════════════════ */}
        <section className="py-8 sm:py-12 bg-white">
          <div className="max-w-lg mx-auto px-5 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 text-center leading-snug mb-2">
              Bukan cuma Rina. <span className="text-purple-600">Mereka juga merasakan.</span>
            </h2>
            <p className="text-xs text-zinc-500 text-center mb-6">Cerita dari user yang udah pakai KontenStudioAI</p>

            <div className="space-y-3">
              {[
                {
                  name: 'Budi P.',
                  role: 'Affiliator Shopee · Top 5%',
                  avatar: '👨',
                  story: 'Dulu saya habiskan 2 jam per produk buat bikin materi promosi. Sekarang? Upload foto, klik 3 tombol, semua materi selesai. CTR naik, komisi juga naik. Ini investasi paling worth it tahun ini.',
                  metric: 'CTR naik sejak ganti visual',
                },
                {
                  name: 'Sari M.',
                  role: 'Owner Brand Skincare Lokal',
                  avatar: '👩',
                  story: 'Saya kira tools AI itu ribet. Ternyata tinggal upload foto dan pilih style. Foto produk saya sekarang nggak kalah sama brand besar yang bayar photographer jutaan. Customer saya sampai tanya "ini foto di studio ya?"',
                  metric: 'Hemat Rp 2jt+/bulan biaya foto',
                },
                {
                  name: 'Andi K.',
                  role: 'Content Creator TikTok · 50K',
                  avatar: '🧑',
                  story: 'Script Generator-nya gila sih. Saya tinggal input produk, langsung dapet script yang engaging. Teman saya sampai tanya "Lo hire copywriter ya?" Padahal cuma pakai AI. Sekarang posting konsisten tiap hari.',
                  metric: 'Konten 5x lebih banyak per minggu',
                },
              ].map((t) => (
                <div key={t.name} className="bg-zinc-50 rounded-xl p-4 border border-zinc-100">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-xl shrink-0">{t.avatar}</div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-zinc-900">{t.name}</p>
                      <p className="text-[11px] text-zinc-500">{t.role}</p>
                    </div>
                    <div className="ml-auto flex gap-0.5 shrink-0">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <p className="text-[13px] text-zinc-600 leading-relaxed italic">&ldquo;{t.story}&rdquo;</p>
                  <div className="mt-2.5 pt-2.5 border-t border-zinc-200">
                    <span className="text-[11px] font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full">📊 {t.metric}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            CHAPTER 8: THE MATH — Make the price obvious
        ═══════════════════════════════════════ */}
        <section className="py-8 sm:py-12 bg-zinc-50">
          <div className="max-w-lg mx-auto px-5 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 text-center leading-snug mb-2">
              Sekarang, <span className="text-purple-600">hitung sendiri.</span>
            </h2>
            <p className="text-sm text-zinc-500 text-center mb-6">Ini yang biasa orang keluarkan untuk konten yang sama.</p>

            <div className="space-y-2">
              {[
                { item: 'Foto produk profesional', cost: 'Rp 150rb–500rb / sesi', note: 'Dan hasilnya cuma bisa dipakai sekali.' },
                { item: 'Copywriter untuk script & caption', cost: 'Rp 100rb–300rb / batch', note: 'Belum tentu ngerti produkmu.' },
                { item: 'Voiceover freelancer', cost: 'Rp 50rb–200rb / audio', note: 'Tiap revisi bayar lagi.' },
                { item: 'Tools AI bulanan (ChatGPT, etc)', cost: 'Rp 200rb–500rb / bulan', note: 'Nggak spesifik buat konten jualan.' },
              ].map((row) => (
                <div key={row.item} className="flex items-center gap-3 bg-white rounded-xl p-3 border border-zinc-200">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-zinc-800">{row.item}</p>
                    <p className="text-[11px] text-zinc-400 mt-0.5">{row.note}</p>
                  </div>
                  <span className="text-xs font-bold text-red-500 bg-red-50 px-2.5 py-1 rounded-full shrink-0 line-through">{row.cost}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 bg-zinc-900 rounded-xl p-5 text-center text-white">
              <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Total kalau bayar satuan per bulan:</p>
              <p className="text-2xl font-extrabold mt-1 text-red-400 line-through">Rp 500rb – 2 juta+</p>
              <div className="mt-4 pt-4 border-t border-zinc-700">
                <p className="text-xs text-zinc-400">Dengan KontenStudioAI, kamu cukup bayar:</p>
                <p className="text-3xl font-extrabold mt-1 text-white">{formatRupiah(displayPrice)}</p>
                <p className="text-sm font-bold text-yellow-400 mt-1">SEKALI. SELAMANYA.</p>
                <p className="text-xs text-zinc-500 mt-1">Nggak ada langganan. Nggak ada hidden fee.</p>
              </div>
            </div>

            <div className="mt-4 text-center">
              <p className="text-sm text-zinc-600 leading-relaxed mb-4">
                Rina bayar {formatRupiah(displayPrice)} sekali — dan sudah hemat{' '}
                <strong className="text-zinc-900">Rp 2 juta+ per bulan</strong> yang tadinya dia habiskan
                untuk freelancer dan bikin manual. Sekarang giliran kamu.
              </p>
              <Button size="lg" onClick={scrollToPricing} className="w-full sm:w-auto text-base px-8 py-3.5">
                ⚡ Ambil Akses Sekarang — {formatRupiah(displayPrice)}
              </Button>
              <p className="text-xs text-red-600 font-semibold mt-2">
                ⚠️ Harga launch ini terbatas. Bisa naik kapan saja tanpa pemberitahuan.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            PRICING — Checkout section
        ═══════════════════════════════════════ */}
        <PricingSection
          price={price}
          promoActive={promoActive}
          promoPrice={promoPrice}
          productName={productName}
        />

        {/* ═══════════════════════════════════════
            CHAPTER 9: FAQ — Kill every objection
        ═══════════════════════════════════════ */}
        <section className="py-8 sm:py-12 bg-white">
          <div className="max-w-lg mx-auto px-5 sm:px-6">
            <h2 className="text-lg sm:text-xl font-bold text-zinc-900 text-center mb-1">
              Pertanyaan yang sering muncul sebelum beli
            </h2>
            <p className="text-xs text-zinc-500 text-center mb-5">Kalau pertanyaanmu belum terjawab, chat kami via WhatsApp.</p>

            <div className="space-y-2">
              {[
                {
                  q: 'Ini beneran sekali bayar? Nggak ada biaya bulanan?',
                  a: 'Beneran. Sekali bayar, akses selamanya. Nggak ada auto-debit, nggak ada biaya tersembunyi. Bayar hari ini, pakai selamanya.',
                },
                {
                  q: 'Saya nggak ngerti teknologi / AI. Bisa pakai?',
                  a: 'Justru tools ini dibuat untuk yang BUKAN orang teknis. Upload foto → pilih style → jadi. Sesimpel posting Instagram. Rina juga bukan orang IT.',
                },
                {
                  q: 'Foto produk saya jelek / cuma foto HP. Bisa?',
                  a: 'Bisa. AI-nya memang dirancang untuk upgrade foto biasa jadi terlihat profesional. Yang penting ada foto produk — kualitas HP biasa pun cukup.',
                },
                {
                  q: 'Bisa dipakai untuk produk apa aja?',
                  a: 'Fashion, skincare, makanan, elektronik, kerajinan tangan — selama ada foto produk, bisa dipakai. Style preset-nya juga cocok untuk berbagai kategori.',
                },
                {
                  q: 'Kalau nggak cocok, bisa refund?',
                  a: 'Bisa. Kalau kamu merasa tools-nya nggak sesuai, hubungi kami via WhatsApp. Kami bantu sampai bisa atau kembalikan uangmu.',
                },
                {
                  q: 'Berapa lama sampai bisa dipakai setelah bayar?',
                  a: 'Langsung. Setelah pembayaran terverifikasi, link akses dikirim ke email kamu. Biasanya kurang dari 5 menit.',
                },
                {
                  q: 'Apa bedanya dengan ChatGPT / Canva?',
                  a: 'KontenStudioAI dirancang khusus untuk konten jualan. Bukan tools umum. Fitur seperti AI Product Photo dengan 8 style preset, script dengan struktur hook-problem-CTA — itu nggak ada di ChatGPT atau Canva.',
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

        {/* ═══════════════════════════════════════
            CHAPTER 10: THE FINAL CLOSE — Emotional ending
        ═══════════════════════════════════════ */}
        <section className="py-10 sm:py-14 bg-zinc-900">
          <div className="max-w-lg mx-auto px-5 sm:px-6 text-center">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
              Kamu punya 2 pilihan sekarang.
            </h2>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              <div className="bg-red-950/40 border border-red-800/40 rounded-xl p-4">
                <p className="text-xs font-bold text-red-400 uppercase tracking-wider mb-2">❌ Pilihan 1</p>
                <p className="text-sm text-red-300 leading-relaxed">
                  Tutup halaman ini. Besok posting konten yang sama. Foto flat, caption seadanya,
                  script ngarang sendiri. Hasilnya? Ya tetap seperti kemarin. Produk bagus,
                  tapi nggak ada yang beli.
                </p>
              </div>

              <div className="bg-green-950/40 border border-green-800/40 rounded-xl p-4">
                <p className="text-xs font-bold text-green-400 uppercase tracking-wider mb-2">✅ Pilihan 2</p>
                <p className="text-sm text-green-300 leading-relaxed">
                  Ambil tools ini sekarang. 5 menit dari sekarang, kamu sudah bisa bikin foto model AI,
                  script video, dan caption siap posting. Seperti Rina — yang dari hampir menyerah,
                  sekarang kontennya nggak kalah sama brand besar.
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-sm text-zinc-400 leading-relaxed max-w-md mx-auto">
              <p>
                Rina juga pernah ragu. Dia pikir {formatRupiah(displayPrice)} itu mahal.
                Tapi setelah hitung — dia habis {' '}
                <strong className="text-white">Rp 750.000 per bulan untuk freelancer</strong>{' '}
                yang hasilnya biasa saja.
              </p>
              <p>
                {formatRupiah(displayPrice)} sekali bayar. <strong className="text-white">Akses selamanya.</strong>{' '}
                Itu lebih murah dari <em>1x sesi foto produk</em>.
              </p>
            </div>

            <div className="mt-6 inline-flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs text-zinc-500">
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
                className="w-full sm:w-auto text-base px-10 py-4 bg-purple-600 hover:bg-purple-700"
              >
                Mulai Seperti Rina — Ambil Akses Sekarang →
              </Button>
            </div>
            <p className="mt-3 text-xs text-zinc-500">
              Langsung aktif setelah bayar. Nggak pakai nunggu. Nggak pakai ribet.
            </p>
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
