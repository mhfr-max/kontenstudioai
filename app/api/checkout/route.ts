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

const UPSELL_HJK_PRICE = 29000

const checkoutSchema = z.object({
  customerName: z.string().min(2).max(100).trim(),
  customerEmail: z.string().email().max(255).trim().toLowerCase(),
  customerPhone: z.string().max(20).optional(),
  paymentMethod: z.enum(ALLOWED_METHODS).default('qris'),
  addUpsell: z.boolean().optional().default(false),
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

    const { customerName, customerEmail, customerPhone, paymentMethod, addUpsell, fbc, fbp } = parsed.data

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
      .in('key', ['product_price', 'promo_active', 'promo_price', 'product_name', 'pakasir_sandbox'])

    const config: Record<string, string> = {}
    for (const row of configRows ?? []) {
      config[row.key] = row.value
    }

    const promoActive = config.promo_active === 'true'
    const basePrice = promoActive
      ? Number(config.promo_price ?? '149000')
      : Number(config.product_price ?? '149000')
    const finalPrice = addUpsell ? basePrice + UPSELL_HJK_PRICE : basePrice
    const pakasirSandbox = config.pakasir_sandbox === 'true'

    // Buat external ID unik
    const externalId = `KSA-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`

    // Buat transaksi via Pakasir API (Integrasi Via API — docs bagian C)
    const pakasirResult = await createPakasirTransaction({
      orderId: externalId,
      amount: finalPrice,
      method: paymentMethod,
      sandbox: pakasirSandbox,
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
    // Also persist payment details for the dedicated payment page.
    try {
      const redis = getRedis()
      const promises: Promise<unknown>[] = []

      // Payment data for /payment/[invoiceId] page
      promises.push(
        redis.set(
          `payment:${externalId}`,
          JSON.stringify({
            paymentNumber: payment.payment_number,
            totalPayment: payment.total_payment,
            fee: payment.fee,
            expiredAt: payment.expired_at,
            paymentMethod: payment.payment_method,
            upsellHjk: addUpsell === true,
            basePrice,
          }),
          { ex: 86400 } // 24h TTL
        )
      )

      if (fbc || fbp) {
        promises.push(
          redis.set(
            `meta_ctx:${externalId}`,
            JSON.stringify({
              fbc: fbc ?? null,
              fbp: fbp ?? null,
              userAgent: request.headers.get('user-agent') ?? '',
            }),
            { ex: 86400 }
          )
        )
      }

      await Promise.all(promises)
    } catch (redisErr) {
      console.warn('Failed to persist data to Redis:', redisErr)
    }

    return NextResponse.json({
      invoice_id: externalId,
      payment_method: payment.payment_method,
    })
  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json({ error: 'Gagal membuat invoice' }, { status: 500 })
  }
}
