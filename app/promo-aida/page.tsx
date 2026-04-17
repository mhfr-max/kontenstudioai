import { createStaticClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'
import PromoAidaPage from '@/components/promo/PromoAidaPage'
import PageViewTracker from '@/components/PageViewTracker'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'KontenStudioAI — Konten Jualan Lebih Niat, Tanpa Ribet',
  description:
    '1 foto produk bisa jadi foto model AI, script, dan caption siap pakai. Sekali bayar, akses selamanya.',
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

export default async function PromoAidaLandingPage() {
  const config = await getConfig()

  const price = Number(config?.product_price ?? '197000')
  const promoActive = config?.promo_active === 'true'
  const promoPrice = Number(config?.promo_price ?? '97000')
  const productName = config?.product_name ?? 'KontenStudioAI — Akses Selamanya'

  return (
    <>
      <PromoAidaPage
        price={price}
        promoActive={promoActive}
        promoPrice={promoPrice}
        productName={productName}
      />
      <PageViewTracker />
    </>
  )
}
