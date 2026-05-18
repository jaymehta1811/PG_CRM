import { api } from './axios'
import { delay } from '@/utils/delay'
import { mockLocations } from './mocks/data'
import type { Location } from '@/types'

const useMock = import.meta.env.VITE_USE_MOCK === 'true'

export async function fetchLocations(): Promise<Location[]> {
  if (useMock) {
    await delay()
    return [...mockLocations]
  }
  const { data } = await api.get<Location[]>('/locations')
  return data
}

export async function createLocation(name: string): Promise<Location> {
  if (useMock) {
    await delay()
    const loc: Location = { id: `loc-${Date.now()}`, name }
    mockLocations.push(loc)
    return loc
  }
  const { data } = await api.post<Location>('/locations', { name })
  return data
}

export async function updateLocation(id: string, name: string): Promise<Location> {
  if (useMock) {
    await delay()
    const loc = mockLocations.find((l) => l.id === id)
    if (!loc) throw new Error('Location not found')
    loc.name = name
    return loc
  }
  const { data } = await api.put<Location>(`/locations/${id}`, { name })
  return data
}

export async function deleteLocation(id: string): Promise<void> {
  if (useMock) {
    await delay()
    const idx = mockLocations.findIndex((l) => l.id === id)
    if (idx >= 0) mockLocations.splice(idx, 1)
    return
  }
  await api.delete(`/locations/${id}`)
}
