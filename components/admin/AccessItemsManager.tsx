'use client'

import { useState, useEffect, useCallback } from 'react'
import Button from '@/components/ui/Button'
import AccessPagePreview from '@/components/admin/AccessPagePreview'
import type { IAccessItem, AccessItemType } from '@/types'

const iconOptions = [
  { value: 'sparkles', label: '✨ Sparkles' },
  { value: 'users', label: '👥 Users' },
  { value: 'book', label: '📖 Book' },
  { value: 'link', label: '🔗 Link' },
  { value: 'gift', label: '🎁 Gift' },
  { value: 'info', label: 'ℹ️ Info' },
]

const typeOptions: { value: AccessItemType; label: string }[] = [
  { value: 'link', label: 'Link Akses' },
  { value: 'bonus', label: 'Bonus' },
  { value: 'info', label: 'Informasi' },
]

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-zinc-300 text-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500'
const selectClass =
  'px-3 py-2 rounded-lg border border-zinc-300 text-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500'

interface ItemFormData {
  title: string
  description: string
  url: string
  type: AccessItemType
  icon: string
  sort_order: number
  visible: boolean
}

const emptyForm: ItemFormData = {
  title: '',
  description: '',
  url: '',
  type: 'link',
  icon: 'link',
  sort_order: 0,
  visible: true,
}

