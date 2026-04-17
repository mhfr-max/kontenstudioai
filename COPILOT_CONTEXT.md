# KontenStudioAI — GitHub Copilot Context & Instructions

> **Domain:** kontenstudioai.site  
> **Stack:** Next.js 14+ · Tailwind CSS v4 · Supabase · Coolify (VPS) · Cloudflare CDN  
> **Tujuan:** Landing page + sistem penjualan one-time payment untuk tools AI foto produk komersial

---

## 1. GAMBARAN PRODUK

**KontenStudioAI** adalah platform web yang menjual akses ke tools AI berbasis Google AI Studio untuk:

1. **AI Product Photo Generator** — mengubah foto produk biasa menjadi foto komersial profesional berkualitas studio
2. **Script Generator** — generate skrip konten produk untuk video/reels
3. **Caption Generator** — generate caption siap pakai untuk postingan produk
4. *(Roadmap)* **UGC Image Generator** — generate gambar gaya user-generated content

**Target audiens:** Creator konten, affiliator produk, UMKM yang jual online di Indonesia

**Model bisnis:** One-time payment (bayar sekali, akses selamanya). Tidak ada langganan, tidak ada akun customer — setelah bayar, customer menerima link akses tools via email otomatis.

**Customer TIDAK perlu login.** Hanya admin yang bisa login untuk manajemen order.

---

## 2. TECH STACK LENGKAP

```
Frontend & Backend
├── Framework     : Next.js 14+ (App Router, TypeScript)
├── Styling       : Tailwind CSS v4
├── Animasi       : Framer Motion (minimal, scroll-triggered saja)
├── Font          : next/font/google → Inter atau Geist
└── Image         : next/image (WebP otomatis, lazy load)

Hosting & Infrastruktur
├── Server        : VPS (Linux, spesifikasi bebas)
├── Deploy tool   : Coolify (self-hosted PaaS, deploy dari GitHub)
├── Container     : Docker (Next.js dikontainerisasi)
├── Reverse proxy : Nginx (dihandle Coolify otomatis)
└── CDN + SSL     : Cloudflare (free tier) — taruh di depan VPS

Database & Auth
├── Database      : Supabase (PostgreSQL cloud)
├── Admin auth    : Supabase Auth (email + password, satu akun admin saja)
└── Cache/Rate    : Upstash Redis (serverless, untuk idempotency webhook & rate limit)

Integrasi Bisnis
├── Payment       : Pakasir (payment gateway Indonesia)
├── Email         : Brevo (transactional email API)
├── Ads tracking  : Meta Pixel (client-side) + Meta CAPI (server-side via API route)
└── AI Tools      : Google AI Studio (eksternal, hanya diarahkan via link setelah bayar)
```

---

## 3. STRUKTUR FOLDER PROJECT

```
kontenstudioai/
├── app/
│   ├── layout.tsx                  # Root layout, load font, Meta Pixel script
│   ├── page.tsx                    # Landing page utama (SSG)
│   ├── admin/
│   │   ├── layout.tsx              # Admin layout, cek session Supabase
│   │   ├── page.tsx                # Dashboard admin (statistik)
│   │   ├── orders/
│   │   │   └── page.tsx            # Daftar semua order
│   │   ├── settings/
│   │   │   └── page.tsx            # Konfigurasi: harga, email template, toggle promo
│   │   └── login/
│   │       └── page.tsx            # Halaman login admin
│   └── api/
│       ├── webhook/
│       │   └── pakasir/
│       │       └── route.ts        # Terima webhook Pakasir, update order, kirim email
│       └── capi/
│           └── route.ts            # Proxy Meta CAPI (server-side tracking)
│
├── components/
│   ├── landing/
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx         # Headline + before/after slider + CTA
│   │   ├── SocialProofBar.tsx
│   │   ├── FeaturesSection.tsx     # 3 fitur + roadmap UGC
│   │   ├── DemoSection.tsx         # GIF/video demo hasil AI
│   │   ├── AudienceSection.tsx     # Untuk siapa (3 persona)
│   │   ├── PricingSection.tsx      # One-time payment card
│   │   ├── TestimonialsSection.tsx
│   │   ├── FaqSection.tsx
│   │   └── FinalCta.tsx
│   ├── admin/
│   │   ├── OrderTable.tsx
│   │   ├── StatCard.tsx
│   │   └── SettingsForm.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── BeforeAfterSlider.tsx   # Komponen slider before/after foto produk
│       └── Badge.tsx
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts               # Supabase client untuk browser
│   │   └── server.ts               # Supabase client untuk server (cookies)
│   ├── pakasir.ts                  # Helper: buat invoice, verifikasi signature webhook
│   ├── brevo.ts                    # Helper: kirim email transactional via Brevo API
│   ├── meta-capi.ts                # Helper: kirim event ke Meta Conversions API
│   ├── redis.ts                    # Upstash Redis client
│   └── utils.ts                    # Helper umum (format rupiah, hash email, dll)
│
├── types/
│   └── index.ts                    # TypeScript types: Order, Product, Config, dll
│
├── middleware.ts                   # Proteksi route /admin/** — cek session Supabase
│
├── .env.local                      # Environment variables (jangan di-commit!)
├── .env.example                    # Template env vars (wajib di-commit)
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── Dockerfile                      # Untuk deploy via Coolify
```

