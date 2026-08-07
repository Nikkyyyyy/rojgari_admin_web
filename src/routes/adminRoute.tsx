import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAdminAuth } from '../hooks/useAdminAuth'

export function AdminRoute() {
  const { isAuthenticated, isInitializing } = useAdminAuth()
  const location = useLocation()

  if (isInitializing) {
    return null
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}