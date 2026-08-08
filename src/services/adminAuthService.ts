import axios, { isAxiosError } from 'axios'
import axiosClient from '../api/axiosClient'
import { setAccessToken, setRefreshToken } from '../api/tokenStore'

// Forgot-password endpoints live under /api/auth/ (not /api/admin/, which
// axiosClient is scoped to) and never require a Bearer token, so they use a
// plain axios call with a full URL - same approach as refreshAccessToken.
const AUTH_API_BASE_URL = import.meta.env.VITE_AUTH_API_BASE_URL

import type {
  AdminLoginInput,
  AdminSessionUser,
  AdminChangePasswordInput,
  AdminPasswordResetRequestInput,
  AdminResetCodeInput,
  AdminResetPasswordInput,
  AdminSignupInput,
  AdminCreateResponse,
  AdminVerifyOtpInput,
  AdminVerifyOtpResponse,
} from '../types/auth'

export class AdminAuthServiceNotImplementedError extends Error {
  constructor(operation: string) {
    super(`${operation} requires an approved Django admin authentication contract.`)
    this.name = 'AdminAuthServiceNotImplementedError'
  }
}

interface AdminLoginApiResponse {
  access: string
  refresh: string
  user: {
    id: number
    full_name: string
    phone_number: string
    email: string
    role: string
  }
}

//loginAdmin function has three jobs: call the backend, store the tokens, and return the user info. It return

export async function loginAdmin(input: AdminLoginInput): Promise<AdminSessionUser> {
  const response = await axiosClient.post<AdminLoginApiResponse>('login/', {
    email: input.email,
    password: input.password,
  })

  const { access, refresh, user } = response.data

  setAccessToken(access)
  setRefreshToken(refresh)

  return {
    id: user.id,
    fullName: user.full_name,
    phoneNumber: user.phone_number,
    email: user.email,
    role: user.role,
  }
}

interface ForgotPasswordApiResponse {
  success: boolean
  message: string
  expires_in: number
}

export interface AdminForgotPasswordResult {
  message: string
  expiresIn: number
}

/** POST /api/auth/forgot-password/ */
export async function requestAdminPasswordReset(
  input: AdminPasswordResetRequestInput,
): Promise<AdminForgotPasswordResult> {
  const response = await axios.post<ForgotPasswordApiResponse>(`${AUTH_API_BASE_URL}forgot-password/`, {
    email: input.email,
  })
  return { message: response.data.message, expiresIn: response.data.expires_in }
}

export class AdminResendOtpCooldownError extends Error {
  remainingSeconds: number

  constructor(message: string, remainingSeconds: number) {
    super(message)
    this.name = 'AdminResendOtpCooldownError'
    this.remainingSeconds = remainingSeconds
  }
}

/** POST /api/auth/forgot-password/resend-otp/ */
export async function resendAdminPasswordResetOtp(
  input: AdminPasswordResetRequestInput,
): Promise<AdminForgotPasswordResult> {
  try {
    const response = await axios.post<ForgotPasswordApiResponse>(
      `${AUTH_API_BASE_URL}forgot-password/resend-otp/`,
      { email: input.email },
    )
    return { message: response.data.message, expiresIn: response.data.expires_in }
  } catch (error) {
    // The "previous OTP still valid" case carries a countdown the caller can
    // surface directly, distinct from every other (plain-message) failure.
    if (isAxiosError(error) && error.response?.status === 400) {
      const data = error.response.data as { message?: string; remaining_seconds?: number }
      if (typeof data.remaining_seconds === 'number') {
        throw new AdminResendOtpCooldownError(
          data.message ?? 'Please wait before requesting another OTP.',
          data.remaining_seconds,
        )
      }
    }
    throw error
  }
}

/** POST /api/auth/forgot-password/verify-otp/ */
export async function verifyAdminResetCode(input: AdminResetCodeInput): Promise<void> {
  await axios.post(`${AUTH_API_BASE_URL}forgot-password/verify-otp/`, {
    email: input.email,
    otp: input.code,
  })
}

export class AdminResetPasswordValidationError extends Error {
  fieldErrors: Record<string, string>

  constructor(fieldErrors: Record<string, string>) {
    super(Object.values(fieldErrors)[0] ?? 'Validation failed.')
    this.name = 'AdminResetPasswordValidationError'
    this.fieldErrors = fieldErrors
  }
}

