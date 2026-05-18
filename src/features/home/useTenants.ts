import { useQuery } from '@tanstack/react-query'
import { fetchTenants } from '@/api/transaction.api'
import type { TenantFilters } from '@/types'

export function useTenants(propertyId: string | null, filters: TenantFilters) {
  return useQuery({
    queryKey: ['tenants', propertyId, filters],
    queryFn: () => fetchTenants(propertyId!, filters),
    enabled: !!propertyId,
  })
}
