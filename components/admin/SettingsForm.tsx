'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'
import type { IConfig } from '@/types'

interface SettingsFormProps {
  initialConfig: IConfig
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-lg font-semibold text-zinc-900 border-b border-zinc-200 pb-2 mb-4">
      {children}
    </h2>
  )
}

function SectionHint({ children }: { children: React.ReactNode }) {
  return <p className="text-xs text-zinc-400 mt-1">{children}</p>
}

const inputClass =
  'w-full px-4 py-2.5 rounded-lg border border-zinc-300 text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500'

type CAPITestStatus = 'idle' | 'loading' | 'success' | 'error'

export default function SettingsForm({ initialConfig }: SettingsFormProps) {
  const [config, setConfig] = useState<IConfig>(initialConfig)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [capiTestStatus, setCapiTestStatus] = useState<CAPITestStatus>('idle')
  const [capiTestMessage, setCapiTestMessage] = useState('')
  const [showEmailPreview, setShowEmailPreview] = useState(false)
  const [emailPreviewHtml, setEmailPreviewHtml] = useState('')
  const [emailPreviewLoading, setEmailPreviewLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setSaved(false)
    setError('')

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      })
      if (res.ok) {
        setSaved(true)
        setTimeout(() => setSaved(false), 3000)
      } else {
        const data = await res.json().catch(() => null)
        setError(data?.error ?? `Gagal menyimpan (${res.status})`)
      }
    } catch (err) {
      console.error('Save failed:', err)
      setError('Gagal menyimpan. Periksa koneksi dan coba lagi.')
    } finally {
      setSaving(false)
    }
  }

  const set = (key: keyof IConfig, value: string) =>
    setConfig((prev) => ({ ...prev, [key]: value }))

  const handleTestCAPI = async () => {
    setCapiTestStatus('loading')
    setCapiTestMessage('')
    try {
      const res = await fetch('/api/admin/capi-test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pixelId: config.meta_pixel_id,
          accessToken: config.meta_capi_token,
          testEventCode: config.meta_test_event_code || undefined,
        }),
      })
      const data = await res.json()
      if (data.success) {
        const received = data.events_received ?? '?'
        const traceId = data.fbtrace_id ? ` · trace: ${data.fbtrace_id}` : ''
        setCapiTestStatus('success')
        setCapiTestMessage(`Berhasil! ${received} event diterima Meta${traceId}`)
      } else {
        setCapiTestStatus('error')
        setCapiTestMessage(data.error ?? 'Koneksi gagal — periksa Pixel ID & Access Token.')
      }
    } catch {
      setCapiTestStatus('error')
      setCapiTestMessage('Gagal menghubungi server. Periksa koneksi.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      {error && (
        <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg border border-red-200">
          {error}
        </div>
      )}

      {/* ── Produk ─────────────────────────────────────── */}
      <section className="space-y-4">
        <SectionTitle>🛒 Produk</SectionTitle>

        <div>
          <label className="block text-sm font-medium text-zinc-700 mb-1.5">Nama Produk</label>
          <input type="text" value={config.product_name} onChange={(e) => set('product_name', e.target.value)} className={inputClass} />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-700 mb-1.5">Harga Produk (Rupiah)</label>
          <input type="number" value={config.product_price} onChange={(e) => set('product_price', e.target.value)} className={inputClass} />
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="promoActive"
            checked={config.promo_active === 'true'}
            onChange={(e) => set('promo_active', e.target.checked ? 'true' : 'false')}
            className="w-4 h-4 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500"
          />
          <label htmlFor="promoActive" className="text-sm font-medium text-zinc-700">Aktifkan Promo</label>
        </div>

        {config.promo_active === 'true' && (
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1.5">Harga Promo (Rupiah)</label>
            <input type="number" value={config.promo_price} onChange={(e) => set('promo_price', e.target.value)} className={inputClass} />
          </div>
        )}
      </section>

      {/* ── Email ──────────────────────────────────────── */}
      <section className="space-y-4">
        <SectionTitle>📧 Email (Brevo)</SectionTitle>

        <div>
          <label className="block text-sm font-medium text-zinc-700 mb-1.5">Subject Email</label>
          <input type="text" value={config.email_subject} onChange={(e) => set('email_subject', e.target.value)} className={inputClass} />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-700 mb-1.5">Nama Pengirim</label>
          <input type="text" value={config.brevo_from_name} onChange={(e) => set('brevo_from_name', e.target.value)} className={inputClass} placeholder="KontenStudio AI" />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-700 mb-1.5">Email Pengirim</label>
          <input type="email" value={config.brevo_from_email} onChange={(e) => set('brevo_from_email', e.target.value)} className={inputClass} placeholder="noreply@kontenstudioai.site" />
          <SectionHint>Harus sudah diverifikasi di Brevo. API Key tetap di .env server.</SectionHint>
        </div>

        <div className="pt-1">
          <button
            type="button"
            onClick={async () => {
              if (showEmailPreview) {
                setShowEmailPreview(false)
                return
              }
              setEmailPreviewLoading(true)
              try {
                const res = await fetch('/api/admin/email-preview')
                const html = await res.text()
                setEmailPreviewHtml(html)
                setShowEmailPreview(true)
              } catch {
                // ignore
              } finally {
                setEmailPreviewLoading(false)
              }
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-indigo-300 bg-indigo-50 text-indigo-700 text-sm font-medium hover:bg-indigo-100 transition-colors cursor-pointer"
          >
            {emailPreviewLoading ? '⏳ Loading...' : showEmailPreview ? '✕ Tutup Preview' : '👁 Preview Email'}
          </button>
        </div>

        {showEmailPreview && emailPreviewHtml && (
          <div className="border-2 border-dashed border-indigo-300 rounded-xl overflow-hidden">
            <div className="bg-indigo-50 px-4 py-2 border-b border-indigo-200">
              <p className="text-xs font-medium text-indigo-700">Preview email yang dikirim ke customer (data dummy)</p>
            </div>
            <iframe
              srcDoc={emailPreviewHtml}
              className="w-full bg-white"
              style={{ height: '620px', border: 'none' }}
              title="Email Preview"
              sandbox="allow-same-origin"
            />
          </div>
        )}
      </section>

      {/* ── Telegram ──────────────────────────────────── */}
      <section className="space-y-4">
        <SectionTitle>💬 Telegram</SectionTitle>

        <div>
          <label className="block text-sm font-medium text-zinc-700 mb-1.5">Link Telegram</label>
          <input type="text" value={config.telegram_link} onChange={(e) => set('telegram_link', e.target.value)} className={inputClass} placeholder="https://t.me/username" />
          <SectionHint>Link profil atau grup Telegram untuk kontak customer. Tampil di floating button & halaman akses.</SectionHint>
        </div>
      </section>

      {/* ── Pakasir ─────────────────────────────────────── */}
      <section className="space-y-4">
        <SectionTitle>💳 Pakasir</SectionTitle>

        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            id="pakasirSandbox"
            checked={config.pakasir_sandbox === 'true'}
            onChange={(e) => set('pakasir_sandbox', e.target.checked ? 'true' : 'false')}
            className="w-4 h-4 mt-0.5 rounded border-zinc-300 text-amber-500 focus:ring-amber-400"
          />
          <div>
            <label htmlFor="pakasirSandbox" className="text-sm font-medium text-zinc-700">Mode Sandbox (Testing)</label>
            <SectionHint>
              Aktifkan saat testing. Akan menggunakan{' '}
              <code className="bg-zinc-100 px-1 rounded text-[11px]">PAKASIR_SANDBOX_MERCHANT_ID</code> &amp;{' '}
              <code className="bg-zinc-100 px-1 rounded text-[11px]">PAKASIR_SANDBOX_API_KEY</code> dari .env
              dan endpoint <code className="bg-zinc-100 px-1 rounded text-[11px]">sandbox.pakasir.com</code>.
              Jika env sandbox belum diset, otomatis fallback ke kredensial production.
            </SectionHint>
            {config.pakasir_sandbox === 'true' && (
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg">
                ⚠️ Sandbox aktif — transaksi tidak nyata
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ── Meta Pixel & CAPI ──────────────────────────── */}
      <section className="space-y-4">
        <SectionTitle>📊 Meta Pixel &amp; CAPI</SectionTitle>

        <div>
          <label className="block text-sm font-medium text-zinc-700 mb-1.5">Pixel ID</label>
          <input type="text" value={config.meta_pixel_id} onChange={(e) => set('meta_pixel_id', e.target.value)} className={inputClass} placeholder="123456789012345" />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-700 mb-1.5">CAPI Access Token</label>
          <input type="text" value={config.meta_capi_token} onChange={(e) => set('meta_capi_token', e.target.value)} className={inputClass} placeholder="EAAxxxxx..." />
          <SectionHint>Dari Meta Events Manager → Settings → Generate Access Token.</SectionHint>
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-700 mb-1.5">Test Event Code</label>
          <input type="text" value={config.meta_test_event_code} onChange={(e) => set('meta_test_event_code', e.target.value)} className={inputClass} placeholder="TEST12345" />
          <SectionHint>Kosongkan untuk production. Isi hanya saat testing di Events Manager.</SectionHint>
        </div>

        <div className="flex items-center gap-4 pt-1">
          <button
            type="button"
            onClick={handleTestCAPI}
            disabled={capiTestStatus === 'loading' || !config.meta_pixel_id || !config.meta_capi_token}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-indigo-300 bg-indigo-50 text-indigo-700 text-sm font-medium hover:bg-indigo-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {capiTestStatus === 'loading' ? (
              <>
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                Menguji...
              </>
            ) : (
              '🔌 Uji Koneksi CAPI'
            )}
          </button>
          {capiTestStatus === 'success' && (
            <span className="text-sm text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg">
              ✓ {capiTestMessage}
            </span>
          )}
          {capiTestStatus === 'error' && (
            <span className="text-sm text-red-700 bg-red-50 border border-red-200 px-3 py-1.5 rounded-lg">
              ✗ {capiTestMessage}
            </span>
          )}
        </div>
      </section>

      {/* ── Submit ──────────────────────────────────────── */}
      <div className="flex items-center gap-4 pt-4 border-t border-zinc-200">
        <Button type="submit" disabled={saving}>
          {saving ? 'Menyimpan...' : 'Simpan Pengaturan'}
        </Button>
        {saved && <span className="text-sm text-green-600">✓ Tersimpan!</span>}
      </div>
    </form>
  )
}
