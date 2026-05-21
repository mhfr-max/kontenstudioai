import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'
import { z } from 'zod'

const statusSchema = z.object({
  invoice_id: z.string().min(1).max(100),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const parsed = statusSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const { invoice_id } = parsed.data
    const supabase = await createServiceClient()

    const { data: order, error } = await supabase
      .from('orders')
      .select('status, access_token')
      .eq('invoice_id', invoice_id)
      .single()

    if (error || !order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    return NextResponse.json({
      status: order.status,
      ...(order.status === 'paid' && order.access_token ? { access_token: order.access_token } : {}),
    })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
