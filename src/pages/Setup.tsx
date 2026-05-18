import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { SectionHeader } from '@/components/common/SectionHeader'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { AnimatedPage } from '@/components/common/AnimatedPage'
import {
  createLocation,
  deleteLocation,
  fetchLocations,
} from '@/api/location.api'
import {
  createProperty,
  deleteProperty,
  fetchProperties,
} from '@/api/property.api'
import {
  createRoom,
  createRoomType,
  deleteRoom,
  deleteRoomType,
  fetchRoomTypes,
  fetchRooms,
} from '@/api/room.api'
import { cn } from '@/utils/cn'

export function SetupPage() {
  return (
    <AnimatedPage>
      <div className="pb-24">
        <SectionHeader
          title="Master Setup"
          subtitle="Locations, properties, rooms"
        />
        <div className="space-y-4">
          <CrudSection title="Locations" queryKey="locations" type="locations" />
          <CrudSection title="Properties" queryKey="properties" type="properties" />
          <CrudSection title="Room Types" queryKey="room-types" type="roomTypes" />
          <CrudSection title="Rooms" queryKey="rooms" type="rooms" />
        </div>
      </div>
    </AnimatedPage>
  )
}

type SectionType = 'locations' | 'properties' | 'roomTypes' | 'rooms'

function CrudSection({
  title,
  queryKey,
  type,
}: {
  title: string
  queryKey: string
  type: SectionType
}) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const queryClient = useQueryClient()

  const { data: items, isLoading } = useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      if (type === 'locations') return fetchLocations()
      if (type === 'properties') return fetchProperties()
      if (type === 'roomTypes') return fetchRoomTypes()
      return fetchRooms()
    },
  })

  const invalidate = () => queryClient.invalidateQueries({ queryKey: [queryKey] })

  const createMut = useMutation({
    mutationFn: async () => {
      if (!name.trim()) throw new Error('Name required')
      if (type === 'locations') return createLocation(name)
      if (type === 'properties') return createProperty('loc-1', name)
      if (type === 'roomTypes') return createRoomType(name)
      return createRoom('prop-1', name, 'rt-1')
    },
    onSuccess: () => {
      setName('')
      invalidate()
      toast.success('Added')
    },
    onError: (e: Error) => toast.error(e.message),
  })

  const deleteMut = useMutation({
    mutationFn: async (id: string) => {
      if (type === 'locations') return deleteLocation(id)
      if (type === 'properties') return deleteProperty(id)
      if (type === 'roomTypes') return deleteRoomType(id)
      return deleteRoom(id)
    },
    onSuccess: () => {
      invalidate()
      toast.success('Deleted')
    },
  })

  const list = (items ?? []) as { id: string; name?: string; number?: string }[]

  return (
    <div className="overflow-hidden rounded-2xl border border-white/40 bg-white/95 shadow-premium backdrop-blur-sm">
      <motion.button
        type="button"
        className="flex w-full min-h-[56px] items-center justify-between px-5 py-4 text-left select-none"
        onClick={() => setOpen(!open)}
        whileTap={{ backgroundColor: 'rgba(79, 70, 229, 0.02)' }}
      >
        <span className="font-bold tracking-tight text-zinc-900">{title}</span>
        <ChevronDown
          className={cn('h-5 w-5 text-zinc-400 transition-transform duration-200', open && 'rotate-180 text-indigo-600')}
        />
      </motion.button>
      
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="overflow-hidden"
          >
            <div className="border-t border-zinc-100/50 px-5 pb-5 pt-1">
              <div className="mt-3 flex gap-2">
                <Input
                  placeholder={type === 'rooms' ? 'Room number' : 'Name'}
                  value={name}
                  className="bg-zinc-50/50 border-zinc-200/80 hover:bg-zinc-50 focus:bg-white transition-all text-sm h-11"
                  onChange={(e) => setName(e.target.value)}
                />
                <Button
                  size="icon"
                  className="shadow-md h-11 w-11 shadow-indigo-600/10 active:scale-95 transition-transform"
                  onClick={() => createMut.mutate()}
                  disabled={createMut.isPending}
                >
                  <Plus className="h-5 w-5" />
                </Button>
              </div>
              {isLoading ? (
                <p className="py-4 text-sm text-zinc-400 font-semibold">Loading...</p>
              ) : (
                <ul className="mt-3 divide-y divide-zinc-100/60">
                  {list.map((item) => (
                    <li
                      key={item.id}
                      className="flex min-h-[46px] items-center justify-between py-2.5 text-sm font-semibold text-zinc-700"
                    >
                      <span>
                        {'name' in item && item.name
                          ? item.name
                          : 'number' in item
                            ? `Room ${item.number}`
                            : item.id}
                      </span>
                      <motion.button
                        type="button"
                        onClick={() => deleteMut.mutate(item.id)}
                        whileTap={{ scale: 0.9 }}
                        className="rounded-full p-2 text-rose-600 hover:bg-rose-50/50 transition-colors"
                      >
                        <Trash2 className="h-4.5 w-4.5" />
                      </motion.button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
