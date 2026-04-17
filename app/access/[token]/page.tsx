import { notFound } from 'next/navigation'
import { createServiceClient } from '@/lib/supabase/server'
import AccessPageClient from './AccessPageClient'
import type { IAccessItem } from '@/types'

export const dynamic = 'force-dynamic'

export async function generateMetadata() {
  return {
    title: 'Akses Produk — KontenStudioAI',
    robots: { index: false, follow: false },
  }
}

export default async function AccessPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params

  if (!token || token.length < 10) {
    notFound()
  }

  const supabase = await createServiceClient()

  // Verify token belongs to a paid order
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .select('id, customer_name, customer_email, status, paid_at')
    .eq('access_token', token)
    .eq('status', 'paid')
    .single()

  if (orderError || !order) {
    notFound()
  }

  // Fetch visible access items
  const { data: items } = await supabase
    .from('access_items')
    .select('*')
    .eq('visible', true)
    .order('sort_order', { ascending: true })

  return (
    <AccessPageClient
      customerName={order.customer_name}
      customerEmail={order.customer_email}
      items={(items ?? []) as IAccessItem[]}
    />
  )
}
