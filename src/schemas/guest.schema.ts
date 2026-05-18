import { z } from 'zod'

export const guestSchema = z.object({
  locationId: z.string().min(1, 'Select location'),
  propertyId: z.string().min(1, 'Select property'),
  roomNumber: z.string().min(1, 'Room number required'),
  roomType: z.string().min(1, 'Room type required'),
  name: z.string().min(2, 'Name required'),
  phone: z.string().min(10, 'Valid phone required'),
  onboardDate: z.string().min(1, 'Date required'),
  status: z.enum(['active', 'inactive']),
})

export type GuestFormValues = z.infer<typeof guestSchema>
