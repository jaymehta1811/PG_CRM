import { api } from './axios'
import { delay } from '@/utils/delay'
import { mockRoomTypes, mockRooms } from './mocks/data'
import type { Room, RoomType } from '@/types'

const useMock = import.meta.env.VITE_USE_MOCK === 'true'

export async function fetchRoomTypes(): Promise<RoomType[]> {
  if (useMock) {
    await delay()
    return [...mockRoomTypes]
  }
  const { data } = await api.get<RoomType[]>('/room-types')
  return data
}

export async function createRoomType(name: string): Promise<RoomType> {
  if (useMock) {
    await delay()
    const rt: RoomType = { id: `rt-${Date.now()}`, name }
    mockRoomTypes.push(rt)
    return rt
  }
  const { data } = await api.post<RoomType>('/room-types', { name })
  return data
}

export async function deleteRoomType(id: string): Promise<void> {
  if (useMock) {
    await delay()
    const idx = mockRoomTypes.findIndex((r) => r.id === id)
    if (idx >= 0) mockRoomTypes.splice(idx, 1)
    return
  }
  await api.delete(`/room-types/${id}`)
}

export async function fetchRooms(propertyId?: string): Promise<Room[]> {
  if (useMock) {
    await delay()
    return mockRooms.filter((r) => !propertyId || r.propertyId === propertyId)
  }
  const { data } = await api.get<Room[]>('/rooms', { params: { propertyId } })
  return data
}

export async function createRoom(
  propertyId: string,
  number: string,
  roomTypeId: string,
): Promise<Room> {
  if (useMock) {
    await delay()
    const room: Room = {
      id: `room-${Date.now()}`,
      propertyId,
      number,
      roomTypeId,
    }
    mockRooms.push(room)
    return room
  }
  const { data } = await api.post<Room>('/rooms', {
    propertyId,
    number,
    roomTypeId,
  })
  return data
}

export async function deleteRoom(id: string): Promise<void> {
  if (useMock) {
    await delay()
    const idx = mockRooms.findIndex((r) => r.id === id)
    if (idx >= 0) mockRooms.splice(idx, 1)
    return
  }
  await api.delete(`/rooms/${id}`)
}
