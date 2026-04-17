export default function SocialProofBar() {
  const stats = [
    { value: '6', label: 'AI Tools dalam 1 Akses' },
    { value: '8+', label: 'Style Preset Foto' },
    { value: '4', label: 'Framework Script' },
  ]

  return (
    <section className="py-6 sm:py-8 bg-zinc-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 gap-4 sm:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-xl sm:text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
