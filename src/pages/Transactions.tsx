import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { LocationPropertyFlow } from '@/components/common/LocationPropertyFlow'
import { SectionHeader } from '@/components/common/SectionHeader'
import { EmptyState } from '@/components/common/EmptyState'
import { StickyFooterAction } from '@/components/common/StickyFooterAction'
import { MobileDataTable } from '@/components/tables/MobileDataTable'
import { CardSkeleton } from '@/components/loaders/CardSkeleton'
import { useTenants } from '@/features/home/useTenants'
import { useBatchUpdate } from '@/features/transactions/useBatchUpdate'
import { useAppStore } from '@/store/appStore'
import { AnimatedPage } from '@/components/common/AnimatedPage'
import type { RentStatus } from '@/types'

type FlowStep = 'location' | 'property' | 'table'

export function TransactionsPage() {
  const { selectedPropertyId } = useAppStore()
  const [step, setStep] = useState<FlowStep>(
    selectedPropertyId ? 'table' : 'location',
  )
  const { data: tenants, isLoading } = useTenants(selectedPropertyId, {})
  const batchUpdate = useBatchUpdate()

  const [pendingStatus, setPendingStatus] = useState<Record<string, RentStatus>>({})
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    if (tenants) {
      const initial: Record<string, RentStatus> = {}
      tenants.forEach((t) => {
        initial[t.id] = t.rentStatus
      })
      setPendingStatus(initial)
    }
  }, [tenants])

  const hasChanges = useMemo(() => {
    if (!tenants) return false
    return tenants.some((t) => (pendingStatus[t.id] ?? t.rentStatus) !== t.rentStatus)
  }, [tenants, pendingStatus])

  const flowStep =
    step === 'table' ? 'done' : step === 'property' ? 'property' : 'location'

  if (step !== 'table') {
    return (
      <LocationPropertyFlow
        step={flowStep}
        onStepChange={(s) => {
          if (s === 'done') setStep('table')
          else setStep(s)
        }}
      />
    )
  }

  const handleToggle = (tenantId: string, paid: boolean) => {
    setPendingStatus((prev) => ({
      ...prev,
      [tenantId]: paid ? 'paid' : 'pending',
    }))
  }

  const handleSave = () => {
    if (!tenants) return
    const updates = tenants
      .filter((t) => (pendingStatus[t.id] ?? t.rentStatus) !== t.rentStatus)
      .map((t) => ({
        tenantId: t.id,
        rentStatus: pendingStatus[t.id] ?? t.rentStatus,
      }))
    if (!updates.length) return
    batchUpdate.mutate(updates)
  }

  const handleSelectAll = (selected: boolean) => {
    if (!tenants) return
    setSelectedIds(
      selected ? new Set(tenants.map((t) => t.id)) : new Set(),
    )
  }

  return (
    <AnimatedPage>
      <div className="pb-24">
        <SectionHeader
          title="Update Rent"
          subtitle="Batch save changes"
          action={
            <motion.button
              type="button"
              className="rounded-full bg-indigo-50 border border-indigo-100/40 px-3 py-1.5 text-xs font-bold text-indigo-600 transition-colors hover:bg-indigo-100/80 active:scale-95"
              whileTap={{ scale: 0.95 }}
              onClick={() => setStep('location')}
            >
              Change
            </motion.button>
          }
        />
        {isLoading ? (
          <CardSkeleton count={5} />
        ) : !tenants?.length ? (
          <EmptyState />
        ) : (
          <MobileDataTable
            tenants={tenants}
            pendingStatus={pendingStatus}
            selectedIds={selectedIds}
            onToggleStatus={handleToggle}
            onSelect={(id, sel) => {
              setSelectedIds((prev) => {
                const next = new Set(prev)
                if (sel) next.add(id)
                else next.delete(id)
                return next
              })
            }}
            onSelectAll={handleSelectAll}
          />
        )}
        <div className="h-24" />
        {hasChanges && (
          <StickyFooterAction
            label="Save Changes"
            onClick={handleSave}
            loading={batchUpdate.isPending}
          />
        )}
      </div>
    </AnimatedPage>
  )
}
