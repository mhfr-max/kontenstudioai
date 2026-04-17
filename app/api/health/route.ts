import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { Redis } from '@upstash/redis'

export const dynamic = 'force-dynamic'

type CheckResult = {
  status: 'ok' | 'error' | 'skip'
  message: string
}

export async function GET() {
  const results: Record<string, CheckResult> = {}

  // ── 1. Check env vars ──────────────────────────────────────────────────
  const envVars: Record<string, string | undefined> = {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    UPSTASH_REDIS_REST_URL: process.env.UPSTASH_REDIS_REST_URL,
    UPSTASH_REDIS_REST_TOKEN: process.env.UPSTASH_REDIS_REST_TOKEN,
    BREVO_API_KEY: process.env.BREVO_API_KEY,
    BREVO_FROM_NAME: process.env.BREVO_FROM_NAME,
    BREVO_FROM_EMAIL: process.env.BREVO_FROM_EMAIL,
    PAKASIR_MERCHANT_ID: process.env.PAKASIR_MERCHANT_ID,
    PAKASIR_API_KEY: process.env.PAKASIR_API_KEY,
    PAKASIR_SECRET_KEY: process.env.PAKASIR_SECRET_KEY,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  }

  const missing = Object.entries(envVars)
    .filter(([, v]) => !v)
    .map(([k]) => k)

  results['env_vars'] = missing.length === 0
    ? { status: 'ok', message: 'Semua env vars terisi' }
    : { status: 'error', message: `Missing: ${missing.join(', ')}` }

  // ── 2. Supabase connection ─────────────────────────────────────────────
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY
    if (!url || !key) throw new Error('Supabase env vars missing')

    const supabase = createClient(url, key)

    // Test basic connection with a simple query
    const { error: authError } = await supabase.auth.getUser()
    // getUser without session returns an error, but if we get a response at all, connection works
    if (authError && authError.message?.includes('fetch')) {
      throw new Error(authError.message)
    }

    results['supabase_connection'] = { status: 'ok', message: 'Koneksi Supabase berhasil' }
  } catch (e) {
    results['supabase_connection'] = {
      status: 'error',
      message: `Supabase gagal: ${e instanceof Error ? e.message : String(e)}`,
    }
  }

  // ── 3. Check tables exist ──────────────────────────────────────────────
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY
    if (!url || !key) throw new Error('Supabase env vars missing')

    const supabase = createClient(url, key)

    // Check orders table
    const { error: ordersErr } = await supabase.from('orders').select('id').limit(1)
    const ordersOk = !ordersErr

    // Check config table
    const { error: configErr } = await supabase.from('config').select('key').limit(1)
    const configOk = !configErr

    if (ordersOk && configOk) {
      results['database_tables'] = { status: 'ok', message: 'Tabel orders & config ada' }
    } else {
      const missing = []
      if (!ordersOk) missing.push(`orders (${ordersErr?.message})`)
      if (!configOk) missing.push(`config (${configErr?.message})`)
      results['database_tables'] = {
        status: 'error',
        message: `Tabel belum ada: ${missing.join(', ')}. Jalankan migration SQL di Supabase Dashboard.`,
      }
    }
  } catch (e) {
    results['database_tables'] = {
      status: 'error',
      message: `Check tabel gagal: ${e instanceof Error ? e.message : String(e)}`,
    }
  }

  // ── 4. Check admin user exists ─────────────────────────────────────────
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY
    if (!url || !key) throw new Error('Supabase env vars missing')

    const supabase = createClient(url, key)
    const { data } = await supabase.auth.admin.listUsers()
    const userCount = data?.users?.length ?? 0

    results['admin_user'] = userCount > 0
      ? { status: 'ok', message: `${userCount} user ditemukan di Supabase Auth` }
      : { status: 'error', message: 'Belum ada admin user. Jalankan script setup-admin.' }
  } catch (e) {
    results['admin_user'] = {
      status: 'error',
      message: `Check admin gagal: ${e instanceof Error ? e.message : String(e)}`,
    }
  }

  // ── 5. Redis (Upstash) ─────────────────────────────────────────────────
  try {
    const url = process.env.UPSTASH_REDIS_REST_URL
    const token = process.env.UPSTASH_REDIS_REST_TOKEN
    if (!url || !token) throw new Error('Redis env vars missing')

    const redis = new Redis({ url, token })
    const pong = await redis.ping()

    results['redis'] = pong === 'PONG'
      ? { status: 'ok', message: 'Redis PONG — koneksi berhasil' }
      : { status: 'error', message: `Redis response: ${pong}` }
  } catch (e) {
    results['redis'] = {
      status: 'error',
      message: `Redis gagal: ${e instanceof Error ? e.message : String(e)}`,
    }
  }

  // ── 6. Brevo ───────────────────────────────────────────────────────────
  try {
    const apiKey = process.env.BREVO_API_KEY
    if (!apiKey) throw new Error('BREVO_API_KEY missing')

    const res = await fetch('https://api.brevo.com/v3/account', {
      headers: { 'api-key': apiKey },
    })

    if (res.ok) {
      const data = await res.json()
      results['brevo'] = {
        status: 'ok',
        message: `Brevo OK — akun: ${data.email ?? 'connected'}`,
      }
    } else {
      results['brevo'] = {
        status: 'error',
        message: `Brevo HTTP ${res.status}: ${await res.text()}`,
      }
    }
  } catch (e) {
    results['brevo'] = {
      status: 'error',
      message: `Brevo gagal: ${e instanceof Error ? e.message : String(e)}`,
    }
  }

  // ── 7. Pakasir (basic check — env only) ────────────────────────────────
  const pakasirId = process.env.PAKASIR_MERCHANT_ID
  const pakasirKey = process.env.PAKASIR_API_KEY
  const pakasirSecret = process.env.PAKASIR_SECRET_KEY
  if (pakasirId && pakasirKey && pakasirSecret) {
    results['pakasir'] = { status: 'ok', message: `Merchant ID: ${pakasirId} — env vars terisi` }
  } else {
    const m = []
    if (!pakasirId) m.push('PAKASIR_MERCHANT_ID')
    if (!pakasirKey) m.push('PAKASIR_API_KEY')
    if (!pakasirSecret) m.push('PAKASIR_SECRET_KEY')
    results['pakasir'] = { status: 'error', message: `Missing: ${m.join(', ')}` }
  }

  // ── Summary ────────────────────────────────────────────────────────────
  const allOk = Object.values(results).every((r) => r.status === 'ok')

  return NextResponse.json(
    { healthy: allOk, checks: results },
    { status: allOk ? 200 : 503 }
  )
}
