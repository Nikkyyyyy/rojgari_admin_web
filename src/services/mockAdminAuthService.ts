import { mockAdminCredentials } from '../mocks/adminAuthMockData'
import type { AdminLoginInput } from '../types/auth'

// FRONTEND DEMO ONLY:
// This helper compares the submitted values with local mock credentials.
// It makes no request, creates no token, and stores no session.
// Remove it when the approved Django authentication flow is integrated.
export function matchesMockAdminCredentials(
  input: AdminLoginInput,
  expectedPassword = mockAdminCredentials.password,
): boolean {
  return (
    input.email.trim().toLowerCase() === mockAdminCredentials.email.toLowerCase() &&
    input.password === expectedPassword
  )
}
