import * as React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SlidersHorizontal, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { RentStatus, TenantFilters } from '@/types'

interface BottomFilterSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  filters: TenantFilters
  onApply: (filters: TenantFilters) => void
  roomTypes?: string[]
}

export function BottomFilterSheet({
  open,
  onOpenChange,
  filters,
  onApply,
  roomTypes = ['Single', 'Double', 'Triple'],
}: BottomFilterSheetProps) {
  const [local, setLocal] = React.useState<TenantFilters>(filters)

  React.useEffect(() => {
    if (open) setLocal(filters)
  }, [open, filters])

  return (
    <>
      <Button
        variant="outline"
        className="w-full"
        onClick={() => onOpenChange(true)}
      >
        <SlidersHorizontal className="h-4 w-4" />
        Filters
      </Button>
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40"
              onClick={() => onOpenChange(false)}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="fixed inset-x-0 bottom-0 z-50 max-h-[85dvh] overflow-y-auto rounded-t-3xl bg-white p-5 pb-8 shadow-xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold">Filters</h3>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <Label>Room Type</Label>
                  <select
                    className="mt-1.5 flex h-12 w-full rounded-xl border border-zinc-200 bg-white px-3 text-base"
                    value={local.roomType ?? ''}
                    onChange={(e) =>
                      setLocal((f) => ({
                        ...f,
                        roomType: e.target.value || undefined,
                      }))
                    }
                  >
                    <option value="">All</option>
                    {roomTypes.map((rt) => (
                      <option key={rt} value={rt}>
                        {rt}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label>Payment Status</Label>
                  <select
                    className="mt-1.5 flex h-12 w-full rounded-xl border border-zinc-200 bg-white px-3 text-base"
                    value={local.paymentStatus ?? 'all'}
                    onChange={(e) =>
                      setLocal((f) => ({
                        ...f,
                        paymentStatus: e.target.value as RentStatus | 'all',
                      }))
                    }
                  >
                    <option value="all">All</option>
                    <option value="paid">Paid</option>
                    <option value="pending">Pending</option>
                    <option value="overdue">Overdue</option>
                  </select>
                </div>
                <div>
                  <Label>Room Number</Label>
                  <Input
                    className="mt-1.5"
                    placeholder="e.g. 101"
                    value={local.roomNumber ?? ''}
                    onChange={(e) =>
                      setLocal((f) => ({
                        ...f,
                        roomNumber: e.target.value || undefined,
                      }))
                    }
                  />
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    setLocal({})
                    onApply({})
                    onOpenChange(false)
                  }}
                >
                  Clear
                </Button>
                <Button
                  className="flex-1"
                  onClick={() => {
                    onApply(local)
                    onOpenChange(false)
                  }}
                >
                  Apply
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
