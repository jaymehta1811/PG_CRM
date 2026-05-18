import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Pencil, Trash2, X } from 'lucide-react'
import dayjs from 'dayjs'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { SectionHeader } from '@/components/common/SectionHeader'
import { EmptyState } from '@/components/common/EmptyState'
import { CardSkeleton } from '@/components/loaders/CardSkeleton'
import { Stepper } from '@/components/stepper/Stepper'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { guestSchema, type GuestFormValues } from '@/schemas/guest.schema'
import { useGuests, useGuestMutations } from '@/features/guests/useGuests'
import { useLocations } from '@/features/home/useLocations'
import { useProperties } from '@/features/home/useProperties'
import { AnimatedPage } from '@/components/common/AnimatedPage'
import type { Guest } from '@/types'

const STEPS = [
  { id: 'loc', label: 'Location' },
  { id: 'room', label: 'Room' },
  { id: 'info', label: 'Guest' },
]

export function GuestsPage() {
  const { data: guests, isLoading } = useGuests()
  const { create, update, remove } = useGuestMutations()
  const [sheetOpen, setSheetOpen] = useState(false)
  const [editing, setEditing] = useState<Guest | null>(null)
  const [formStep, setFormStep] = useState(0)

  const openCreate = () => {
    setEditing(null)
    setFormStep(0)
    setSheetOpen(true)
  }

  const openEdit = (guest: Guest) => {
    setEditing(guest)
    setFormStep(0)
    setSheetOpen(true)
  }

  return (
    <AnimatedPage>
      <div className="relative min-h-[calc(100vh-140px)]">
        <SectionHeader title="Guests" subtitle="Onboarding & room moves" />
        
        {isLoading ? (
          <CardSkeleton />
        ) : !guests?.length ? (
          <EmptyState title="No guests yet" description="Tap + to add a guest." />
        ) : (
          <motion.ul 
            className="space-y-4 pb-24"
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.08 }
              }
            }}
          >
            <AnimatePresence mode="popLayout">
              {guests.map((guest) => (
                <motion.li
                  key={guest.id}
                  variants={{
                    hidden: { opacity: 0, y: 15, scale: 0.98 },
                    show: { opacity: 1, y: 0, scale: 1 }
                  }}
                  transition={{ type: 'spring', damping: 22, stiffness: 260 }}
                  layout
                  className="rounded-2xl border border-white/40 bg-white/90 p-5 shadow-premium backdrop-blur-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <h3 className="font-bold text-zinc-900 tracking-tight">{guest.name}</h3>
                      <p className="text-xs font-semibold text-zinc-500">{guest.phone}</p>
                      <p className="text-sm font-semibold text-zinc-600 bg-zinc-50 border border-zinc-100/50 inline-block px-2.5 py-0.5 rounded-lg mt-1">
                        Room {guest.roomNumber} · {guest.roomType}
                      </p>
                      <p className="text-[10px] text-zinc-400 font-medium pt-1">
                        Onboarded {dayjs(guest.onboardDate).format('DD MMM YYYY')}
                      </p>
                    </div>
                    
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        guest.status === 'active'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100/50'
                          : 'bg-zinc-100 text-zinc-600 border border-zinc-200/50'
                      }`}
                    >
                      {guest.status}
                    </span>
                  </div>
                  
                  <div className="mt-4 flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 shadow-sm border-zinc-200 hover:border-zinc-300"
                      onClick={() => openEdit(guest)}
                    >
                      <Pencil className="h-4 w-4 text-zinc-500" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 text-rose-600 border-zinc-200 hover:border-rose-200 hover:bg-rose-50/50"
                      onClick={() => remove.mutate(guest.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
        
        {/* Elastic Spring floating action button */}
        <motion.button
          type="button"
          onClick={openCreate}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          className="fixed bottom-[calc(84px+env(safe-area-inset-bottom))] right-4 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 glow-primary outline-none focus:outline-none transition-shadow duration-300"
          aria-label="Add guest"
        >
          <Plus className="h-6 w-6" />
        </motion.button>
      </div>
      <GuestFormSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        editing={editing}
        step={formStep}
        onStepChange={setFormStep}
        onSubmit={(values) => {
          if (editing) {
            update.mutate({ id: editing.id, input: values })
          } else {
            create.mutate(values)
          }
          setSheetOpen(false)
        }}
      />
    </AnimatedPage>
  )
}

function GuestFormSheet({
  open,
  onClose,
  editing,
  step,
  onStepChange,
  onSubmit,
}: {
  open: boolean
  onClose: () => void
  editing: Guest | null
  step: number
  onStepChange: (n: number) => void
  onSubmit: (values: GuestFormValues) => void
}) {
  const { data: locations } = useLocations()
  const form = useForm<GuestFormValues>({
    resolver: zodResolver(guestSchema),
    defaultValues: editing
      ? {
          locationId: editing.locationId,
          propertyId: editing.propertyId,
          roomNumber: editing.roomNumber,
          roomType: editing.roomType,
          name: editing.name,
          phone: editing.phone,
          onboardDate: editing.onboardDate,
          status: editing.status,
        }
      : {
          locationId: '',
          propertyId: '',
          roomNumber: '',
          roomType: 'Single',
          name: '',
          phone: '',
          onboardDate: dayjs().format('YYYY-MM-DD'),
          status: 'active',
        },
  })
  const locationId = form.watch('locationId')
  const { data: properties } = useProperties(locationId || null)

  const next = async () => {
    const fields: (keyof GuestFormValues)[][] = [
      ['locationId', 'propertyId'],
      ['roomNumber', 'roomType'],
      ['name', 'phone', 'onboardDate'],
    ]
    const valid = await form.trigger(fields[step])
    if (valid) onStepChange(Math.min(step + 1, 2))
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/45 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-x-0 bottom-0 z-50 max-h-[85dvh] overflow-y-auto rounded-t-[32px] border-t border-white/20 bg-white/95 p-6 pb-8 shadow-2xl backdrop-blur-md"
            initial={{ y: '100%' }}
            animate={{ 
              y: 0,
              transition: { type: 'spring', damping: 26, stiffness: 240 }
            }}
            exit={{ 
              y: '100%',
              transition: { duration: 0.2, ease: 'easeIn' }
            }}
          >
            {/* Grab handle for sheet */}
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-zinc-200" />

            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-extrabold tracking-tight text-zinc-900">
                {editing ? 'Edit Guest Details' : 'Onboard New Guest'}
              </h3>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100/80 text-zinc-400 hover:bg-zinc-200 hover:text-zinc-700 transition-colors"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
            
            <Stepper steps={STEPS} currentStep={step} className="mb-6" />
            
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4"
            >
              {step === 0 && (
                <motion.div 
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="space-y-1.5">
                    <Label className="text-zinc-700 font-bold text-xs uppercase tracking-wider">Location</Label>
                    <select
                      className="flex h-12 w-full rounded-xl border border-zinc-200/80 bg-zinc-50/50 hover:bg-zinc-50 px-4 text-sm font-medium text-zinc-950 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200"
                      {...form.register('locationId')}
                    >
                      <option value="">Select Location</option>
                      {locations?.map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-zinc-700 font-bold text-xs uppercase tracking-wider">Property</Label>
                    <select
                      className="flex h-12 w-full rounded-xl border border-zinc-200/80 bg-zinc-50/50 hover:bg-zinc-50 px-4 text-sm font-medium text-zinc-950 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200"
                      {...form.register('propertyId')}
                    >
                      <option value="">Select Property</option>
                      {properties?.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </motion.div>
              )}
              {step === 1 && (
                <motion.div 
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="space-y-1.5">
                    <Label className="text-zinc-700 font-bold text-xs uppercase tracking-wider">Room Number</Label>
                    <Input 
                      className="border-zinc-200/80 bg-zinc-50/50 hover:bg-zinc-50 focus:bg-white transition-all" 
                      placeholder="e.g. 101"
                      {...form.register('roomNumber')} 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-zinc-700 font-bold text-xs uppercase tracking-wider">Room Type</Label>
                    <select
                      className="flex h-12 w-full rounded-xl border border-zinc-200/80 bg-zinc-50/50 hover:bg-zinc-50 px-4 text-sm font-medium text-zinc-950 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200"
                      {...form.register('roomType')}
                    >
                      <option value="Single">Single</option>
                      <option value="Double">Double</option>
                      <option value="Triple">Triple</option>
                    </select>
                  </div>
                </motion.div>
              )}
              {step === 2 && (
                <motion.div 
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="space-y-1.5">
                    <Label className="text-zinc-700 font-bold text-xs uppercase tracking-wider">Name</Label>
                    <Input 
                      className="border-zinc-200/80 bg-zinc-50/50 hover:bg-zinc-50 focus:bg-white transition-all" 
                      placeholder="Guest full name"
                      {...form.register('name')} 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-zinc-700 font-bold text-xs uppercase tracking-wider">Phone</Label>
                    <Input 
                      className="border-zinc-200/80 bg-zinc-50/50 hover:bg-zinc-50 focus:bg-white transition-all" 
                      placeholder="10-digit number"
                      {...form.register('phone')} 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-zinc-700 font-bold text-xs uppercase tracking-wider">Onboard Date</Label>
                    <Input
                      type="date"
                      className="border-zinc-200/80 bg-zinc-50/50 hover:bg-zinc-50 focus:bg-white transition-all"
                      {...form.register('onboardDate')}
                    />
                  </div>
                </motion.div>
              )}
              
              <div className="flex gap-3 pt-3">
                {step > 0 && (
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 shadow-sm border-zinc-200 text-zinc-700 active:scale-98 transition-transform"
                    onClick={() => onStepChange(step - 1)}
                  >
                    Back
                  </Button>
                )}
                {step < 2 ? (
                  <Button 
                    type="button" 
                    className="flex-1 shadow-lg shadow-indigo-600/10 active:scale-98 transition-all" 
                    onClick={next}
                  >
                    Next
                  </Button>
                ) : (
                  <Button 
                    type="submit" 
                    className="flex-1 shadow-lg shadow-indigo-600/15 active:scale-98 transition-all"
                  >
                    Save Guest
                  </Button>
                )}
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
