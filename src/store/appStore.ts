import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { TenantFilters } from '@/types'

interface AppState {
  selectedLocationId: string | null
  selectedPropertyId: string | null
  filters: TenantFilters
  setLocation: (id: string | null) => void
  setProperty: (id: string | null) => void
  setFilters: (filters: TenantFilters) => void
  resetSelection: () => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      selectedLocationId: null,
      selectedPropertyId: null,
      filters: {},
      setLocation: (id) =>
        set({ selectedLocationId: id, selectedPropertyId: null }),
      setProperty: (id) => set({ selectedPropertyId: id }),
      setFilters: (filters) => set({ filters }),
      resetSelection: () =>
        set({
          selectedLocationId: null,
          selectedPropertyId: null,
          filters: {},
        }),
    }),
    {
      name: 'pg-app',
      partialize: (s) => ({
        selectedLocationId: s.selectedLocationId,
        selectedPropertyId: s.selectedPropertyId,
        filters: s.filters,
      }),
    },
  ),
)
