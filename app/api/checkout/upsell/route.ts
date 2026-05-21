import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'
import { createPakasirTransaction } from '@/lib/pakasir'
import { getRedis } from '@/lib/redis'
import crypto from 'crypto'
import { z } from 'zod'

const ALLOWED_METHODS = [
  'qris', 'bni_va', 'bri_va', 'cimb_niaga_va',
  'permata_va', 'maybank_va', 'atm_bersama_va',
] as const

const UPSELL_AMOUNT = 29000

const schema = z.object({
  customerName: z.string().min(2).max(100).trim(),
  customerEmail: z.string().email().max(255).trim().toLowerCase(),
  paymentMethod: z.enum(ALLOWED_METHODS).default('qris'),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Data tidak valid', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const { customerName, customerEmail, paymentMethod } = parsed.data

    // Rate limiting per IP: max 5 upsell checkout per menit
    const clientIp = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
    try {
      const redis = getRedis()
      const key = `upsell:${clientIp}`
      const count = await redis.incr(key)
      if (count === 1) await redis.expire(key, 60)
      if (count > 5) {
        return NextResponse.json({ error: 'Terlalu banyak permintaan, coba lagi nanti' }, { status: 429 })
      }
    } catch (redisErr) {
      console.warn('Redis rate-limit unavailable, skipping:', redisErr)
    }

    const supabase = await createServiceClient()

    // Cek sandbox flag
    const { data: configRows } = await supabase
      .from('config')
      .select('key, value')
      .eq('key', 'pakasir_sandbox')

    const pakasirSandbox = configRows?.find((r) => r.key === 'pakasir_sandbox')?.value === 'true'

    // Prefix KSA-HJK- untuk identifikasi di admin dashboard
    const externalId = `KSA-HJK-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`

    const pakasirResult = await createPakasirTransaction({
      orderId: externalId,
      amount: UPSELL_AMOUNT,
      method: paymentMethod,
      sandbox: pakasirSandbox,
    })

    const { payment } = pakasirResult

    // Simpan order ke database
    await supabase.from('orders').insert({
      invoice_id: externalId,
      customer_name: customerName,
      customer_email: customerEmail,
      amount: UPSELL_AMOUNT,
      status: 'pending',
      payment_method: paymentMethod,
    })

    // Persist payment details untuk halaman /payment/[invoiceId]
    try {
      const redis = getRedis()
      await redis.set(
        `payment:${externalId}`,
        JSON.stringify({
          paymentNumber: payment.payment_number,
          totalPayment: payment.total_payment,
          fee: payment.fee,
          expiredAt: payment.expired_at,
          paymentMethod: payment.payment_method,
        }),
        { ex: 86400 }
      )
    } catch (redisErr) {
      console.warn('Failed to persist payment data to Redis:', redisErr)
    }

    return NextResponse.json({
      invoice_id: externalId,
      payment_method: payment.payment_method,
    })
  } catch (error) {
    console.error('Upsell checkout error:', error)
    return NextResponse.json({ error: 'Gagal membuat invoice' }, { status: 500 })
  }
}
