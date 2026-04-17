import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'
import { sendAccessEmail } from '@/lib/brevo'
import { getRedis } from '@/lib/redis'
import { z } from 'zod'

const resendSchema = z.object({
  orderId: z.string().uuid(),
})

export async function POST(request: NextRequest) {
  const supabase = await createServiceClient()

  // Verify admin session
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const parsed = resendSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'orderId tidak valid' }, { status: 400 })
  }

  const { orderId } = parsed.data

  // Rate limiting: max 5 resend per menit per admin
  const redis = getRedis()
  const rateLimitKey = `resend:${user.id}`
  const count = await redis.incr(rateLimitKey)
  if (count === 1) await redis.expire(rateLimitKey, 60)
  if (count > 5) {
    return NextResponse.json({ error: 'Terlalu banyak permintaan, tunggu sebentar' }, { status: 429 })
  }

  // Ambil order
  const { data: order, error } = await supabase
    .from('orders')
    .select('*')
    .eq('id', orderId)
    .single()

  if (error || !order) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 })
  }

  if (order.status !== 'paid') {
    return NextResponse.json({ error: 'Order belum paid' }, { status: 400 })
  }

  // Use the order's stored access link (token-based URL)
  const accessLink = order.access_link ?? ''

  if (!accessLink) {
    return NextResponse.json({ error: 'Access link belum tersedia untuk order ini' }, { status: 400 })
  }

  // Kirim email
  await sendAccessEmail({
    to: order.customer_email,
    name: order.customer_name,
    accessLink,
  })

  // Update order
  await supabase
    .from('orders')
    .update({
      email_sent: true,
      email_sent_at: new Date().toISOString(),
      access_link: accessLink,
    })
    .eq('id', orderId)

  return NextResponse.json({ ok: true })
}
