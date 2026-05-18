import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { getToken } from '@/utils/storage'
import { ROUTES } from '@/constants/routes'
import { useAuthStore } from '@/store/authStore'

export function ProtectedRoute() {
  const location = useLocation()
  const user = useAuthStore((s) => s.user)
  const token = getToken()

  if (!token || !user) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />
  }

  return <Outlet />
}
