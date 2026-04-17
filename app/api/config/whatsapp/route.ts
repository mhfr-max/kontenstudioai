import { NextResponse } from 'next/server'
import { getAllConfig } from '@/lib/config'

export async function GET() {
  const cfg = await getAllConfig()

  return NextResponse.json({
    telegram_link: cfg.telegram_link || '',
  }, {
    headers: {
      'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
    },
  })
}
