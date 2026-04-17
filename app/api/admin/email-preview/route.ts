import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'
import { buildEmailTemplate } from '@/lib/brevo'

export async function GET() {
  const supabase = await createServiceClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const html = buildEmailTemplate({
    name: 'Budi Santoso',
    accessLink: 'https://kontenstudioai.site/access/preview-token-example',
  })

  return new NextResponse(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  })
}
