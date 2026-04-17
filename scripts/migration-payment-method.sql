-- Migration: Add payment_method column to orders table
-- Run this in your Supabase SQL editor

ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_method TEXT;

-- Create index for payment method filtering/analytics
CREATE INDEX IF NOT EXISTS idx_orders_payment_method ON orders (payment_method);
