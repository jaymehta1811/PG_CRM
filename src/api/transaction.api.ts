import { api } from './axios'
import { delay } from '@/utils/delay'
import { mockTenants } from './mocks/data'
import type { Tenant, TenantFilters, TenantStatusUpdate } from '@/types'

const useMock = import.meta.env.VITE_USE_MOCK === 'true'

function filterTenants(
  tenants: Tenant[],
  propertyId: string,
  filters?: TenantFilters,
): Tenant[] {
  return tenants
    .filter((t) => t.propertyId === propertyId)
    .filter((t) => {
      if (!filters) return true
      if (filters.roomType && t.roomType !== filters.roomType) return false
      if (
        filters.paymentStatus &&
        filters.paymentStatus !== 'all' &&
        t.rentStatus !== filters.paymentStatus
      )
        return false
      if (filters.roomNumber && !t.roomNumber.includes(filters.roomNumber))
        return false
      if (filters.search) {
        const q = filters.search.toLowerCase()
        return (
          t.name.toLowerCase().includes(q) ||
          t.phone.includes(q) ||
          t.roomNumber.includes(q)
        )
      }
      return true
    })
}

export async function fetchTenants(
  propertyId: string,
  filters?: TenantFilters,
): Promise<Tenant[]> {
  if (useMock) {
    await delay()
    return filterTenants([...mockTenants], propertyId, filters)
  }
  const { data } = await api.get<Tenant[]>('/tenants', {
    params: { propertyId, ...filters },
  })
  return data
}

export async function batchUpdateTenantStatus(
  updates: TenantStatusUpdate[],
): Promise<void> {
  if (useMock) {
    await delay(500)
    updates.forEach(({ tenantId, rentStatus }) => {
      const tenant = mockTenants.find((t) => t.id === tenantId)
      if (tenant) tenant.rentStatus = rentStatus
    })
    return
  }
  await api.patch('/tenants/batch-status', { updates })
}
