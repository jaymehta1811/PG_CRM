import { api } from './axios'
import { delay } from '@/utils/delay'
import { mockProperties } from './mocks/data'
import type { Property } from '@/types'

const useMock = import.meta.env.VITE_USE_MOCK === 'true'

export async function fetchProperties(locationId?: string): Promise<Property[]> {
  if (useMock) {
    await delay()
    return mockProperties.filter(
      (p) => !locationId || p.locationId === locationId,
    )
  }
  const { data } = await api.get<Property[]>('/properties', {
    params: { locationId },
  })
  return data
}

export async function createProperty(
  locationId: string,
  name: string,
): Promise<Property> {
  if (useMock) {
    await delay()
    const prop: Property = {
      id: `prop-${Date.now()}`,
      locationId,
      name,
    }
    mockProperties.push(prop)
    return prop
  }
  const { data } = await api.post<Property>('/properties', { locationId, name })
  return data
}

export async function updateProperty(
  id: string,
  name: string,
): Promise<Property> {
  if (useMock) {
    await delay()
    const prop = mockProperties.find((p) => p.id === id)
    if (!prop) throw new Error('Property not found')
    prop.name = name
    return prop
  }
  const { data } = await api.put<Property>(`/properties/${id}`, { name })
  return data
}

export async function deleteProperty(id: string): Promise<void> {
  if (useMock) {
    await delay()
    const idx = mockProperties.findIndex((p) => p.id === id)
    if (idx >= 0) mockProperties.splice(idx, 1)
    return
  }
  await api.delete(`/properties/${id}`)
}
