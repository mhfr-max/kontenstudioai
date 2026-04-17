'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    question: 'Apakah ini benar-benar sekali bayar?',
    answer:
      'Ya. Kamu bayar satu kali dan mendapat akses selamanya. Tidak ada biaya langganan bulanan, tidak ada biaya tersembunyi.',
  },
  {
    question: 'Saya pemula dan tidak bisa desain, apakah tetap bisa pakai?',
    answer:
      'Bisa. Tools ini dirancang agar siapa pun bisa langsung pakai tanpa skill desain atau editing. Cukup upload foto atau isi detail produk, sisanya diproses AI.',
  },
  {
    question: 'Bisa dipakai untuk berbagai jenis produk?',
    answer:
      'Ya. Tools ini bisa dipakai untuk produk apa saja — fashion, skincare, makanan, elektronik, dan lainnya. Selama ada foto produk, kamu bisa generate kontennya.',
  },
  {
    question: 'Apa saja yang saya dapatkan setelah beli?',
    answer:
      'Kamu dapat akses ke semua tools: AI Product Photo, Script Generator, Caption Generator, Image to Prompt, Video to Prompt, dan Text to Voice. Termasuk update fitur di masa depan.',
  },
  {
    question: 'Berapa cepat akses aktif setelah bayar?',
    answer:
      'Akses dikirim otomatis ke email kamu dalam hitungan menit setelah pembayaran terkonfirmasi.',
  },
  {
    question: 'Apakah ada batasan penggunaan?',
    answer:
      'Tidak ada batasan. Kamu bisa menggunakan semua tools sepuasnya tanpa limit.',
  },
  {
    question: 'Apakah bisa refund?',
    answer:
      'Kami memberikan garansi kepuasan — jika kamu merasa tools ini tidak sesuai ekspektasi, hubungi tim kami via email dan kami akan bantu kamu sampai mendapatkan hasil yang maksimal. Kepuasan kamu adalah prioritas kami.',
  },
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-14 sm:py-20 bg-zinc-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
            Pertanyaan yang Sering Ditanyakan
          </h2>
          <p className="mt-3 text-base sm:text-lg text-zinc-600">
            Masih ragu? Mungkin jawabannya ada di sini.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-zinc-200 overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer"
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              >
                <span className="font-semibold text-zinc-900 pr-6 text-[15px] sm:text-base">
                  {faq.question}
                </span>
                <svg
                  className={`w-5 h-5 text-zinc-400 shrink-0 transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-4 sm:px-6 sm:pb-5">
                      <p className="text-zinc-600 leading-relaxed text-[15px]">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
