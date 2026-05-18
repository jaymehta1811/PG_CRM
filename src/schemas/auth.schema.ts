import { z } from 'zod'

export const loginSchema = z.object({
  identifier: z.string().min(1, 'Email or phone is required'),
  password: z.string().min(4, 'Password must be at least 4 characters'),
  remember: z.boolean(),
})

export type LoginFormValues = z.infer<typeof loginSchema>
