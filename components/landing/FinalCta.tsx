'use client'

import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'

export default function FinalCta() {
  const scrollToPricing = () => {
    const formEl = document.getElementById('checkout-form')
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' })
      setTimeout(() => document.getElementById('checkout-name')?.focus(), 600)
    }
  }

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-purple-600 to-purple-800 overflow-hidden">
      <motion.div
        className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          Kalau konten terlihat lebih rapi, peluang dilihat juga ikut naik
        </h2>
        <p className="mt-5 text-base sm:text-lg text-purple-100 max-w-xl mx-auto leading-relaxed">
          Foto produk, script, caption, sampai prompt video — semua dalam satu akses.
          Mulai sekarang, biar kontenmu tidak terlihat biasa.
        </p>

        {/* Value recap */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-purple-200">
          <span>✓ 6 AI Tools</span>
          <span>✓ Sekali bayar</span>
          <span>✓ Tanpa biaya bulanan</span>
          <span>✓ Update gratis</span>
        </div>

        <div className="mt-8">
          <Button
            size="lg"
            variant="secondary"
            className="bg-white text-purple-700 hover:bg-purple-50"
            onClick={scrollToPricing}
          >
            Mulai Sekarang →
          </Button>
        </div>
        <p className="mt-4 text-sm text-purple-200/80">
          Langsung aktif setelah pembayaran. Tanpa proses manual.
        </p>
      </motion.div>
    </section>
  )
}
