import { NextRequest, NextResponse } from 'next/server'
import { getRedis } from '@/lib/redis'

// Lightweight page view counter stored in Redis
// Key format: pv:YYYY-MM-DD → integer count
export async function POST(request: NextRequest) {
  try {
    const today = new Date().toISOString().split('T')[0]
    const redis = getRedis()
    const key = `pv:${today}`
    const count = await redis.incr(key)
    // Keep 180 days of data
    if (count === 1) await redis.expire(key, 60 * 60 * 24 * 180)
    return NextResponse.json({ ok: true })
  } catch {
    // Non-fatal — never block the page
    return NextResponse.json({ ok: false })
  }
}
