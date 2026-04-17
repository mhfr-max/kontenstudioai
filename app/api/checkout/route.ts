import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'
import { createPakasirTransaction } from '@/lib/pakasir'
import { getRedis } from '@/lib/redis'
import crypto from 'crypto'
import { z } from 'zod'

const ALLOWED_METHODS = [
  'qris', 'bni_va', 'bri_va', 'cimb_niaga_va',
  'permata_va', 'maybank_va', 'sampoerna_va', 'bnc_va',
  'atm_bersama_va', 'artha_graha_va',
] as const

const checkoutSchema = z.object({
  customerName: z.string().min(2).max(100).trim(),
  customerEmail: z.string().email().max(255).trim().toLowerCase(),
  customerPhone: z.string().max(20).optional(),
  paymentMethod: z.enum(ALLOWED_METHODS).default('qris'),
  // Meta browser context — persisted to Redis so Purchase CAPI can include fbc/fbp
  fbc: z.string().max(200).optional(),
  fbp: z.string().max(200).optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const parsed = checkoutSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Data tidak valid', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const { customerName, customerEmail, customerPhone, paymentMethod, fbc, fbp } = parsed.data

    // Rate limiting per IP: max 10 checkout per menit
    const clientIp = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
    try {
      const rateLimitKey = `checkout:${clientIp}`
      const redis = getRedis()
      const count = await redis.incr(rateLimitKey)
      if (count === 1) await redis.expire(rateLimitKey, 60)
      if (count > 10) {
        return NextResponse.json({ error: 'Terlalu banyak permintaan, coba lagi nanti' }, { status: 429 })
      }
    } catch (redisErr) {
      console.warn('Redis rate-limit unavailable, skipping:', redisErr)
    }

    const supabase = await createServiceClient()

    // Ambil semua config sekaligus (1 query, bukan 4)
    const { data: configRows } = await supabase
      .from('config')
      .select('key, value')
      .in('key', ['product_price', 'promo_active', 'promo_price', 'product_name'])

    const config: Record<string, string> = {}
    for (const row of configRows ?? []) {
      config[row.key] = row.value
    }

    const promoActive = config.promo_active === 'true'
    const finalPrice = promoActive
      ? Number(config.promo_price ?? '149000')
      : Number(config.product_price ?? '149000')

    // Buat external ID unik
    const externalId = `KSA-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`

    // Buat transaksi via Pakasir API (Integrasi Via API — docs bagian C)
    const pakasirResult = await createPakasirTransaction({
      orderId: externalId,
      amount: finalPrice,
      method: paymentMethod,
    })

    const { payment } = pakasirResult

    // Simpan order ke database
    await supabase.from('orders').insert({
      invoice_id: externalId,
      customer_name: customerName,
      customer_email: customerEmail,
      customer_phone: customerPhone,
      amount: finalPrice,
      status: 'pending',
      payment_method: paymentMethod,
    })

    // Persist Meta browser context so the Purchase CAPI event (triggered by webhook)
    // can include fbc/fbp even though the webhook fires from Pakasir's server.
    if (fbc || fbp) {
      try {
        const redis = getRedis()
        await redis.set(
          `meta_ctx:${externalId}`,
          JSON.stringify({
            fbc: fbc ?? null,
            fbp: fbp ?? null,
            userAgent: request.headers.get('user-agent') ?? '',
          }),
          { ex: 86400 } // 24h TTL
        )
      } catch (redisErr) {
        console.warn('Failed to persist Meta context to Redis:', redisErr)
      }
    }

    return NextResponse.json({
      invoice_id: externalId,
      qr_string: payment.payment_number,
      total_payment: payment.total_payment,
      fee: payment.fee,
      expired_at: payment.expired_at,
      payment_method: payment.payment_method,
    })
  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json({ error: 'Gagal membuat invoice' }, { status: 500 })
  }
}
