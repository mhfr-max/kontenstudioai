'use client'

import {
  Sparkles,
  Users,
  BookOpen,
  Link as LinkIcon,
  Gift,
  Info,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react'
import type { IAccessItem } from '@/types'

const iconMap: Record<string, React.ReactNode> = {
  sparkles: <Sparkles className="w-5 h-5" />,
  users: <Users className="w-5 h-5" />,
  book: <BookOpen className="w-5 h-5" />,
  link: <LinkIcon className="w-5 h-5" />,
  gift: <Gift className="w-5 h-5" />,
  info: <Info className="w-5 h-5" />,
}

const typeColors: Record<string, { bg: string; border: string; iconBg: string; iconText: string }> = {
  link: { bg: 'bg-white', border: 'border-zinc-200 hover:border-indigo-300', iconBg: 'bg-indigo-100', iconText: 'text-indigo-600' },
  bonus: { bg: 'bg-purple-50/60', border: 'border-purple-200 hover:border-purple-300', iconBg: 'bg-purple-100', iconText: 'text-purple-600' },
  info: { bg: 'bg-zinc-50', border: 'border-zinc-200', iconBg: 'bg-zinc-200', iconText: 'text-zinc-600' },
}

function maskEmail(email: string): string {
  const [user, domain] = email.split('@')
  if (!domain) return email
  const visible = user.slice(0, 3)
  return `${visible}***@${domain}`
}

interface AccessPageClientProps {
  customerName: string
  customerEmail: string
  items: IAccessItem[]
}

export default function AccessPageClient({ customerName, customerEmail, items }: AccessPageClientProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 via-white to-zinc-50">
      {/* Header */}
      <header className="bg-white border-b border-zinc-200">
        <div className="max-w-xl mx-auto px-5 py-5 sm:py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-zinc-900">
                Konten<span className="text-indigo-600">StudioAI</span>
              </h1>
              <p className="text-xs text-zinc-500 mt-0.5">Halaman Akses Produk</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-green-700 bg-green-50 border border-green-200 px-2.5 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span className="font-medium">Akses Aktif</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-5 py-6 sm:py-8">
        {/* Welcome */}
        <div className="text-center mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-900">
            Halo, {customerName}! 👋
          </h2>
          <p className="text-sm text-zinc-500 mt-1">
            Berikut semua akses dan bonus yang kamu dapatkan.
          </p>
        </div>

        {/* Access items */}
        <div className="space-y-3">
          {items.map((item) => {
            const colors = typeColors[item.type] ?? typeColors.link
            const icon = iconMap[item.icon] ?? iconMap.link

            return (
              <div
                key={item.id}
                className={`${colors.bg} rounded-xl border ${colors.border} p-4 transition-colors`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-lg ${colors.iconBg} ${colors.iconText} flex items-center justify-center shrink-0`}>
                    {icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-zinc-900">{item.title}</p>
                      {item.type === 'bonus' && (
                        <span className="text-[10px] font-bold text-purple-700 bg-purple-100 px-1.5 py-0.5 rounded-full uppercase">Bonus</span>
                      )}
                    </div>
                    {item.description && (
                      <p className="text-xs text-zinc-500 mt-1 leading-snug">{item.description}</p>
                    )}
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 mt-2.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
                      >
                        Buka Akses <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {items.length === 0 && (
          <div className="text-center py-12">
            <p className="text-zinc-400 text-sm">Belum ada konten akses yang tersedia. Silakan cek kembali nanti.</p>
          </div>
        )}

        {/* Help */}
        <div className="mt-8 bg-zinc-100 rounded-xl p-4 text-center">
          <p className="text-sm text-zinc-600">
            Ada pertanyaan atau kendala? Hubungi kami via <strong>Telegram</strong> atau balas email konfirmasi kamu.
          </p>
        </div>
      </main>

      {/* Watermark footer */}
      <footer className="border-t border-zinc-200 bg-zinc-50 py-4 mt-8">
        <div className="max-w-xl mx-auto px-5 text-center">
          <p className="text-[11px] text-zinc-400">
            Halaman ini terdaftar untuk <strong className="text-zinc-500">{customerName}</strong> ({maskEmail(customerEmail)}).
            Akses ini bersifat personal dan tidak dapat dipindahtangankan.
          </p>
          <p className="text-[10px] text-zinc-300 mt-1">
            &copy; {new Date().getFullYear()} KontenStudioAI
          </p>
        </div>
      </footer>
    </div>
  )
}
