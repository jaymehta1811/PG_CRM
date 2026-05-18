import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  createGuest,
  deleteGuest,
  fetchGuests,
  updateGuest,
  type GuestInput,
} from '@/api/guest.api'

export function useGuests() {
  return useQuery({
    queryKey: ['guests'],
    queryFn: fetchGuests,
  })
}

export function useGuestMutations() {
  const queryClient = useQueryClient()

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['guests'] })

  const create = useMutation({
    mutationFn: (input: GuestInput) => createGuest(input),
    onSuccess: () => {
      invalidate()
      toast.success('Guest added')
    },
    onError: (e: Error) => toast.error(e.message),
  })

  const update = useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<GuestInput> }) =>
      updateGuest(id, input),
    onSuccess: () => {
      invalidate()
      toast.success('Guest updated')
    },
    onError: (e: Error) => toast.error(e.message),
  })

  const remove = useMutation({
    mutationFn: deleteGuest,
    onSuccess: () => {
      invalidate()
      toast.success('Guest removed')
    },
    onError: (e: Error) => toast.error(e.message),
  })

  return { create, update, remove }
}
