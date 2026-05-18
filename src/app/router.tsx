import { createBrowserRouter, Navigate } from 'react-router-dom'
import { ProtectedRoute } from '@/components/common/ProtectedRoute'
import { ErrorBoundary } from '@/components/common/ErrorBoundary'
import { AuthLayout } from '@/layouts/AuthLayout'
import { AppLayout } from '@/layouts/AppLayout'
import { LoginPage } from '@/pages/Login'
import { HomePage } from '@/pages/Home'
import { TransactionsPage } from '@/pages/Transactions'
import { GuestsPage } from '@/pages/Guests'
import { SetupPage } from '@/pages/Setup'
import { ROUTES } from '@/constants/routes'
import { getToken } from '@/utils/storage'

export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [{ path: ROUTES.LOGIN, element: <LoginPage /> }],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: ROUTES.HOME, element: <HomePage /> },
          { path: ROUTES.UPDATE, element: <TransactionsPage /> },
          { path: ROUTES.GUESTS, element: <GuestsPage /> },
          { path: ROUTES.SETUP, element: <SetupPage /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])
