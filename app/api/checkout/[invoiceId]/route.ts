import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'
import { getRedis } from '@/lib/redis'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ invoiceId: string }> }
) {
  const { invoiceId } = await params

  if (!invoiceId || invoiceId.length > 100) {
    return NextResponse.json({ error: 'Invalid invoice' }, { status: 400 })
  }

  try {
    const supabase = await createServiceClient()

    // Get order from DB
    const { data: order, error } = await supabase
      .from('orders')
      .select('invoice_id, customer_name, customer_email, amount, status, payment_method, access_token')
      .eq('invoice_id', invoiceId)
      .single()

    if (error || !order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    // If already paid, return minimal info + access token
    if (order.status === 'paid') {
      return NextResponse.json({
        invoiceId: order.invoice_id,
        status: 'paid',
        accessToken: order.access_token ?? null,
      })
    }

    // Get payment details from Redis
    const redis = getRedis()
    const paymentData = await redis.get<{
      paymentNumber: string
      totalPayment: number
      fee: number
      expiredAt: string
      paymentMethod: string
      upsellHjk?: boolean
      basePrice?: number
    }>(`payment:${invoiceId}`)

    if (!paymentData) {
      return NextResponse.json({ error: 'Payment data expired or not found' }, { status: 404 })
    }

    return NextResponse.json({
      invoiceId: order.invoice_id,
      customerName: order.customer_name,
      customerEmail: order.customer_email,
      status: order.status,
      ...paymentData,
    })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
