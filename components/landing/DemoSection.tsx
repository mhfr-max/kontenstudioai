import BeforeAfterSlider from '@/components/ui/BeforeAfterSlider'

const outputSamples = [
  {
    type: 'Script',
    label: '🎬 Script Siap Pakai (Format PAS)',
    content: `[Hook] "Kamu masih pakai foto produk seadanya? Coba perhatiin..."

[Problem] Produk yang sama, tapi fotonya beda — langsung keliatan lebih mahal. Selama ini kamu habiskan waktu berjam-jam edit foto tapi hasilnya masih kurang meyakinkan.

[Agitate] Sementara kompetitor kamu sudah pakai foto dengan model, background aesthetic, dan lighting studio.

[Solution] Nah, KontenStudioAI bantu kamu ubah 1 foto produk jadi foto model AI — cuma dalam hitungan detik.

[CTA] Link di bio, sekali bayar akses selamanya.`,
  },
  {
    type: 'Caption',
    label: '📝 Caption Siap Upload (TikTok)',
    content: `Foto produk kamu masih kalah saing? 😩

Coba upload 1 foto aja ke KontenStudioAI — langsung jadi foto dengan model AI, background cafe aesthetic, studio minimalis, dan banyak lagi.

✅ 8+ style preset siap pakai
✅ Pilih pose & lighting sendiri
✅ Tanpa sewa fotografer & model

Sekali bayar, akses selamanya.
👉 Link di bio

#kontenkreator #jualanOnline #AItools #fotoproduk`,
  },
]

export default function ResultsSection() {
  return (
    <section id="hasil" className="py-14 sm:py-20 bg-zinc-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
            Lihat Bagaimana Output{' '}
            <span className="text-purple-600">Terasa Lebih Siap Pakai</span>
          </h2>
          <p className="mt-4 text-lg text-zinc-600 max-w-2xl mx-auto">
            Tidak perlu edit ulang — langsung bisa dipakai untuk jualan.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Before/After Photo Proof */}
          <div>
            <div className="bg-white rounded-2xl border border-zinc-200 p-4 sm:p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                  AI Product Photo
                </span>
              </div>
              <BeforeAfterSlider
                beforeSrc="/images/before.webp"
                afterSrc="/images/after.webp"
                beforeAlt="Foto produk sebelum AI"
                afterAlt="Foto produk sesudah AI"
              />
              <p className="text-sm text-zinc-500 text-center mt-3">
                Geser untuk bandingkan — foto asli vs hasil AI
              </p>
              <p className="text-xs text-purple-500 font-medium text-center mt-1">
                ⚡ Dibuat dalam beberapa detik
              </p>
            </div>
          </div>

          {/* Script & Caption Samples */}
          <div className="space-y-5">
            {outputSamples.map((sample) => (
              <div
                key={sample.type}
                className="bg-white rounded-2xl border border-zinc-200 p-5 sm:p-6"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                    {sample.type} Generator
                  </span>
                </div>
                <p className="text-sm font-medium text-zinc-700 mb-2">{sample.label}</p>
                <div className="bg-zinc-50 rounded-xl p-4 text-sm text-zinc-600 leading-relaxed whitespace-pre-line font-mono">
                  {sample.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