---

## 4. DATABASE SCHEMA (Supabase PostgreSQL)

```sql
-- Tabel orders: setiap pembelian yang masuk
CREATE TABLE orders (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id      TEXT UNIQUE NOT NULL,     -- ID dari Pakasir
  customer_name   TEXT NOT NULL,
  customer_email  TEXT NOT NULL,
  customer_phone  TEXT,
  amount          INTEGER NOT NULL,          -- dalam rupiah
  status          TEXT DEFAULT 'pending',    -- pending | paid | expired | failed
  access_link     TEXT,                      -- link tools AI yang dikirim ke customer
  email_sent      BOOLEAN DEFAULT false,
  email_sent_at   TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT now(),
  paid_at         TIMESTAMPTZ,
  meta_event_sent BOOLEAN DEFAULT false      -- apakah sudah kirim ke Meta CAPI
);

-- Tabel config: konfigurasi yang bisa diubah admin
CREATE TABLE config (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

-- Isi awal config
INSERT INTO config (key, value) VALUES
  ('product_price', '197000'),
  ('product_name', 'KontenStudioAI — Akses Selamanya'),
  ('access_link', 'https://aistudio.google.com/apps/20f8362b-8ac0-4125-920c-357cd786538d'),
  ('promo_active', 'false'),
  ('promo_price', '97000'),
  ('email_subject', 'Selamat! Akses KontenStudioAI kamu sudah siap 🎉');

-- Index untuk performa query admin
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX idx_orders_email ON orders(customer_email);
```

---

## 5. ENVIRONMENT VARIABLES

```bash
# .env.example — copy ke .env.local dan isi nilainya

# App
NEXT_PUBLIC_APP_URL=https://kontenstudioai.site
NEXT_PUBLIC_APP_NAME=KontenStudioAI

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx
SUPABASE_SERVICE_ROLE_KEY=eyJxxx          # Jangan expose ke client!

# Pakasir Payment Gateway
PAKASIR_MERCHANT_ID=xxx
PAKASIR_API_KEY=xxx
PAKASIR_SECRET_KEY=xxx                    # Untuk verifikasi signature webhook
PAKASIR_WEBHOOK_SECRET=xxx

# Brevo Email
BREVO_API_KEY=xkeysib-xxx
BREVO_FROM_EMAIL=noreply@kontenstudioai.site
BREVO_FROM_NAME=KontenStudioAI

# Meta Pixel + CAPI
NEXT_PUBLIC_META_PIXEL_ID=xxxxxxxxxx
META_CAPI_ACCESS_TOKEN=EAAxxxxx
META_TEST_EVENT_CODE=TEST12345            # Hapus di production

# Upstash Redis
UPSTASH_REDIS_REST_URL=https://xxx.upstash.io
UPSTASH_REDIS_REST_TOKEN=xxx

# Admin (untuk proteksi tambahan jika perlu)
ADMIN_EMAIL=admin@kontenstudioai.site
```

