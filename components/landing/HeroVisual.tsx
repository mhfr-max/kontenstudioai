'use client'

import { motion, type Variants } from 'framer-motion'
import Image from 'next/image'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
  }),
}

const scriptSnippet = `[Hook] "Kamu masih pakai foto produk seadanya?"\n[Problem] Foto yang sama, tapi fotonya beda...\n[Solution] Langsung keliatan lebih mahal.`

const captionSnippet = `Foto produk kamu masih kalah saing? 😩\n\nUpload 1 foto → jadi foto model AI\n✅ 8+ style preset\n✅ Langsung siap posting`

export default function HeroVisual() {
  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Flow label */}
      <p className="text-center text-sm text-zinc-400 mb-4 font-medium">
        1 foto → jadi konten siap jualan
      </p>

      <div className="space-y-3">
        {/* Product Photo Card (input) */}
        <motion.div
          className="bg-zinc-50 rounded-2xl border border-zinc-200 p-3 sm:p-4"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-full">
              Foto Produk
            </span>
          </div>
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-zinc-100">
            <Image
              src="/images/before.webp"
              alt="Foto produk asli"
              fill
              className="object-cover"
              sizes="(max-width: 448px) 100vw, 448px"
              priority
            />
          </div>
        </motion.div>

        {/* Arrow indicator */}
        <motion.div
          className="flex justify-center"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
        >
          <div className="flex items-center gap-2 text-purple-500">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
            </svg>
            <span className="text-xs font-semibold text-purple-600">AI Generate</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
            </svg>
          </div>
        </motion.div>

        {/* Output cards — 3 results */}
        <div className="grid grid-cols-2 gap-3">
          {/* Model Result Card (main focus — spans full width on top) */}
          <motion.div
            className="col-span-2 bg-white rounded-2xl border-2 border-purple-200 p-3 sm:p-4 shadow-lg shadow-purple-100/50 relative"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">
                Foto Model (AI)
              </span>
              <span className="text-[10px] font-semibold text-white bg-purple-600 px-2 py-0.5 rounded-full">
                Generated
              </span>
            </div>
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-purple-50">
              <Image
                src="/images/after.webp"
                alt="Foto model AI dengan produk"
                fill
                className="object-cover"
                sizes="(max-width: 448px) 100vw, 448px"
                priority
              />
            </div>
          </motion.div>

          {/* Script Card */}
          <motion.div
            className="bg-white rounded-2xl border border-zinc-200 p-3 sm:p-4"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-medium text-zinc-500 bg-zinc-50 px-2 py-0.5 rounded-full">
                🎬 Script Siap Pakai
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-zinc-500 leading-relaxed line-clamp-3 font-mono">
              {scriptSnippet}
            </p>
          </motion.div>

          {/* Caption Card */}
          <motion.div
            className="bg-white rounded-2xl border border-zinc-200 p-3 sm:p-4"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-medium text-zinc-500 bg-zinc-50 px-2 py-0.5 rounded-full">
                📝 Caption Siap Upload
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-zinc-500 leading-relaxed line-clamp-3 font-mono">
              {captionSnippet}
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
