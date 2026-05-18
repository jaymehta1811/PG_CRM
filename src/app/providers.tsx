import { QueryClient, QueryClientProvider, QueryCache, MutationCache } from '@tanstack/react-query'
import { Toaster } from 'sonner'
import { ErrorModal } from '@/components/common/ErrorModal'
import { useErrorStore } from '@/store/errorStore'

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      // Avoid showing modal for background refetches unless explicit
      if (query.state.data === undefined) {
        useErrorStore.getState().showError('Data Loading Error', error.message)
      }
    },
  }),
  mutationCache: new MutationCache({
    onError: (error) => {
      useErrorStore.getState().showError('Action Failed', error.message)
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster position="top-center" richColors closeButton />
      <ErrorModal />
    </QueryClientProvider>
  )
}
