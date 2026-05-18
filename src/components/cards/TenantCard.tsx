import { motion } from 'framer-motion'
import dayjs from 'dayjs'
import { Phone, Eye, RefreshCw } from 'lucide-react'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Button } from '@/components/ui/button'
import type { Tenant } from '@/types'

interface TenantCardProps {
  tenant: Tenant
  onCall?: () => void
  onView?: () => void
  onUpdateStatus?: () => void
}

export function TenantCard({
  tenant,
  onCall,
  onView,
  onUpdateStatus,
}: TenantCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[24px] border border-white/40 bg-white/90 p-5 shadow-premium backdrop-blur-sm hover:shadow-premium-hover transition-all duration-300"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-0.5">
          <h3 className="text-base font-extrabold tracking-tight text-zinc-900">{tenant.name}</h3>
          <p className="text-xs font-semibold text-zinc-500">
            Room {tenant.roomNumber} · {tenant.roomType}
          </p>
        </div>
        <StatusBadge status={tenant.rentStatus} />
      </div>
      
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-semibold text-zinc-500">
        <span className="bg-indigo-50/50 text-indigo-700 px-2.5 py-1 rounded-lg border border-indigo-100/50">
          Due {dayjs(tenant.dueDate).format('DD MMM YYYY')}
        </span>
        <span className="bg-zinc-50 text-zinc-600 px-2.5 py-1 rounded-lg border border-zinc-100/50">
          {tenant.phone}
        </span>
      </div>
      
      <div className="mt-5 flex gap-2">
        <Button variant="outline" size="sm" className="flex-1 shadow-sm border-zinc-200" onClick={onCall}>
          <Phone className="h-3.5 w-3.5 text-zinc-500" />
          Call
        </Button>
        <Button variant="outline" size="sm" className="flex-1 shadow-sm border-zinc-200" onClick={onView}>
          <Eye className="h-3.5 w-3.5 text-zinc-500" />
          Detail
        </Button>
        <Button variant="secondary" size="sm" className="flex-1 border-indigo-100/30 bg-indigo-50 text-indigo-700 hover:bg-indigo-100/50 hover:text-indigo-800" onClick={onUpdateStatus}>
          <RefreshCw className="h-3.5 w-3.5" />
          Status
        </Button>
      </div>
    </motion.div>
  )
}
