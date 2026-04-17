'use client'

import type { Variants } from 'framer-motion'
import { motion } from 'framer-motion'

const testimonials = [
  {
    name: 'Rina S.',
    role: 'Creator TikTok',
    avatar: '👩‍🎨',
    context: 'Dulu habiskan 2-3 jam edit foto sebelum posting',
    content:
      'Sekarang tinggal upload foto produk, pilih gaya, dan hasilnya langsung bisa dipakai. Waktu bikin konten jauh lebih singkat dari sebelumnya.',
    highlight: 'Hemat 2+ jam per hari',
  },
  {
    name: 'Budi P.',
    role: 'Affiliator Shopee',
    avatar: '🧑‍💼',
    context: 'Sering kesulitan bikin materi promosi yang menarik',
    content:
      'Setelah pakai AI Photo dan Script Generator, materi promosi affiliate jadi lebih rapi. Foto produk terlihat lebih meyakinkan dan script-nya tinggal sesuaikan sedikit.',
    highlight: 'Konversi naik setelah pakai',
  },
  {
    name: 'Sari W.',
    role: 'Owner Online Shop',
    avatar: '👩‍💻',
    context: 'Biasa bayar fotografer Rp500rb per sesi foto',
    content:
      'Sekarang bisa generate foto produk sendiri kapan aja. Hasilnya cukup oke buat feed Instagram dan marketplace. Hemat waktu dan biaya produksi.',
    highlight: 'Hemat Rp500rb+ per sesi',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } },
}

export default function TestimonialsSection() {
  return (
    <section className="py-14 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
            Kata Mereka yang Sudah Pakai
          </h2>
          <p className="mt-3 text-base sm:text-lg text-zinc-600 max-w-2xl mx-auto">
            Pengalaman nyata dari pengguna KontenStudioAI.
          </p>
        </div>

        <motion.div
          className="grid md:grid-cols-3 gap-5 sm:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={cardVariants}
              className="bg-zinc-50 rounded-2xl p-6 sm:p-7 border border-zinc-100 flex flex-col"
            >
              {/* Context badge */}
              <p className="text-xs text-purple-600 font-medium bg-purple-50 rounded-lg px-3 py-1.5 inline-block self-start mb-4">
                {t.context}
              </p>

              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Content — chat bubble style */}
              <div className="bg-white rounded-xl p-4 border border-zinc-100 flex-1">
                <p className="text-zinc-700 text-[15px] leading-relaxed">
                  &ldquo;{t.content}&rdquo;
                </p>
              </div>

              {/* Result highlight */}
              <div className="mt-3 bg-green-50 border border-green-100 rounded-lg px-3 py-2 text-center">
                <p className="text-xs font-semibold text-green-700">📈 {t.highlight}</p>
              </div>

              {/* Author */}
              <div className="mt-4 pt-4 border-t border-zinc-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-lg">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-zinc-900 text-sm">{t.name}</p>
                  <p className="text-xs text-zinc-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
