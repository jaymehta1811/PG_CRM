import { useQuery } from '@tanstack/react-query'
import { fetchProperties } from '@/api/property.api'

export function useProperties(locationId: string | null) {
  return useQuery({
    queryKey: ['properties', locationId],
    queryFn: () => fetchProperties(locationId!),
    enabled: !!locationId,
  })
}
