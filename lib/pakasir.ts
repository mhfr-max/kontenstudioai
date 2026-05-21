import crypto from 'crypto'

// Membangun URL pembayaran Pakasir (Integrasi Via URL)
// Docs: https://pakasir.com/p/docs — Bagian B
export function buildPakasirPaymentUrl({
  orderId,
  amount,
  redirectUrl,
}: {
  orderId: string
  amount: number
  redirectUrl?: string
}): string {
  const slug = process.env.PAKASIR_MERCHANT_ID!
  let url = `https://app.pakasir.com/pay/${encodeURIComponent(slug)}/${amount}?order_id=${encodeURIComponent(orderId)}`
  if (redirectUrl) {
    url += `&redirect=${encodeURIComponent(redirectUrl)}`
  }
  return url
}

// Verifikasi secret webhook via URL query param (PAKASIR_SECRET_KEY)
// Pakasir tidak mengirim signature — secret ini ditambahkan ke Webhook URL di dashboard Pakasir
// Contoh webhook URL: https://yoursite.com/api/webhook/pakasir?secret=YOUR_SECRET
export function verifyWebhookSecret(provided: string): boolean {
  const expected = process.env.PAKASIR_SECRET_KEY ?? ''
  if (!expected) return false
  // Hash keduanya agar panjang sama sebelum timingSafeEqual
  const a = crypto.createHmac('sha256', 'pakasir').update(provided).digest()
  const b = crypto.createHmac('sha256', 'pakasir').update(expected).digest()
  try {
    return crypto.timingSafeEqual(a, b)
  } catch {
    return false
  }
}

// Membuat transaksi via Pakasir API (opsional, untuk mendapatkan QR string / VA number)
// Docs: https://pakasir.com/p/docs — Bagian C
// Sandbox: gunakan PAKASIR_SANDBOX_MERCHANT_ID + PAKASIR_SANDBOX_API_KEY di .env
export async function createPakasirTransaction({
  orderId,
  amount,
  method = 'qris',
  sandbox = false,
}: {
  orderId: string
  amount: number
  method?: string
  sandbox?: boolean
}) {
  const baseUrl = sandbox
    ? 'https://sandbox.pakasir.com'
    : 'https://app.pakasir.com'
  const merchantId = sandbox
    ? (process.env.PAKASIR_SANDBOX_MERCHANT_ID ?? process.env.PAKASIR_MERCHANT_ID!)
    : process.env.PAKASIR_MERCHANT_ID!
  const apiKey = sandbox
    ? (process.env.PAKASIR_SANDBOX_API_KEY ?? process.env.PAKASIR_API_KEY!)
    : process.env.PAKASIR_API_KEY!

  const response = await fetch(
    `${baseUrl}/api/transactioncreate/${encodeURIComponent(method)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        project: merchantId,
        order_id: orderId,
        amount,
        api_key: apiKey,
      }),
    }
  )

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Pakasir error: ${response.status} — ${error}`)
  }

  return response.json() as Promise<{
    payment: {
      project: string
      order_id: string
      amount: number
      fee: number
      total_payment: number
      payment_method: string
      payment_number: string
      expired_at: string
    }
  }>
}
