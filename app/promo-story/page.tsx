import { createStaticClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'
import PromoStoryPage from '@/components/promo/PromoStoryPage'
import PageViewTracker from '@/components/PageViewTracker'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'KontenStudioAI — Cerita Seller yang Berhenti Buang Waktu',
  description:
    'Dari foto seadanya ke konten profesional dalam 30 detik. Baca cerita bagaimana 1 tools mengubah cara jualan online.',
  robots: { index: false, follow: false },
}

async function getConfig() {
  try {
    const supabase = createStaticClient()
    const { data } = await supabase.from('config').select('key, value')
    if (!data) return null
    const config: Record<string, string> = {}
    for (const row of data) {
      config[row.key] = row.value
    }
    return config
  } catch {
    return null
  }
}

export default async function PromoStoryLandingPage() {
  const config = await getConfig()

  const price = Number(config?.product_price ?? '197000')
  const promoActive = config?.promo_active === 'true'
  const promoPrice = Number(config?.promo_price ?? '97000')
  const productName = config?.product_name ?? 'KontenStudioAI — Akses Selamanya'

  return (
    <>
      <PromoStoryPage
        price={price}
        promoActive={promoActive}
        promoPrice={promoPrice}
        productName={productName}
      />
      <PageViewTracker />
    </>
  )
}