/**
 * POST /api/auth/reset-password/ - must be called after verifyAdminResetCode
 * succeeds. Errors come in two shapes: DRF field-array errors for
 * confirm_password/new_password (mapped to form fields here), and flat
 * {success, message} errors for stale-flow cases (OTP not verified/expired,
 * no pending request, account not found) - those fall through to the
 * generic extractErrorMessage path instead, since there's no single field
 * to blame for them.
 */
export async function resetAdminPassword(input: AdminResetPasswordInput): Promise<void> {
  try {
    await axios.post(`${AUTH_API_BASE_URL}reset-password/`, {
      email: input.email,
      new_password: input.password,
      confirm_password: input.confirmPassword,
    })
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 400) {
      const data = error.response.data as Record<string, unknown>
      const fieldErrors: Record<string, string> = {}
      for (const [field, value] of Object.entries(data)) {
        if (Array.isArray(value) && typeof value[0] === 'string') {
          fieldErrors[field] = value[0]
        }
      }
      if (Object.keys(fieldErrors).length > 0) {
        throw new AdminResetPasswordValidationError(fieldErrors)
      }
    }
    throw error
  }
}

export class AdminCreateValidationError extends Error {
  fieldErrors: Record<string, string>

  constructor(fieldErrors: Record<string, string>) {
    super(Object.values(fieldErrors)[0] ?? 'Validation failed.')
    this.name = 'AdminCreateValidationError'
    this.fieldErrors = fieldErrors
  }
}

interface AdminCreateApiResponse {
  success: boolean
  message: string
  expires_in?: number
}

export async function createAdmin(input: AdminSignupInput): Promise<AdminCreateResponse> {
  try {
    const response = await axiosClient.post<AdminCreateApiResponse>('create/', {
      full_name: input.fullName,
      phone_number: input.phoneNumber,
      email: input.email,
      password: input.password,
      confirm_password: input.confirmPassword,
    })

    return {
      message: response.data.message,
      expiresIn: response.data.expires_in ?? 0,
    }
  } catch (error) {
    // Duplicate phone/email/pending-registration errors come back as
    // standard DRF field errors, e.g. {"phone_number": ["message"]} - the
    // backend currently only ever reports one field per request (it stops
    // at the first check that fails), but this collects every field the
    // response does contain so the UI is ready if that ever changes.
    if (isAxiosError(error) && error.response?.status === 400) {
      const data = error.response.data as Record<string, unknown>
      const fieldErrors: Record<string, string> = {}
      for (const [field, value] of Object.entries(data)) {
        if (Array.isArray(value) && typeof value[0] === 'string') {
          fieldErrors[field] = value[0]
        }
      }
      if (Object.keys(fieldErrors).length > 0) {
        throw new AdminCreateValidationError(fieldErrors)
      }
    }
    throw error
  }
}

export class AdminChangePasswordValidationError extends Error {
  fieldErrors: Record<string, string>

  constructor(fieldErrors: Record<string, string>) {
    super(Object.values(fieldErrors)[0] ?? 'Validation failed.')
    this.name = 'AdminChangePasswordValidationError'
    this.fieldErrors = fieldErrors
  }
}

/** PATCH /api/admin/change-password/ */
export async function changeAdminPassword(input: AdminChangePasswordInput): Promise<void> {
  try {
    await axiosClient.patch('change-password/', {
      old_password: input.currentPassword,
      new_password: input.newPassword,
      confirm_password: input.confirmPassword,
    })
  } catch (error) {
    // Standard DRF field-error shape: {"old_password": ["Old password is incorrect."]},
    // {"confirm_password": ["Passwords do not match."]}, or {"new_password": [<validator message>]}.
    if (isAxiosError(error) && error.response?.status === 400) {
      const data = error.response.data as Record<string, unknown>
      const fieldErrors: Record<string, string> = {}
      for (const [field, value] of Object.entries(data)) {
        if (Array.isArray(value) && typeof value[0] === 'string') {
          fieldErrors[field] = value[0]
        }
      }
      if (Object.keys(fieldErrors).length > 0) {
        throw new AdminChangePasswordValidationError(fieldErrors)
      }
    }
    throw error
  }
}

export async function verifyAdminOtp(
  input: AdminVerifyOtpInput,
): Promise<AdminVerifyOtpResponse> {
  const response = await axiosClient.post<AdminVerifyOtpResponse>('verify-otp/', {
    phone_number: input.phoneNumber,
    otp: input.otp,
  })

  return response.data
}
