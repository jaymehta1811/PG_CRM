import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { batchUpdateTenantStatus } from '@/api/transaction.api'
import type { TenantStatusUpdate } from '@/types'

export function useBatchUpdate() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (updates: TenantStatusUpdate[]) =>
      batchUpdateTenantStatus(updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tenants'] })
      toast.success('Changes saved')
    },
    onError: (err: Error) => toast.error(err.message),
  })
}
