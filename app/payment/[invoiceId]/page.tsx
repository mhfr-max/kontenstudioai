import type { Metadata } from 'next'
import PaymentPageClient from './PaymentPageClient'

export const metadata: Metadata = {
  title: 'Pembayaran — KontenStudioAI',
  robots: { index: false, follow: false },
}

export default async function PaymentPage({
  params,
}: {
  params: Promise<{ invoiceId: string }>
}) {
  const { invoiceId } = await params

  return <PaymentPageClient invoiceId={invoiceId} />
}
