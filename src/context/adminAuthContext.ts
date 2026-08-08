import { createContext } from 'react'
import type { AdminProfile, AdminProfileUpdateInput } from '../types/admin'
import type { AdminChangePasswordInput, AdminLoginInput } from '../types/auth'

export interface AdminAuthContextValue {
  admin: AdminProfile | null
  isAuthenticated: boolean
  isInitializing: boolean
  signIn: (input: AdminLoginInput) => Promise<void>
  signOut: () => void
  changePassword: (input: AdminChangePasswordInput) => Promise<void>
  updateProfile: (input: AdminProfileUpdateInput) => Promise<void>
}

export const AdminAuthContext = createContext<AdminAuthContextValue | null>(null)