export type FormMessageKind = 'error' | 'success' | 'info'

export interface FormMessageState {
  kind: FormMessageKind
  text: string
}

export interface AdminLoginInput {
  email: string
  password: string
  rememberMe: boolean
}

export interface AdminPasswordResetRequestInput {
  email: string
}

export interface AdminResetCodeInput {
  email: string
  code: string
}

export interface AdminResetPasswordInput {
  email: string
  password: string
  confirmPassword: string
}

export interface AdminSignupInput {
  fullName: string
  email: string
  phoneNumber: string
  password: string
  confirmPassword: string
  acceptsTerms: boolean
}

export interface AdminSessionUser {
  id: number
  fullName: string
  phoneNumber: string
  email: string
  role: string
}

export interface AdminCreateResponse {
  message: string
  expiresIn: number
}

export interface AdminVerifyOtpInput {
  phoneNumber: string
  otp: string
}

export interface AdminVerifyOtpResponse {
  message: string
}

export interface AdminChangePasswordInput {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}
