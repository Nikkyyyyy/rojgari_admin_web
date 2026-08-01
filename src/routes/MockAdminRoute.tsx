import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useMockAdminAuth } from '../hooks/useMockAdminAuth'

export function MockAdminRoute() {
  const { isAuthenticated } = useMockAdminAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}

