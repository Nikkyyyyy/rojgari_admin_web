import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { AdminDataStatePanel } from '../components/layout/AdminDataStatePanel'
import { useAdminAuth } from '../hooks/useAdminAuth'

export function AdminRoute() {
  const { isAuthenticated, isInitializing } = useAdminAuth()
  const location = useLocation()

  if (isInitializing) {
    return <AdminDataStatePanel state="loading" resourceName="your session" />
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}