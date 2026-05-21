import { createStaticClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'
import PromoAffiliatorPageV2 from '@/components/promo/PromoAffiliatorPageV2'
import PageViewTracker from '@/components/PageViewTracker'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'KontenStudioAI untuk Affiliator — Materi Promosi Siap Pakai dalam 30 Detik',
  description:
    'Bikin foto model AI, script hook, dan caption untuk setiap produk affiliasi. Nggak perlu skill desain. Sekali bayar, akses selamanya.',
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

export default async function PromoAffiliatorV2LandingPage() {
  const config = await getConfig()

  const price = Number(config?.product_price ?? '149000')
  const promoActive = config?.promo_active === 'true'
  const promoPrice = Number(config?.promo_price ?? '149000')
  const productName = config?.product_name ?? 'KontenStudioAI - Akses Selamanya'

  return (
    <>
      <PromoAffiliatorPageV2
        price={price}
        promoActive={promoActive}
        promoPrice={promoPrice}
        productName={productName}
      />
      <PageViewTracker />
    </>
  )
}
