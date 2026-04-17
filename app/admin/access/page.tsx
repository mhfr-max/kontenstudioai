import AccessItemsManager from '@/components/admin/AccessItemsManager'

export const dynamic = 'force-dynamic'

export default function AdminAccessPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900 mb-2">Halaman Akses Produk</h1>
      <p className="text-sm text-zinc-500 mb-8">Kelola konten yang tampil di halaman akses customer setelah pembayaran.</p>

      <div className="max-w-3xl">
        <AccessItemsManager />
      </div>
    </div>
  )
}
