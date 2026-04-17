import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'
import { testMetaCAPIConnection } from '@/lib/meta-capi'
import { getAllConfig } from '@/lib/config'
import { z } from 'zod'

const testSchema = z.object({
  pixelId: z.string().max(50).optional(),
  accessToken: z.string().max(500).optional(),
  testEventCode: z.string().max(50).optional(),
})

export async function POST(request: NextRequest) {
  const supabase = await createServiceClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json().catch(() => ({}))
  const parsed = testSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
  }

  // Fall back to saved/env config if values not provided in request
  let { pixelId, accessToken, testEventCode } = parsed.data
  if (!pixelId || !accessToken) {
    const cfg = await getAllConfig()
    pixelId = pixelId || cfg.meta_pixel_id || process.env.NEXT_PUBLIC_META_PIXEL_ID || ''
    accessToken =
      accessToken || cfg.meta_capi_token || process.env.META_CAPI_ACCESS_TOKEN || ''
    testEventCode =
      testEventCode ?? cfg.meta_test_event_code ?? process.env.META_TEST_EVENT_CODE ?? ''
  }

  const result = await testMetaCAPIConnection(pixelId, accessToken, testEventCode || undefined)
  return NextResponse.json(result)
}