---

## 6. ALUR BISNIS DETAIL

### 6a. Alur Pembelian Customer

```
1. Customer klik tombol beli di landing page
   → Pixel event: InitiateCheckout dikirim ke Meta

2. Landing page buat invoice via Pakasir API (POST /invoices)
   → Sertakan: amount, customer_name, customer_email, callback_url, return_url
   → Simpan order ke Supabase dengan status 'pending'
   → Redirect customer ke halaman pembayaran Pakasir

3. Customer bayar di halaman Pakasir

4. Pakasir kirim webhook POST ke /api/webhook/pakasir
   → Verifikasi HMAC signature dengan PAKASIR_SECRET_KEY
   → Cek idempotency: pakai Redis SET NX dengan key invoice_id (expire 24 jam)
   → Update status order di Supabase: 'pending' → 'paid'
   → Kirim email via Brevo (konfirmasi + link akses tools)
   → Update email_sent = true, email_sent_at = now()
   → Kirim Purchase event ke Meta CAPI
   → Return HTTP 200

5. Customer menerima email berisi:
   - Ucapan terima kasih + nama customer
   - Link akses ke tools AI (dari config.access_link)
   - Instruksi cara pakai
   - Kontak support (WhatsApp/email)
```

### 6b. Verifikasi Webhook Pakasir

```typescript
// lib/pakasir.ts
import crypto from 'crypto'

export function verifyPakasirSignature(
  payload: string,
  signature: string,
  secret: string
): boolean {
  const expected = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex')
  return crypto.timingSafeEqual(
    Buffer.from(expected),
    Buffer.from(signature)
  )
}
```

### 6c. Kirim Email via Brevo

```typescript
// lib/brevo.ts — template email konfirmasi + akses
export async function sendAccessEmail({
  to,
  name,
  accessLink,
}: {
  to: string
  name: string
  accessLink: string
}) {
  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': process.env.BREVO_API_KEY!,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sender: {
        name: process.env.BREVO_FROM_NAME,
        email: process.env.BREVO_FROM_EMAIL,
      },
      to: [{ email: to, name }],
      subject: 'Selamat! Akses KontenStudioAI kamu sudah siap 🎉',
      htmlContent: buildEmailTemplate({ name, accessLink }),
    }),
  })

  if (!response.ok) {
    throw new Error(`Brevo error: ${response.status}`)
  }
}
```

### 6d. Meta Pixel + CAPI (Dual Tracking)

**Client-side (Pixel) — di layout.tsx:**
```tsx
// Load Meta Pixel via next/script strategy="afterInteractive"
// Track events: PageView, ViewContent, InitiateCheckout, Purchase
// Gunakan fbq('track', 'Purchase', { value: amount, currency: 'IDR' })
```

**Server-side (CAPI) — di /api/capi/route.ts:**
```typescript
// Setelah webhook Pakasir confirmed paid:
// POST ke https://graph.facebook.com/v19.0/{pixel_id}/events
// Sertakan: event_name, event_time, event_id (untuk dedup), user_data
// user_data: em (sha256 email), ph (sha256 phone), client_ip_address, client_user_agent
// event_id harus SAMA dengan event_id yang dikirim Pixel di client untuk deduplication
```

**Deduplication strategy:**
- Generate `event_id` unik saat customer klik beli (simpan di sessionStorage)
- Kirim `event_id` yang sama di Pixel client dan di CAPI server
- Meta akan otomatis deduplicate berdasarkan `event_id`

---

## 7. LANDING PAGE — SPEC TIAP SECTION

### 7a. Navbar
- Sticky, background white/blur saat scroll
- Logo kiri (teks "KontenStudioAI" atau SVG logo)
- Satu tombol CTA kanan: "Beli Sekarang" → scroll ke section pricing
- Tidak ada menu navigasi lainnya

