import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'
import { createServiceClient } from '@/lib/supabase/server'
import { verifyWebhookSecret } from '@/lib/pakasir'
import { sendAccessEmail } from '@/lib/brevo'
import { sendMetaCAPIEvent } from '@/lib/meta-capi'
import { getRedis } from '@/lib/redis'

export async function POST(request: NextRequest) {
  // 1. Verifikasi secret via URL query param
  // Set Webhook URL di dashboard Pakasir: /api/webhook/pakasir?secret=YOUR_PAKASIR_SECRET_KEY
  const secret = request.nextUrl.searchParams.get('secret') ?? ''
  if (!verifyWebhookSecret(secret)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const payload = await request.json()
  // Pakasir webhook payload: { order_id, status, amount, project, payment_method, completed_at }
  const { order_id, status, payment_method: webhookPaymentMethod } = payload

  // 2. Hanya proses jika status completed
  if (status !== 'completed') {
    return NextResponse.json({ ok: true })
  }

  // 3. Idempotency check via Redis
  const redis = getRedis()
  const idempotencyKey = `webhook:pakasir:${order_id}`
  const alreadyProcessed = await redis.set(idempotencyKey, '1', {
    nx: true,
    ex: 86400,
  })
  if (!alreadyProcessed) {
    return NextResponse.json({ ok: true, duplicate: true })
  }

  const supabase = await createServiceClient()

  // 4. Generate unique access token
  const accessToken = crypto.randomUUID().replace(/-/g, '') + crypto.randomBytes(8).toString('hex')

  // 5. Update status order di database
  const { data: order, error } = await supabase
    .from('orders')
    .update({
      status: 'paid',
      paid_at: new Date().toISOString(),
      access_token: accessToken,
      ...(webhookPaymentMethod ? { payment_method: webhookPaymentMethod } : {}),
    })
    .eq('invoice_id', order_id)
    .select()
    .single()

  if (error || !order) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 })
  }

  // 6. Build access link from token
  const appUrl = (process.env.NEXT_PUBLIC_APP_URL || 'https://kontenstudioai.site').replace(/\/$/, '')
  const accessLink = `${appUrl}/access/${accessToken}`

  // 7. Kirim email akses via Brevo — gunakan email dari DB, bukan dari payload webhook
  try {
    await sendAccessEmail({
      to: order.customer_email,
      name: order.customer_name,
      accessLink,
    })
    await supabase
      .from('orders')
      .update({
        email_sent: true,
        email_sent_at: new Date().toISOString(),
        access_link: accessLink,
      })
      .eq('id', order.id)
  } catch (emailError) {
    console.error('Email sending failed:', emailError)
  }

  // 8. Kirim Purchase event ke Meta CAPI — gunakan email dari DB + stored browser context
  try {
    // Retrieve browser context saved during checkout (fbc/fbp cookies)
    let metaFbc: string | undefined
    let metaFbp: string | undefined
    let metaUserAgent = request.headers.get('user-agent') ?? ''
    try {
      const ctxRaw = await redis.get<string>(`meta_ctx:${order.invoice_id}`)
      if (ctxRaw) {
        const ctx = typeof ctxRaw === 'string' ? JSON.parse(ctxRaw) : ctxRaw
        metaFbc = ctx.fbc ?? undefined
        metaFbp = ctx.fbp ?? undefined
        if (ctx.userAgent) metaUserAgent = ctx.userAgent
        // Clean up — no longer needed
        await redis.del(`meta_ctx:${order.invoice_id}`)
      }
    } catch {
      // Non-fatal — proceed without browser context
    }

    await sendMetaCAPIEvent({
      eventName: 'Purchase',
      eventId: crypto.randomUUID(),
      eventSourceUrl: process.env.NEXT_PUBLIC_APP_URL,
      email: order.customer_email,
      externalId: order.id,
      fbc: metaFbc,
      fbp: metaFbp,
      clientIp: request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '',
      clientUserAgent: metaUserAgent,
      value: order.amount,
      currency: 'IDR',
      orderId: order.invoice_id,
    })
    await supabase
      .from('orders')
      .update({ meta_event_sent: true })
      .eq('id', order.id)
  } catch (capiError) {
    console.error('Meta CAPI failed:', capiError)
  }

  return NextResponse.json({ ok: true })
}
