import axiosClient from '../api/axiosClient'
import { setAccessToken, setRefreshToken } from '../api/tokenStore'

import type {
  AdminLoginInput,
  AdminSessionUser,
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

interface AdminCreateApiResponse {
  message: string
  expires_in: number
}

export async function createAdmin(input: AdminSignupInput): Promise<AdminCreateResponse> {
  const response = await axiosClient.post<AdminCreateApiResponse>('create/', {
    full_name: input.fullName,
    phone_number: input.phoneNumber,
    email: input.email,
    password: input.password,
    confirm_password: input.confirmPassword,
  })

  return {
    message: response.data.message,
    expiresIn: response.data.expires_in,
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
