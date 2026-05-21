'use client'

import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'
import HeroVisual from '@/components/landing/HeroVisual'
import { trackPixelEvent } from '@/lib/pixel'

export default function HeroSection() {
  const scrollToPricing = () => {
    trackPixelEvent('AddToCart', { contentName: 'KontenStudioAI', currency: 'IDR' })
    const formEl = document.getElementById('checkout-form')
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' })
      setTimeout(() => document.getElementById('checkout-name')?.focus(), 600)
    }
  }

  const scrollToResults = () => {
    document.getElementById('hasil')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative flex items-center pt-20 pb-10 sm:pb-14 overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-50/60 via-white to-white" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            className="text-center lg:text-left"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-600" />
              </span>
              AI Content Tools untuk Seller Online
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-zinc-900 leading-[1.1] tracking-tight">
              Foto Produk Jelek ={' '}
              <span className="text-purple-600">Susah Laku</span>
            </h1>

            {/* Subheadline */}
            <p className="mt-5 text-lg sm:text-xl text-zinc-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Ubah jadi konten siap jualan dalam hitungan detik — tanpa skill desain, tanpa ribet.
            </p>

            {/* CTAs */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Button size="lg" onClick={scrollToPricing}>
                Dapatkan Akses Sekarang
              </Button>
              <Button size="lg" variant="outline" onClick={scrollToResults}>
                Lihat Hasilnya ↓
              </Button>
            </div>

            {/* Trust microcopy */}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 justify-center lg:justify-start text-sm text-zinc-500">
              <span>✔ Sekali bayar</span>
              <span>✔ Tanpa langganan</span>
              <span>✔ Langsung bisa dipakai</span>
            </div>
          </motion.div>

          {/* Visual — Product → Content transformation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
