-- Migration: Halaman akses produk dengan token unik per customer
-- Jalankan SQL ini di Supabase Dashboard → SQL Editor → New Query

-- ══════════════════════════════════════════════════════════
-- 1. Tambah kolom access_token di orders
-- ══════════════════════════════════════════════════════════
ALTER TABLE orders ADD COLUMN IF NOT EXISTS access_token TEXT UNIQUE;

CREATE INDEX IF NOT EXISTS idx_orders_access_token ON orders(access_token);

-- ══════════════════════════════════════════════════════════
-- 2. Tabel access_items (konten halaman akses, editable di admin)
-- ══════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS access_items (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title       TEXT NOT NULL,
  description TEXT,
  url         TEXT,
  type        TEXT NOT NULL DEFAULT 'link',  -- link | bonus | info
  icon        TEXT DEFAULT 'link',           -- icon identifier
  sort_order  INTEGER NOT NULL DEFAULT 0,
  visible     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE access_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role full access on access_items"
  ON access_items FOR ALL
  USING (auth.role() = 'service_role');

CREATE POLICY "Authenticated can manage access_items"
  ON access_items FOR ALL
  USING (auth.role() = 'authenticated');

-- Public bisa read (untuk halaman akses customer)
CREATE POLICY "Public can read visible access_items"
  ON access_items FOR SELECT
  USING (visible = TRUE);

-- ══════════════════════════════════════════════════════════
-- 3. Seed contoh data awal
-- ══════════════════════════════════════════════════════════
INSERT INTO access_items (title, description, url, type, icon, sort_order) VALUES
  ('Akses Google AI Studio', 'Buka Google AI Studio untuk mulai generate konten AI.', 'https://aistudio.google.com', 'link', 'sparkles', 0),
  ('Gabung Grup Telegram', 'Komunitas eksklusif member KontenStudioAI.', 'https://t.me/+xxxxx', 'bonus', 'users', 1),
  ('Panduan Cara Pakai', 'Step-by-step tutorial lengkap menggunakan semua tools.', 'https://docs.google.com/document/d/xxxxx', 'link', 'book', 2)
ON CONFLICT DO NOTHING;
