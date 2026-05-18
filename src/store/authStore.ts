import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/types'
import { clearToken, getToken } from '@/utils/storage'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  setAuth: (user: User) => void
  logout: () => void
  hydrate: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      setAuth: (user) => set({ user, isAuthenticated: true }),
      logout: () => {
        clearToken()
        set({ user: null, isAuthenticated: false })
      },
      hydrate: () => {
        const token = getToken()
        set((s) => ({ isAuthenticated: !!token && !!s.user }))
      },
    }),
    {
      name: 'pg-auth',
      partialize: (s) => ({ user: s.user }),
      onRehydrateStorage: () => (state) => {
        if (state?.user && getToken()) {
          state.isAuthenticated = true
        }
      },
    },
  ),
)
