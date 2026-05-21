import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import { getConfigValue } from '@/lib/config'
import MetaPixel from '@/components/MetaPixel'
import MicrosoftClarity from '@/components/MicrosoftClarity'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin', 'latin-ext'],
})

export const metadata: Metadata = {
  title: 'KontenStudioAI — Konten Produk Lebih Cepat Pakai AI',
  description:
    'Ubah satu foto produk jadi konten siap pakai — foto profesional, script, caption, sampai prompt video. Sekali bayar, akses selamanya.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://kontenstudioai.site'),
  openGraph: {
    title: 'KontenStudioAI — Konten Produk Lebih Cepat Pakai AI',
    description:
      'Ubah satu foto produk jadi konten siap pakai — foto profesional, script, caption, sampai prompt video.',
    type: 'website',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'KontenStudioAI — AI Content Tools untuk Seller Online',
      },
    ],
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const pixelId = await getConfigValue('meta_pixel_id', process.env.NEXT_PUBLIC_META_PIXEL_ID)
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID

  return (
    <html lang="id" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        {children}

        {pixelId && <MetaPixel pixelId={pixelId} />}
        {clarityId && <MicrosoftClarity clarityId={clarityId} />}
      </body>
    </html>
  )
}
