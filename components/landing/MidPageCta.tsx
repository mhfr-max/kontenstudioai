'use client'

import Button from '@/components/ui/Button'

export default function MidPageCta() {
  const scrollToPricing = () => {
    const formEl = document.getElementById('checkout-form')
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' })
      setTimeout(() => document.getElementById('checkout-name')?.focus(), 600)
    }
  }

  return (
    <section className="py-10 sm:py-14 bg-purple-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900">
          Hasilnya terlihat lebih siap pakai, kan?
        </h2>
        <p className="mt-3 text-zinc-600 max-w-xl mx-auto">
          Semua output di atas bisa kamu generate sendiri — cuma butuh satu foto produk dan beberapa klik.
        </p>
        <div className="mt-6">
          <Button size="lg" onClick={scrollToPricing}>
            Dapatkan Akses Sekarang
          </Button>
        </div>
        <p className="mt-3 text-sm text-zinc-400">
          Sekali bayar, akses selamanya. Tanpa biaya bulanan.
        </p>
      </div>
    </section>
  )
}
