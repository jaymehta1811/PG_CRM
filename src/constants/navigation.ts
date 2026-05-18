import { Home, RefreshCw, Users, Settings } from 'lucide-react'
import { ROUTES } from './routes'

export const BOTTOM_NAV = [
  { label: 'Home', path: ROUTES.HOME, icon: Home },
  { label: 'Update', path: ROUTES.UPDATE, icon: RefreshCw },
  { label: 'Guests', path: ROUTES.GUESTS, icon: Users },
  { label: 'Setup', path: ROUTES.SETUP, icon: Settings },
] as const
