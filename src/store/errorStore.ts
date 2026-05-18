import { create } from 'zustand'

interface ErrorInfo {
  title: string
  message: string
}

interface ErrorState {
  error: ErrorInfo | null
  showError: (title: string, message: string) => void
  clearError: () => void
}

export const useErrorStore = create<ErrorState>((set) => ({
  error: null,
  showError: (title, message) => set({ error: { title, message } }),
  clearError: () => set({ error: null }),
}))
