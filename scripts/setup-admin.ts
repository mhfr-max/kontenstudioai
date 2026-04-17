/**
 * Script untuk membuat admin user di Supabase Auth.
 * 
 * Jalankan: npx tsx scripts/setup-admin.ts
 * 
 * Pastikan file .env sudah ada dengan:
 *   NEXT_PUBLIC_SUPABASE_URL=...
 *   SUPABASE_SERVICE_ROLE_KEY=...
 */

import { createClient } from '@supabase/supabase-js'

const ADMIN_EMAIL = 'admin@kontenstudioai.site'
const ADMIN_PASSWORD = 'KontenStudio2025!' // Ganti setelah login pertama

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !key) {
    console.error('❌ NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY harus diset')
    console.error('   Contoh: NEXT_PUBLIC_SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... npx tsx scripts/setup-admin.ts')
    process.exit(1)
  }

  const supabase = createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  })

  console.log('→ Checking existing users...')
  const { data: listData } = await supabase.auth.admin.listUsers()
  const existing = listData?.users?.find(u => u.email === ADMIN_EMAIL)

  if (existing) {
    console.log(`⚠ User ${ADMIN_EMAIL} sudah ada (id: ${existing.id})`)
    console.log('  Jika ingin reset password, gunakan Supabase Dashboard → Authentication → Users')
    return
  }

  console.log(`→ Creating admin user: ${ADMIN_EMAIL}`)
  const { data, error } = await supabase.auth.admin.createUser({
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    email_confirm: true,
  })

  if (error) {
    console.error('❌ Gagal buat admin:', error.message)
    process.exit(1)
  }

  console.log('✅ Admin user berhasil dibuat!')
  console.log(`   Email    : ${ADMIN_EMAIL}`)
  console.log(`   Password : ${ADMIN_PASSWORD}`)
  console.log(`   User ID  : ${data.user.id}`)
  console.log('')
  console.log('⚠ PENTING: Ganti password setelah login pertama!')
}

main().catch((err) => {
  console.error('Fatal error:', err)
  process.exit(1)
})
