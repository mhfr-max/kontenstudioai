const steps = [
  {
    number: '1',
    title: 'Upload Foto & Isi Detail Produk',
    description: 'Upload foto produk, pilih kategori, dan isi deskripsi singkat. AI juga bisa auto-fill detail produk kamu.',
  },
  {
    number: '2',
    title: 'Pilih Setting & Style',
    description: 'Pilih preset style (Studio, Cafe, Outdoor, dll), atur model, pose, lighting, dan format output sesuai kebutuhan.',
  },
  {
    number: '3',
    title: 'Generate & Langsung Pakai',
    description: 'Klik generate — dalam hitungan detik, konten siap pakai langsung tersedia. Foto, script, caption, semua sekaligus.',
  },
]

export default function HowItWorksSection() {
  return (
    <section className="py-14 sm:py-20 bg-zinc-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
            Satu Workflow, Lebih Cepat dari Kerja Manual
          </h2>
          <p className="mt-4 text-lg text-zinc-600 max-w-2xl mx-auto">
            Tiga langkah sederhana untuk konten produk yang lebih siap pakai.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-10">
          {steps.map((step, i) => (
            <div key={step.number} className="relative text-center">
              {/* Connector line (desktop only) */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-purple-200" aria-hidden="true" />
              )}

              {/* Step number */}
              <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-purple-100 text-purple-700 text-2xl font-bold mb-5">
                {step.number}
              </div>

              <h3 className="text-lg font-bold text-zinc-900 mb-2">{step.title}</h3>
              <p className="text-zinc-600 text-[15px] leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