export default function AccessItemsManager() {
  const [items, setItems] = useState<IAccessItem[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Edit/Add state
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [form, setForm] = useState<ItemFormData>(emptyForm)

  const fetchItems = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/access-items')
      if (!res.ok) throw new Error('Gagal memuat data')
      const data = await res.json()
      setItems(data.items)
    } catch {
      setError('Gagal memuat data akses items.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchItems()
  }, [fetchItems])

  const set = (key: keyof ItemFormData, value: string | number | boolean) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  const handleSave = async () => {
    if (!form.title.trim()) {
      setError('Judul tidak boleh kosong.')
      return
    }
    setSaving(true)
    setError('')
    setSuccess('')

    try {
      const method = editingId ? 'PUT' : 'POST'
      const body = editingId ? { ...form, id: editingId } : form

      const res = await fetch('/api/admin/access-items', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error ?? 'Gagal menyimpan')
      }

      setSuccess(editingId ? 'Item berhasil diperbarui!' : 'Item berhasil ditambahkan!')
      setShowForm(false)
      setEditingId(null)
      setForm(emptyForm)
      await fetchItems()
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan.')
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (item: IAccessItem) => {
    setEditingId(item.id)
    setForm({
      title: item.title,
      description: item.description ?? '',
      url: item.url ?? '',
      type: item.type,
      icon: item.icon,
      sort_order: item.sort_order,
      visible: item.visible,
    })
    setShowForm(true)
    setError('')
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin hapus item ini?')) return
    setError('')

    try {
      const res = await fetch(`/api/admin/access-items?id=${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Gagal menghapus')
      setSuccess('Item dihapus.')
      await fetchItems()
      setTimeout(() => setSuccess(''), 3000)
    } catch {
      setError('Gagal menghapus item.')
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingId(null)
    setForm(emptyForm)
    setError('')
  }

  const handleAdd = () => {
    const nextOrder = items.length > 0 ? Math.max(...items.map((i) => i.sort_order)) + 1 : 0
    setForm({ ...emptyForm, sort_order: nextOrder })
    setEditingId(null)
    setShowForm(true)
    setError('')
  }

  if (loading) {
    return <div className="text-sm text-zinc-500 py-8 text-center">Memuat...</div>
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg border border-red-200">{error}</div>
      )}
      {success && (
        <div className="bg-green-50 text-green-700 text-sm px-4 py-3 rounded-lg border border-green-200">✓ {success}</div>
      )}

      {/* Current items */}
      <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-200 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-zinc-900">Konten Halaman Akses ({items.length} item)</h2>
          <button
            onClick={handleAdd}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors cursor-pointer"
          >
            + Tambah Item
          </button>
        </div>

        {items.length === 0 && !showForm && (
          <div className="px-5 py-8 text-center text-sm text-zinc-400">
            Belum ada item. Klik &ldquo;+ Tambah Item&rdquo; untuk mulai.
          </div>
        )}

        <div className="divide-y divide-zinc-100">
          {items.map((item) => (
            <div key={item.id} className={`px-5 py-3.5 flex items-center gap-4 ${!item.visible ? 'opacity-50' : ''}`}>
              <span className="text-xs font-mono text-zinc-400 w-6 text-center">{item.sort_order}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-zinc-800 truncate">{item.title}</p>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full uppercase ${
                    item.type === 'bonus' ? 'bg-orange-100 text-orange-700' :
                    item.type === 'info' ? 'bg-zinc-100 text-zinc-600' :
                    'bg-indigo-100 text-indigo-700'
                  }`}>
                    {item.type}
                  </span>
                  {!item.visible && (
                    <span className="text-[10px] font-bold text-zinc-500 bg-zinc-100 px-1.5 py-0.5 rounded-full uppercase">Hidden</span>
                  )}
                </div>
                {item.url && <p className="text-xs text-zinc-400 truncate mt-0.5">{item.url}</p>}
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => handleEdit(item)}
                  className="text-xs text-indigo-600 hover:text-indigo-700 font-medium px-2 py-1 rounded hover:bg-indigo-50 transition-colors cursor-pointer"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-xs text-red-500 hover:text-red-700 font-medium px-2 py-1 rounded hover:bg-red-50 transition-colors cursor-pointer"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add/Edit form */}
      {showForm && (
        <div className="bg-white rounded-xl border border-indigo-200 p-5 space-y-4">
          <h3 className="text-sm font-semibold text-zinc-900">
            {editingId ? 'Edit Item' : 'Tambah Item Baru'}
          </h3>

          <div>
            <label className="block text-xs font-medium text-zinc-600 mb-1">Judul *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => set('title', e.target.value)}
              className={inputClass}
              placeholder="Akses Google AI Studio"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-600 mb-1">Deskripsi</label>
            <textarea
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              rows={2}
              className={inputClass}
              placeholder="Deskripsi singkat..."
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-600 mb-1">URL</label>
            <input
              type="url"
              value={form.url}
              onChange={(e) => set('url', e.target.value)}
              className={inputClass}
              placeholder="https://..."
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-medium text-zinc-600 mb-1">Tipe</label>
              <select
                value={form.type}
                onChange={(e) => set('type', e.target.value)}
                className={selectClass + ' w-full'}
              >
                {typeOptions.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-600 mb-1">Icon</label>
              <select
                value={form.icon}
                onChange={(e) => set('icon', e.target.value)}
                className={selectClass + ' w-full'}
              >
                {iconOptions.map((i) => (
                  <option key={i.value} value={i.value}>{i.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-600 mb-1">Urutan</label>
              <input
                type="number"
                value={form.sort_order}
                onChange={(e) => set('sort_order', Number(e.target.value))}
                className={inputClass}
                min={0}
              />
            </div>

            <div className="flex items-end pb-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.visible}
                  onChange={(e) => set('visible', e.target.checked)}
                  className="w-4 h-4 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-sm text-zinc-700">Tampilkan</span>
              </label>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Button onClick={handleSave} disabled={saving}>
              {saving ? 'Menyimpan...' : editingId ? 'Perbarui' : 'Simpan'}
            </Button>
            <button
              onClick={handleCancel}
              className="text-sm text-zinc-500 hover:text-zinc-700 cursor-pointer"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      {/* Preview hint */}
      <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 flex items-center justify-between">
        <p className="text-xs text-zinc-500">
          <strong className="text-zinc-700">💡 Info:</strong> Setiap customer yang sudah bayar mendapat link akses unik (contoh: <code className="bg-zinc-200 px-1 py-0.5 rounded text-[11px]">kontenstudioai.site/access/abc123...</code>). Konten di atas akan tampil di halaman tersebut dengan watermark nama customer.
        </p>
        <button
          onClick={() => setShowPreview(!showPreview)}
          className="shrink-0 ml-4 text-sm font-medium text-indigo-600 hover:text-indigo-700 border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
        >
          {showPreview ? 'Tutup Preview' : '👁 Preview'}
        </button>
      </div>

      {/* Live preview */}
      {showPreview && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-zinc-700">Preview Halaman Customer</h3>
            <span className="text-[10px] text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-full">Hanya item visible yang ditampilkan</span>
          </div>
          <div className="border-2 border-dashed border-indigo-300 rounded-2xl overflow-hidden shadow-lg">
            <AccessPagePreview items={items.filter((i) => i.visible)} />
          </div>
        </div>
      )}
    </div>
  )
}
