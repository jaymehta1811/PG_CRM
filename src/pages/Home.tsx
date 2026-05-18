import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import { LocationPropertyFlow } from '@/components/common/LocationPropertyFlow'
import { SearchInput } from '@/components/common/SearchInput'
import { SectionHeader } from '@/components/common/SectionHeader'
import { EmptyState } from '@/components/common/EmptyState'
import { TenantCard } from '@/components/cards/TenantCard'
import { BottomFilterSheet } from '@/components/filters/BottomFilterSheet'
import { CardSkeleton } from '@/components/loaders/CardSkeleton'
import { useTenants } from '@/features/home/useTenants'
import { usePullToRefresh } from '@/hooks/usePullToRefresh'
import { useAppStore } from '@/store/appStore'
import { ROUTES } from '@/constants/routes'
import { AnimatedPage } from '@/components/common/AnimatedPage'

type FlowStep = 'location' | 'property' | 'tenants'

export function HomePage() {
  const navigate = useNavigate()
  const { selectedPropertyId, filters, setFilters } = useAppStore()
  const [step, setStep] = useState<FlowStep>(
    selectedPropertyId ? 'tenants' : 'location',
  )
  const [filterOpen, setFilterOpen] = useState(false)
  const [search, setSearch] = useState(filters.search ?? '')

  const mergedFilters = { ...filters, search: search || undefined }
  const { data: tenants, isLoading, refetch, isFetching } = useTenants(
    selectedPropertyId,
    mergedFilters,
  )

  const { refreshing, onTouchStart, onTouchEnd } = usePullToRefresh(async () => {
    await refetch()
  })

  const flowStep =
    step === 'tenants' ? 'done' : step === 'property' ? 'property' : 'location'

  if (step !== 'tenants') {
    return (
      <LocationPropertyFlow
        step={flowStep}
        onStepChange={(s) => {
          if (s === 'done') setStep('tenants')
          else setStep(s)
        }}
      />
    )
  }

  return (
    <AnimatedPage>
      <div onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} className="min-h-[calc(100vh-140px)]">
        {/* Sleek dynamic pull-to-refresh spinner indicator */}
        <AnimatePresence>
          {refreshing && (
            <motion.div 
              className="flex justify-center py-2"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
            >
              <div className="flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-100/50 px-3 py-1 text-[11px] font-bold tracking-wider text-indigo-600 uppercase">
                <span className="h-2 w-2 animate-ping rounded-full bg-indigo-600" />
                Updating Records...
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <SectionHeader
          title="Tenants"
          subtitle="Monitor rent status"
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

        <div className="mb-5 space-y-3">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search name, room, phone..."
          />
          <BottomFilterSheet
            open={filterOpen}
            onOpenChange={setFilterOpen}
            filters={filters}
            onApply={setFilters}
          />
        </div>

        {isLoading || isFetching ? (
          <CardSkeleton count={4} />
        ) : !tenants?.length ? (
          <EmptyState title="No tenants" description="Adjust filters or property." />
        ) : (
          <motion.div 
            className="space-y-4 pb-24"
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.08
                }
              }
            }}
          >
            <AnimatePresence mode="popLayout">
              {tenants.map((tenant) => (
                <motion.div
                  key={tenant.id}
                  variants={{
                    hidden: { opacity: 0, y: 15, scale: 0.98 },
                    show: { opacity: 1, y: 0, scale: 1 }
                  }}
                  transition={{ type: 'spring', damping: 22, stiffness: 260 }}
                  layout
                >
                  <TenantCard
                    tenant={tenant}
                    onCall={() => window.open(`tel:${tenant.phone}`)}
                    onView={() => toast.info(`${tenant.name} — Room ${tenant.roomNumber}`)}
                    onUpdateStatus={() => navigate(ROUTES.UPDATE)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </AnimatedPage>
  )
}