### 7b. Hero Section (above the fold — PRIORITAS UTAMA)
- Headline: **"Foto Produk Profesional Pakai AI — Sekali Upload, Langsung Keren"**
- Subheadline: benefit-driven, max 2 kalimat
- Komponen `BeforeAfterSlider` — foto produk sebelum vs sesudah AI
- CTA button besar: "Dapatkan Akses Sekarang →"
- Semua konten hero harus terlihat di layar pertama di mobile (max-height 100dvh)

### 7c. Fitur Section
```
3 fitur utama (grid 3 kolom):
1. AI Product Photo   — icon kamera/AI, deskripsi 1 kalimat
2. Script Generator   — icon dokumen, deskripsi 1 kalimat  
3. Caption Generator  — icon teks, deskripsi 1 kalimat

+ Badge "Coming Soon": UGC Image Generator
```

### 7d. Pricing Section (KRITIS untuk konversi)
```
Satu paket, satu harga:
- Nama: "Akses Selamanya"
- Harga: Rp 197.000 (atau ambil dari config)
- Coret harga lama jika promo_active = true
- Checklist value yang didapat:
  ✓ Akses selamanya tanpa batas
  ✓ AI Product Photo Generator
  ✓ Script Generator
  ✓ Caption Generator  
  ✓ Update fitur gratis termasuk UGC (coming soon)
  ✓ Akses langsung setelah bayar via email
- Tombol CTA besar: "Beli Sekarang — Rp 197.000"
- Harga dan teks CTA diambil dari Supabase config (via getStaticProps / revalidate)
```

### 7e. FAQ Section
```
Pertanyaan wajib:
1. Apakah ini benar-benar sekali bayar?
2. Apakah ada batasan penggunaan?
3. Bagaimana cara mengakses tools setelah bayar?
4. Berapa lama akses dikirim ke email saya?
5. Apakah bisa refund?
6. Tools ini untuk siapa?
```

---

## 8. ADMIN PANEL — SPEC DETAIL

**URL:** `/admin` (protected via middleware.ts)

### Halaman Login (`/admin/login`)
- Form email + password
- Gunakan Supabase Auth signInWithPassword
- Redirect ke /admin jika sudah login
- Satu akun admin saja, tidak ada registrasi

### Dashboard (`/admin`)
Tampilkan stat card:
- Total order hari ini
- Total revenue hari ini (format Rupiah)
- Total order bulan ini
- Total revenue bulan ini
- Total order all-time

### Daftar Order (`/admin/orders`)
Tabel kolom:
- Waktu (created_at, format: DD MMM YYYY HH:mm)
- Nama customer
- Email customer
- Jumlah (format Rupiah)
- Status (badge: pending/paid/expired/failed)
- Email terkirim? (✓/✗)
- Aksi: tombol "Kirim Ulang Email" (jika status paid tapi email belum terkirim)

Filter: by status, by tanggal range
Pagination: 20 order per halaman

### Pengaturan (`/admin/settings`)
Form yang bisa diubah dan disimpan ke tabel `config`:
- Harga produk (input number, format Rupiah)
- Aktifkan promo? (toggle)
- Harga promo (jika promo aktif)
- Link akses tools (textarea)
- Subject email
- Tombol simpan → update tabel config di Supabase

---

## 9. MIDDLEWARE — PROTEKSI ROUTE ADMIN

```typescript
// middleware.ts
import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  // Hanya jalankan untuk route /admin/** kecuali /admin/login
  if (
    request.nextUrl.pathname.startsWith('/admin') &&
    !request.nextUrl.pathname.startsWith('/admin/login')
  ) {
    // Cek session Supabase
    // Jika tidak ada session → redirect ke /admin/login
  }
}

export const config = {
  matcher: ['/admin/:path*'],
}
```

---

## 10. PERFORMA — ATURAN WAJIB

Goal: **Lighthouse 95+, LCP < 1.5 detik** (kritis untuk Meta Ads quality score)

