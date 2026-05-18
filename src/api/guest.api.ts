import { api } from './axios'
import { delay } from '@/utils/delay'
import { mockGuests } from './mocks/data'
import type { Guest } from '@/types'

const useMock = import.meta.env.VITE_USE_MOCK === 'true'

export type GuestInput = Omit<Guest, 'id'>

export async function fetchGuests(): Promise<Guest[]> {
  if (useMock) {
    await delay()
    return [...mockGuests]
  }
  const { data } = await api.get<Guest[]>('/guests')
  return data
}

export async function createGuest(input: GuestInput): Promise<Guest> {
  if (useMock) {
    await delay()
    const guest: Guest = { id: `g-${Date.now()}`, ...input }
    mockGuests.push(guest)
    return guest
  }
  const { data } = await api.post<Guest>('/guests', input)
  return data
}

export async function updateGuest(
  id: string,
  input: Partial<GuestInput>,
): Promise<Guest> {
  if (useMock) {
    await delay()
    const guest = mockGuests.find((g) => g.id === id)
    if (!guest) throw new Error('Guest not found')
    Object.assign(guest, input)
    return guest
  }
  const { data } = await api.put<Guest>(`/guests/${id}`, input)
  return data
}

export async function deleteGuest(id: string): Promise<void> {
  if (useMock) {
    await delay()
    const idx = mockGuests.findIndex((g) => g.id === id)
    if (idx >= 0) mockGuests.splice(idx, 1)
    return
  }
  await api.delete(`/guests/${id}`)
}
