-- Migration: Buat tabel orders & config untuk KontenStudioAI
-- Jalankan SQL ini di Supabase Dashboard → SQL Editor → New Query

-- ══════════════════════════════════════════════════════════
-- 1. Tabel orders
-- ══════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS orders (
  id           UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  invoice_id   TEXT UNIQUE NOT NULL,
  customer_name  TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  amount       INTEGER NOT NULL,
  status       TEXT NOT NULL DEFAULT 'pending',   -- pending | paid
  paid_at      TIMESTAMPTZ,
  email_sent   BOOLEAN DEFAULT FALSE,
  email_sent_at  TIMESTAMPTZ,
  access_link  TEXT,
  meta_event_sent BOOLEAN DEFAULT FALSE,
  created_at   TIMESTAMPTZ DEFAULT now()
);

-- Index untuk query admin dashboard
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_paid_at ON orders(paid_at);
CREATE INDEX IF NOT EXISTS idx_orders_invoice_id ON orders(invoice_id);

-- ══════════════════════════════════════════════════════════
-- 2. Tabel config (key-value settings)
-- ══════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS config (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

-- Default config values
INSERT INTO config (key, value) VALUES
  ('product_name', 'KontenStudioAI'),
  ('product_price', '149000'),
  ('promo_active', 'false'),
  ('promo_price', '99000'),
  ('access_link', ''),
  ('email_subject', 'Selamat! Akses KontenStudioAI kamu sudah siap 🎉')
ON CONFLICT (key) DO NOTHING;

-- ══════════════════════════════════════════════════════════
-- 3. RLS (Row Level Security)
-- ══════════════════════════════════════════════════════════
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE config ENABLE ROW LEVEL SECURITY;

-- Service role bisa akses semua (untuk API routes)
CREATE POLICY "Service role full access on orders"
  ON orders FOR ALL
  USING (auth.role() = 'service_role');

CREATE POLICY "Service role full access on config"
  ON config FOR ALL
  USING (auth.role() = 'service_role');

-- Authenticated users (admin) bisa read orders
CREATE POLICY "Authenticated can read orders"
  ON orders FOR SELECT
  USING (auth.role() = 'authenticated');

-- Authenticated users (admin) bisa manage config
CREATE POLICY "Authenticated can manage config"
  ON config FOR ALL
  USING (auth.role() = 'authenticated');
