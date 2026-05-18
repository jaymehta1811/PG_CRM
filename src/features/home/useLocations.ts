import { useQuery } from '@tanstack/react-query'
import { fetchLocations } from '@/api/location.api'

export function useLocations() {
  return useQuery({
    queryKey: ['locations'],
    queryFn: fetchLocations,
  })
}
