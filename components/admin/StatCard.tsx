interface StatCardProps {
  label: string
  value: string | number
  description?: string
}

export default function StatCard({ label, value, description }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl border border-zinc-200 p-6">
      <p className="text-sm font-medium text-zinc-500">{label}</p>
      <p className="text-3xl font-bold text-zinc-900 mt-2">{value}</p>
      {description && (
        <p className="text-xs text-zinc-400 mt-1">{description}</p>
      )}
    </div>
  )
}
