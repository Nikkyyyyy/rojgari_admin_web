import { Navigate, Route, Routes } from 'react-router-dom'
import { AdminLayout } from '../components/layout/AdminLayout'
import { AdminForgotPasswordPage } from '../pages/auth/AdminForgotPasswordPage'
import { AdminLoginPage } from '../pages/auth/AdminLoginPage'
import { AdminResetPasswordPage } from '../pages/auth/AdminResetPasswordPage'
import { AdminSignupPage } from '../pages/auth/AdminSignupPage'
import { AdminVerifyResetCodePage } from '../pages/auth/AdminVerifyResetCodePage'
import { BookingsPage } from '../pages/bookings/BookingsPage'
import { CategoriesPage } from '../pages/categories/CategoriesPage'
import { DashboardPage } from '../pages/dashboard/DashboardPage'
import { ReportsPage } from '../pages/reports/ReportsPage'
import { SettingsPage } from '../pages/settings/SettingsPage'
import { WorkerVerificationPage } from '../pages/workerVerification/WorkerVerificationPage'
import { WorkersPage } from '../pages/workers/WorkersPage'
import { MockAdminRoute } from './MockAdminRoute'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<AdminLoginPage />} />
      <Route path="/forgot-password" element={<AdminForgotPasswordPage />} />
      <Route path="/verify-reset-code" element={<AdminVerifyResetCodePage />} />
      <Route path="/reset-password" element={<AdminResetPasswordPage />} />

      {/* BACKEND INTEGRATION TODO:
          Replace this in-memory demo route grouping with real admin route protection
          after the Django backend provides the approved authentication flow.

          Future integration should:
          1. Check whether an admin session is valid.
          2. Confirm the authenticated user's admin role.
          3. Load the admin's permissions.
          4. Redirect unauthorized users to /login.
          5. Preserve the requested destination where appropriate.
          6. Avoid trusting frontend-only role checks for authorization.

          Frontend permission checks improve user experience only.
          The Django backend must authorize every protected request,
          regardless of whether the corresponding button or route
          is visible in the React interface. */}
      <Route element={<MockAdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/worker-verification" element={<WorkerVerificationPage />} />
          <Route path="/workers" element={<WorkersPage />} />
          <Route path="/bookings" element={<BookingsPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/signup" element={<AdminSignupPage />} />
          <Route path="/profile" element={<Navigate to="/dashboard" replace />} />
          <Route path="/change-password" element={<Navigate to="/dashboard" replace />} />
          <Route path="/notification-settings" element={<Navigate to="/dashboard" replace />} />
          <Route path="/activity-logs" element={<Navigate to="/dashboard" replace />} />
          <Route path="/help-support" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
