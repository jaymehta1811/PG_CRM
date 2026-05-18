import { api } from './axios'
import { delay } from '@/utils/delay'
import type { LoginPayload, LoginResponse } from '@/types'

const useMock = import.meta.env.VITE_USE_MOCK === 'true'

export async function loginApi(payload: LoginPayload): Promise<LoginResponse> {
  if (useMock) {
    await delay(600)
    if (!payload.identifier || payload.password.length < 4) {
      throw new Error('Invalid credentials')
    }
    return {
      token: 'mock-jwt-token',
      user: {
        id: 'u-1',
        name: 'PG Owner',
        email: payload.identifier.includes('@')
          ? payload.identifier
          : 'owner@pg.com',
        phone: payload.identifier.includes('@') ? undefined : payload.identifier,
      },
    }
  }
  const { data } = await api.post<LoginResponse>('/auth/login', payload)
  return data
}
