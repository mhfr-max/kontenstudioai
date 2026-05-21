import { createServiceClient } from '@/lib/supabase/server'
import SettingsForm from '@/components/admin/SettingsForm'
import type { IConfig } from '@/types'

export const dynamic = 'force-dynamic'

async function getConfig(): Promise<IConfig> {
  const supabase = await createServiceClient()
  const { data } = await supabase.from('config').select('key, value')

  const defaults: IConfig = {
    product_price: '197000',
    product_name: 'KontenStudioAI — Akses Selamanya',
    promo_active: 'false',
    promo_price: '97000',
    email_subject: 'Selamat! Akses KontenStudioAI kamu sudah siap 🎉',
    telegram_link: '',
    meta_pixel_id: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '',
    meta_capi_token: process.env.META_CAPI_ACCESS_TOKEN ?? '',
    meta_test_event_code: process.env.META_TEST_EVENT_CODE ?? '',
    brevo_from_name: process.env.BREVO_FROM_NAME ?? '',
    brevo_from_email: process.env.BREVO_FROM_EMAIL ?? '',
    pakasir_sandbox: 'false',
  }

  if (!data) return defaults

  for (const row of data) {
    if (row.key in defaults) {
      defaults[row.key as keyof IConfig] = row.value
    }
  }

  return defaults
}

export default async function AdminSettingsPage() {
  const config = await getConfig()

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900 mb-8">Pengaturan</h1>

      <div className="bg-white rounded-xl border border-zinc-200 p-8 max-w-3xl">
        <SettingsForm initialConfig={config} />
      </div>
    </div>
  )
}
