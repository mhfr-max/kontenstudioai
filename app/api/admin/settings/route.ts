import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'
import { z } from 'zod'

const settingsSchema = z.object({
  product_price: z.string().refine((v) => {
    const n = Number(v)
    return !isNaN(n) && n > 0 && n <= 99999999
  }, 'Harga tidak valid'),
  product_name: z.string().min(1).max(255),
  promo_active: z.enum(['true', 'false']),
  promo_price: z.string().refine((v) => {
    const n = Number(v)
    return !isNaN(n) && n > 0 && n <= 99999999
  }, 'Harga promo tidak valid'),
  email_subject: z.string().min(1).max(255),
  telegram_link: z.string().max(500).optional(),
  meta_pixel_id: z.string().max(50).optional(),
  meta_capi_token: z.string().max(500).optional(),
  meta_test_event_code: z.string().max(50).optional(),
  brevo_from_name: z.string().max(100).optional(),
  brevo_from_email: z.union([z.string().email().max(255), z.literal('')]).optional(),
  pakasir_sandbox: z.enum(['true', 'false']).optional(),
})

export async function PUT(request: NextRequest) {
  const supabase = await createServiceClient()

  // Verify admin session
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const parsed = settingsSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Data tidak valid', details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    )
  }

  const config = parsed.data

  const updates = [
    { key: 'product_price', value: config.product_price },
    { key: 'product_name', value: config.product_name },
    { key: 'promo_active', value: config.promo_active },
    { key: 'promo_price', value: config.promo_price },
    { key: 'email_subject', value: config.email_subject },
    { key: 'telegram_link', value: config.telegram_link },
    { key: 'meta_pixel_id', value: config.meta_pixel_id },
    { key: 'meta_capi_token', value: config.meta_capi_token },
    { key: 'meta_test_event_code', value: config.meta_test_event_code },
    { key: 'brevo_from_name', value: config.brevo_from_name },
    { key: 'brevo_from_email', value: config.brevo_from_email },
    { key: 'pakasir_sandbox', value: config.pakasir_sandbox },
  ]

  for (const { key, value } of updates) {
    if (value !== undefined) {
      await supabase
        .from('config')
        .upsert({ key, value: String(value) }, { onConflict: 'key' })
    }
  }

  return NextResponse.json({ ok: true })
}
