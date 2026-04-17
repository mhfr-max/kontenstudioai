import { createStaticClient } from '@/lib/supabase/server'
import Navbar from '@/components/landing/Navbar'
import HeroSection from '@/components/landing/HeroSection'
import SocialProofBar from '@/components/landing/SocialProofBar'
import ProblemSection from '@/components/landing/ProblemSection'
import HowItWorksSection from '@/components/landing/HowItWorksSection'
import ToolStackSection from '@/components/landing/ToolStackSection'
import DemoSection from '@/components/landing/DemoSection'
import MidPageCta from '@/components/landing/MidPageCta'
import AudienceSection from '@/components/landing/AudienceSection'
import PricingSection from '@/components/landing/PricingSection'
import TestimonialsSection from '@/components/landing/TestimonialsSection'
import FaqSection from '@/components/landing/FaqSection'
import FinalCta from '@/components/landing/FinalCta'
import StickyMobileCta from '@/components/landing/StickyMobileCta'
import WhatsAppFloat from '@/components/landing/WhatsAppFloat'
import ExitIntentPopup from '@/components/landing/ExitIntentPopup'
import PageViewTracker from '@/components/PageViewTracker'

export const revalidate = 3600 // ISR: revalidate setiap 1 jam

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

export default async function HomePage() {
  const config = await getConfig()

  const price = Number(config?.product_price ?? '197000')
  const promoActive = config?.promo_active === 'true'
  const promoPrice = Number(config?.promo_price ?? '97000')
  const productName = config?.product_name ?? 'KontenStudioAI — Akses Selamanya'

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <SocialProofBar />
        <ProblemSection />
        <HowItWorksSection />
        <ToolStackSection />
        <DemoSection />
        <MidPageCta />
        <AudienceSection />
        <PricingSection
          price={price}
          promoActive={promoActive}
          promoPrice={promoPrice}
          productName={productName}
        />
        <TestimonialsSection />
        <FaqSection />
        <FinalCta />
      </main>
      <StickyMobileCta />
      <WhatsAppFloat />
      <ExitIntentPopup />
      <PageViewTracker />

      {/* Footer */}
      <footer className="bg-zinc-900 text-zinc-400 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm">
              &copy; {new Date().getFullYear()} KontenStudioAI. Semua hak dilindungi.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="hover:text-white transition-colors">
                Syarat & Ketentuan
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
