import type {
  Guest,
  Location,
  Property,
  Room,
  RoomType,
  Tenant,
} from '@/types'

export const mockLocations: Location[] = [
  { id: 'loc-1', name: 'Ahmedabad PG' },
  { id: 'loc-2', name: 'Surat PG' },
  { id: 'loc-3', name: 'Vadodara PG' },
]

export const mockProperties: Property[] = [
  { id: 'prop-1', locationId: 'loc-1', name: 'Shanti Residency' },
  { id: 'prop-2', locationId: 'loc-1', name: 'River View PG' },
  { id: 'prop-3', locationId: 'loc-2', name: 'Green Heights' },
  { id: 'prop-4', locationId: 'loc-3', name: 'City Stay PG' },
]

export const mockRoomTypes: RoomType[] = [
  { id: 'rt-1', name: 'Single' },
  { id: 'rt-2', name: 'Double' },
  { id: 'rt-3', name: 'Triple' },
]

export const mockRooms: Room[] = [
  { id: 'room-1', propertyId: 'prop-1', number: '101', roomTypeId: 'rt-1' },
  { id: 'room-2', propertyId: 'prop-1', number: '102', roomTypeId: 'rt-2' },
  { id: 'room-3', propertyId: 'prop-2', number: '201', roomTypeId: 'rt-1' },
]

export const mockTenants: Tenant[] = [
  {
    id: 't-1',
    propertyId: 'prop-1',
    name: 'Rahul Sharma',
    phone: '9876543210',
    roomNumber: '101',
    roomType: 'Single',
    rentStatus: 'paid',
    dueDate: '2026-05-01',
  },
  {
    id: 't-2',
    propertyId: 'prop-1',
    name: 'Priya Patel',
    phone: '9876543211',
    roomNumber: '102',
    roomType: 'Double',
    rentStatus: 'pending',
    dueDate: '2026-05-05',
  },
  {
    id: 't-3',
    propertyId: 'prop-1',
    name: 'Amit Kumar',
    phone: '9876543212',
    roomNumber: '103',
    roomType: 'Single',
    rentStatus: 'overdue',
    dueDate: '2026-04-28',
  },
  {
    id: 't-4',
    propertyId: 'prop-2',
    name: 'Neha Singh',
    phone: '9876543213',
    roomNumber: '201',
    roomType: 'Single',
    rentStatus: 'paid',
    dueDate: '2026-05-01',
  },
]

export const mockGuests: Guest[] = [
  {
    id: 'g-1',
    locationId: 'loc-1',
    propertyId: 'prop-1',
    name: 'Vikram Mehta',
    phone: '9123456780',
    roomNumber: '104',
    roomType: 'Single',
    onboardDate: '2026-04-10',
    status: 'active',
  },
  {
    id: 'g-2',
    locationId: 'loc-1',
    propertyId: 'prop-2',
    name: 'Sneha Desai',
    phone: '9123456781',
    roomNumber: '202',
    roomType: 'Double',
    onboardDate: '2026-04-15',
    status: 'active',
  },
]
