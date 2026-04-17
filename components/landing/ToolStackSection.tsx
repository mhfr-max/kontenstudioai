import Badge from '@/components/ui/Badge'

const tools = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
      </svg>
    ),
    title: 'AI Product Photo',
    benefit: 'Generate foto model dengan produk kamu — pilih dari 8+ preset style seperti Studio Minimalis, Cafe Aesthetic, Outdoor Nature. Atur pose, lighting, dan aspect ratio sesuai kebutuhan.',
    tags: ['8+ Style Preset', 'Model AI', 'Custom Setting'],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    title: 'Script Generator',
    benefit: 'Buat script video TikTok/Reels dengan framework PAS, AIDA, atau Short Selling — tinggal isi produk, pilih durasi dan tone, langsung jadi.',
    tags: ['PAS/AIDA/BAB', 'Multi-Platform', '3 Step Wizard'],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
      </svg>
    ),
    title: 'Caption Generator',
    benefit: 'Generate caption multi-platform dengan SEO keywords otomatis. Pilih tone, bahasa, dan CTA — langsung dapat beberapa variasi.',
    tags: ['SEO Keywords', 'Multi Variasi', 'Multi Bahasa'],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 3.75H6A2.25 2.25 0 003.75 6v1.5M16.5 3.75H18A2.25 2.25 0 0120.25 6v1.5m0 9V18A2.25 2.25 0 0118 20.25h-1.5m-9 0H6A2.25 2.25 0 013.75 18v-1.5M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Image to Prompt',
    benefit: 'Upload gambar referensi, AI akan buat prompt detail untuk recreate style yang sama — cocok buat contek visual kompetitor.',
    tags: ['Reverse Engineer', 'JPG/PNG/WebP'],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
      </svg>
    ),
    title: 'Video to Prompt',
    benefit: 'Analisa video hingga 20MB — AI breakdown style visual, gerakan kamera, dan komposisi jadi prompt yang bisa kamu pakai ulang.',
    tags: ['MP4/WebM/MOV', 'Max 20MB'],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
      </svg>
    ),
    title: 'Text to Voice',
    benefit: 'Ubah teks jadi narasi suara natural — pilih dari beberapa voice AI untuk voice-over video produk kamu.',
    tags: ['Multiple Voice', 'Natural Sound'],
  },
]

export default function ToolStackSection() {
  return (
    <section id="fitur" className="py-14 sm:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
            Semua Tools Utama dalam{' '}
            <span className="text-purple-600">Satu Akses</span>
          </h2>
          <p className="mt-4 text-lg text-zinc-600 max-w-2xl mx-auto">
            Satu tools saja bisa hemat waktu berkali-kali. Sekarang semua workflow
            utama bisa diakses dalam satu pembayaran.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map((tool) => (
            <div
              key={tool.title}
              className="flex flex-col gap-3 p-5 rounded-xl bg-zinc-50 border border-zinc-100 hover:border-purple-200 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                  {tool.icon}
                </div>
                <div>
                  <h3 className="font-bold text-zinc-900 mb-1">{tool.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{tool.benefit}</p>
                </div>
              </div>
              {'tags' in tool && (tool as { tags: string[] }).tags && (
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {(tool as { tags: string[] }).tags.map((tag: string) => (
                    <span key={tag} className="text-[10px] font-medium bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Coming soon + future updates */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-6 py-3">
            <Badge variant="warning">Coming Soon</Badge>
            <span className="text-zinc-700 font-medium text-sm">UGC Image Generator &amp; update fitur lainnya</span>
          </div>
        </div>
      </div>
    </section>
  )
}