```
✓ Landing page WAJIB SSG (generateStaticParams) atau ISR (revalidate: 3600)
  → Tidak ada server-side computation saat ada visitor
  → Halaman served langsung dari CDN Cloudflare

✓ Semua gambar pakai next/image
  → Format WebP otomatis
  → Priority={true} untuk hero image (above the fold)
  → Explicit width dan height untuk semua gambar (hindari CLS)

✓ Font pakai next/font/google
  → Tidak ada layout shift dari font loading
  → Subset: latin, latin-ext

✓ Meta Pixel load dengan next/script strategy="afterInteractive"
  → Tidak block First Contentful Paint

✓ Tidak ada library animasi berat
  → Framer Motion hanya untuk 1-2 animasi key, lazy import

✓ Tailwind CSS v4 — zero runtime, output CSS sangat kecil

✓ Tidak ada client-side data fetching di landing page
  → Harga dan config di-fetch saat build time (getStaticProps equivalent)
  → Jika perlu update harga tanpa rebuild → gunakan ISR dengan revalidate

✓ TTFB target < 200ms → dikurangi dengan Cloudflare caching
  → Set Cache-Control: public, max-age=3600 untuk static assets
  → Cloudflare cache halaman landing page di edge
```

---

## 11. DOCKERFILE (untuk Coolify)

```dockerfile
FROM node:20-alpine AS base

FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"
CMD ["node", "server.js"]
```

**next.config.ts — wajib tambahkan:**
```typescript
const nextConfig = {
  output: 'standalone',  // Required untuk Docker
}
```

---

## 12. KONVENSI KODE

```
Bahasa         : TypeScript (strict mode)
Komponen       : Functional components + hooks, tidak pakai class components
Styling        : Tailwind CSS utility classes — tidak pakai CSS modules kecuali terpaksa
State          : useState/useReducer untuk state lokal, tidak pakai global state manager
Fetch          : Native fetch API (tidak pakai axios)
Error handling : try/catch di semua API routes, return JSON error yang konsisten
Naming         : 
  - Komponen    → PascalCase (HeroSection.tsx)
  - Fungsi util → camelCase (formatRupiah)
  - Konstanta   → SCREAMING_SNAKE_CASE (MAX_RETRY)
  - Tipe        → PascalCase dengan prefix I untuk interface (IOrder)
Komentar       : Bahasa Indonesia untuk komentar bisnis logic
                 Bahasa Inggris untuk komentar teknis
```

---

## 13. TIPE DATA UTAMA

```typescript
// types/index.ts

export type OrderStatus = 'pending' | 'paid' | 'expired' | 'failed'

export interface IOrder {
  id: string
  invoice_id: string
  customer_name: string
  customer_email: string
  customer_phone?: string
  amount: number
  status: OrderStatus
  access_link?: string
  email_sent: boolean
  email_sent_at?: string
  created_at: string
  paid_at?: string
  meta_event_sent: boolean
}

export interface IConfig {
  product_price: string
  product_name: string
  access_link: string
  promo_active: string
  promo_price: string
  email_subject: string
}

export interface IPakasirWebhookPayload {
  invoice_id: string
  status: string
  amount: number
  paid_at: string
  customer_name: string
  customer_email: string
  signature: string
}
```

---

## 14. WEBHOOK PAKASIR — IMPLEMENTASI LENGKAP

