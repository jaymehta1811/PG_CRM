import { Inbox } from 'lucide-react'

interface EmptyStateProps {
  title?: string
  description?: string
}

export function EmptyState({
  title = 'No data found',
  description = 'Try adjusting filters or add new records.',
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100">
        <Inbox className="h-7 w-7 text-zinc-400" />
      </div>
      <p className="text-base font-medium text-zinc-900">{title}</p>
      <p className="max-w-xs text-sm text-zinc-500">{description}</p>
    </div>
  )
}
