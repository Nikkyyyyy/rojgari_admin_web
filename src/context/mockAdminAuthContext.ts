import { createContext } from 'react'
import type { AdminProfile, AdminProfileUpdateInput } from '../types/admin'
import type { AdminLoginInput } from '../types/auth'

export interface MockAdminAuthContextValue {
  admin: AdminProfile | null
  isAuthenticated: boolean
  demoPassword: string
  signIn: (input: AdminLoginInput) => boolean
  signOut: () => void
  changePassword: (currentPassword: string, newPassword: string) => boolean
  updateProfile: (input: AdminProfileUpdateInput) => void
}

export const MockAdminAuthContext = createContext<MockAdminAuthContextValue | null>(null)
