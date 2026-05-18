import { cn } from '@/utils/cn'
import type { RentStatus } from '@/types'

const styles: Record<RentStatus, string> = {
  paid: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  pending: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  overdue: 'bg-rose-50 text-rose-700 ring-rose-600/20',
}

const labels: Record<RentStatus, string> = {
  paid: 'Paid',
  pending: 'Pending',
  overdue: 'Overdue',
}

export function StatusBadge({ status }: { status: RentStatus }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
        styles[status],
      )}
    >
      {labels[status]}
    </span>
  )
}
