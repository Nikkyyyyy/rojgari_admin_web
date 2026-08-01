import type {
  AdminLoginInput,
  AdminPasswordResetRequestInput,
  AdminResetCodeInput,
  AdminResetPasswordInput,
  AdminSignupInput,
} from '../types/auth'

export class AdminAuthServiceNotImplementedError extends Error {
  constructor(operation: string) {
    super(`${operation} requires an approved Django admin authentication contract.`)
    this.name = 'AdminAuthServiceNotImplementedError'
  }
}

// BACKEND INTEGRATION TODO:
// Replace these typed placeholders only after the backend team approves admin
// authentication endpoints, request/response types, and the security strategy.
// Keep endpoint URLs and transport mapping in this service instead of pages.
// These functions deliberately make no HTTP requests and are not called by the UI.
export async function loginAdmin(input: AdminLoginInput): Promise<never> {
  void input
  throw new AdminAuthServiceNotImplementedError('Admin login')
}

export async function requestAdminPasswordReset(
  input: AdminPasswordResetRequestInput,
): Promise<never> {
  void input
  throw new AdminAuthServiceNotImplementedError('Admin password recovery')
}

export async function verifyAdminResetCode(
  input: AdminResetCodeInput,
): Promise<never> {
  void input
  throw new AdminAuthServiceNotImplementedError('Admin reset-code verification')
}

export async function resetAdminPassword(
  input: AdminResetPasswordInput,
): Promise<never> {
  void input
  throw new AdminAuthServiceNotImplementedError('Admin password reset')
}

export async function createAdmin(input: AdminSignupInput): Promise<never> {
  void input
  throw new AdminAuthServiceNotImplementedError('Restricted admin creation')
}
