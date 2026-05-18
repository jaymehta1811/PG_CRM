export type RentStatus = 'paid' | 'pending' | 'overdue'

export interface User {
  id: string
  name: string
  email: string
  phone?: string
}

export interface Location {
  id: string
  name: string
}

export interface Property {
  id: string
  locationId: string
  name: string
}

export interface RoomType {
  id: string
  name: string
}

export interface Room {
  id: string
  propertyId: string
  number: string
  roomTypeId: string
}

export interface Tenant {
  id: string
  propertyId: string
  name: string
  phone: string
  roomNumber: string
  roomType: string
  rentStatus: RentStatus
  dueDate: string
}

export interface Guest {
  id: string
  locationId: string
  propertyId: string
  name: string
  phone: string
  roomNumber: string
  roomType: string
  onboardDate: string
  status: 'active' | 'inactive'
}

export interface TenantFilters {
  roomType?: string
  paymentStatus?: RentStatus | 'all'
  roomNumber?: string
  search?: string
}

export interface TenantStatusUpdate {
  tenantId: string
  rentStatus: RentStatus
}

export interface LoginPayload {
  identifier: string
  password: string
  remember: boolean
}

export interface LoginResponse {
  token: string
  user: User
}
