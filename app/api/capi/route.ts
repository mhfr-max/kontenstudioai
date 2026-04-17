/**
 * /api/capi — Public server-side CAPI relay for browser-fired events.
 *
 * The browser fires fbq('track', eventName, data, { eventID }) and simultaneously
 * POSTs here so Meta can deduplicate browser Pixel vs CAPI.
 *
 * Security:
 *  - Only a strict allowlist of standard event names is accepted.
 *  - All inputs are validated with zod.
 *  - Rate-limited per IP via Redis (30 req/min).
 *  - No PII is logged.
 */
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { sendMetaCAPIEvent } from '@/lib/meta-capi'
import { getRedis } from '@/lib/redis'

const ALLOWED_EVENTS = [
  'PageView',
  'ViewContent',
  'AddToCart',
  'InitiateCheckout',
  'Lead',
] as const

const capiSchema = z.object({
  eventName: z.enum(ALLOWED_EVENTS),
  eventId: z.string().min(1).max(128),
  eventSourceUrl: z.string().url().max(2048).optional(),
  email: z.string().email().max(255).optional(),
  phone: z.string().max(20).optional(),
  fbc: z.string().max(200).optional(),
  fbp: z.string().max(200).optional(),
  value: z.number().nonnegative().optional(),
  currency: z.string().length(3).optional(),
  contentName: z.string().max(200).optional(),
})

export async function POST(request: NextRequest) {
  const clientIp =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'

  // Rate limit: 30 CAPI relay calls per IP per minute
  try {
    const redis = getRedis()
    const key = `capi_relay:${clientIp}`
    const count = await redis.incr(key)
    if (count === 1) await redis.expire(key, 60)
    if (count > 30) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
    }
  } catch {
    // Redis unavailable — allow through (degrade gracefully, don't block tracking)
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const parsed = capiSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
  }

  const {
    eventName,
    eventId,
    eventSourceUrl,
    email,
    phone,
    fbc,
    fbp,
    value,
    currency,
    contentName,
  } = parsed.data

  try {
    await sendMetaCAPIEvent({
      eventName,
      eventId,
      eventSourceUrl,
      email,
      phone,
      fbc,
      fbp,
      clientIp,
      clientUserAgent: request.headers.get('user-agent') ?? '',
      value,
      currency,
      contentName,
    })
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[CAPI relay]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

