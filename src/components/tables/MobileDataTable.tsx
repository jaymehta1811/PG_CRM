import { motion, AnimatePresence } from 'framer-motion'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Switch } from '@/components/ui/switch'
import { Checkbox } from '@/components/ui/checkbox'
import type { RentStatus, Tenant } from '@/types'

interface MobileDataTableProps {
  tenants: Tenant[]
  pendingStatus: Record<string, RentStatus>
  selectedIds: Set<string>
  onToggleStatus: (tenantId: string, paid: boolean) => void
  onSelect: (tenantId: string, selected: boolean) => void
  onSelectAll: (selected: boolean) => void
}

export function MobileDataTable({
  tenants,
  pendingStatus,
  selectedIds,
  onToggleStatus,
  onSelect,
  onSelectAll,
}: MobileDataTableProps) {
  const allSelected =
    tenants.length > 0 && tenants.every((t) => selectedIds.has(t.id))

  return (
    <div className="overflow-hidden rounded-[24px] border border-white/40 bg-white/90 shadow-premium backdrop-blur-sm">
      <div className="flex items-center gap-3 border-b border-zinc-100/50 bg-zinc-50/50 px-5 py-3.5 text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">
        <Checkbox checked={allSelected} onCheckedChange={onSelectAll} />
        <span className="flex-1">Name</span>
        <span className="w-16 text-center">Room</span>
        <span className="w-14 text-center">Paid</span>
      </div>
      
      <motion.ul 
        className="divide-y divide-zinc-100/60"
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.05 }
          }
        }}
      >
        <AnimatePresence mode="popLayout">
          {tenants.map((tenant) => {
            const status = pendingStatus[tenant.id] ?? tenant.rentStatus
            const isPaid = status === 'paid'
            return (
              <motion.li
                key={tenant.id}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0 }
                }}
                transition={{ type: 'spring', damping: 20, stiffness: 220 }}
                layout
                className="flex items-center gap-3 px-5 py-4 min-h-[64px] hover:bg-zinc-50/30 transition-colors"
              >
                <Checkbox
                  checked={selectedIds.has(tenant.id)}
                  onCheckedChange={(c) => onSelect(tenant.id, c)}
                />
                <div className="min-w-0 flex-1 space-y-0.5">
                  <p className="truncate font-bold text-sm text-zinc-900 tracking-tight">{tenant.name}</p>
                  <StatusBadge status={status} />
                </div>
                <span className="w-16 text-center text-sm font-bold text-zinc-600">
                  {tenant.roomNumber}
                </span>
                <div className="flex w-14 justify-center">
                  <Switch
                    checked={isPaid}
                    onCheckedChange={(paid) => onToggleStatus(tenant.id, paid)}
                  />
                </div>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </motion.ul>
    </div>
  )
}