```typescript
// app/api/webhook/pakasir/route.ts

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { verifyPakasirSignature } from '@/lib/pakasir'
import { sendAccessEmail } from '@/lib/brevo'
import { sendMetaCAPIEvent } from '@/lib/meta-capi'
import { redis } from '@/lib/redis'

export async function POST(request: NextRequest) {
  const rawBody = await request.text()
  const signature = request.headers.get('x-pakasir-signature') ?? ''

  // 1. Verifikasi signature
  if (!verifyPakasirSignature(rawBody, signature, process.env.PAKASIR_SECRET_KEY!)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
  }

  const payload = JSON.parse(rawBody)
  const { invoice_id, status, amount, customer_name, customer_email } = payload

  // 2. Hanya proses jika status PAID
  if (status !== 'PAID') {
    return NextResponse.json({ ok: true })
  }

  // 3. Idempotency check via Redis
  const idempotencyKey = `webhook:pakasir:${invoice_id}`
  const alreadyProcessed = await redis.set(idempotencyKey, '1', {
    nx: true,      // only set if not exists
    ex: 86400,     // expire 24 jam
  })
  if (!alreadyProcessed) {
    // Sudah diproses sebelumnya, return 200 tanpa action
    return NextResponse.json({ ok: true, duplicate: true })
  }

  const supabase = createClient()

  // 4. Update status order di database
  const { data: order, error } = await supabase
    .from('orders')
    .update({
      status: 'paid',
      paid_at: new Date().toISOString(),
    })
    .eq('invoice_id', invoice_id)
    .select()
    .single()

  if (error || !order) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 })
  }

  // 5. Ambil access link dari config
  const { data: configRow } = await supabase
    .from('config')
    .select('value')
    .eq('key', 'access_link')
    .single()

  const accessLink = configRow?.value ?? ''

  // 6. Kirim email akses via Brevo
  try {
    await sendAccessEmail({ to: customer_email, name: customer_name, accessLink })
    await supabase
      .from('orders')
      .update({ email_sent: true, email_sent_at: new Date().toISOString(), access_link: accessLink })
      .eq('id', order.id)
  } catch (emailError) {
    console.error('Email sending failed:', emailError)
    // Jangan return error — order sudah paid, email bisa dikirim ulang dari admin
  }

  // 7. Kirim Purchase event ke Meta CAPI
  try {
    await sendMetaCAPIEvent({
      eventName: 'Purchase',
      email: customer_email,
      amount,
      currency: 'IDR',
      orderId: order.id,
      clientIp: request.headers.get('x-forwarded-for') ?? '',
      clientUserAgent: request.headers.get('user-agent') ?? '',
    })
    await supabase
      .from('orders')
      .update({ meta_event_sent: true })
      .eq('id', order.id)
  } catch (capiError) {
    console.error('Meta CAPI failed:', capiError)
    // Non-fatal, lanjut
  }

  return NextResponse.json({ ok: true })
}
```

---

## 15. PERINTAH DEVELOPMENT

```bash
# Setup awal
npm install
cp .env.example .env.local
# Isi .env.local dengan nilai yang benar

# Development
npm run dev

# Build production
npm run build
npm run start

# Type check
npx tsc --noEmit

# Lint
npm run lint

# Docker build (untuk test sebelum deploy ke Coolify)
docker build -t kontenstudioai .
docker run -p 3000:3000 --env-file .env.local kontenstudioai
```

---

## 16. DEPLOYMENT VIA COOLIFY

1. Push code ke GitHub (branch: `main`)
2. Di Coolify: tambah project baru → pilih GitHub repo
3. Pilih Dockerfile sebagai build method
4. Set semua environment variables dari `.env.example`
5. Set domain: `kontenstudioai.site`
6. Enable SSL (Coolify handle otomatis via Let's Encrypt)
7. Di Cloudflare: arahkan A record ke IP VPS, enable proxy (orange cloud)
8. Deploy → Coolify build Docker image dan jalankan container

**Catatan Cloudflare:**
- SSL mode: Full (Strict) — karena Coolify sudah pasang SSL di server
- Cache level: Standard untuk halaman landing page
- Always Use HTTPS: ON
- Minimum TLS: 1.2

---

## 17. CATATAN PENTING / JANGAN DILAKUKAN

```
❌ JANGAN simpan SUPABASE_SERVICE_ROLE_KEY di client-side code
❌ JANGAN skip verifikasi signature webhook Pakasir
❌ JANGAN lupa idempotency check — webhook bisa dikirim 2x oleh Pakasir
❌ JANGAN pakai CSS modules atau styled-components — pakai Tailwind saja
❌ JANGAN ada data fetching runtime di landing page — harus SSG/ISR
❌ JANGAN load Meta Pixel secara synchronous (pakai strategy="afterInteractive")
❌ JANGAN hardcode harga di kode — selalu ambil dari tabel config
❌ JANGAN lupa Privacy Policy dan Syarat & Ketentuan di footer (wajib Meta Ads)
❌ JANGAN commit file .env.local ke GitHub
```

---

*File ini adalah single source of truth untuk development KontenStudioAI.*  
*Update file ini setiap ada perubahan arsitektur atau keputusan bisnis.*
