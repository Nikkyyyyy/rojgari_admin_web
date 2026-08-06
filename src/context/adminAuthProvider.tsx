import { useCallback, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { clearTokens } from '../api/tokenStore'
import { loginAdmin } from '../services/adminAuthService'
import type { AdminProfile, AdminProfileUpdateInput } from '../types/admin'
import type { AdminLoginInput } from '../types/auth'
import { AdminAuthContext } from './adminAuthContext'

function computeInitials(fullName: string): string {
  return fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
}

interface AdminAuthProviderProps {
  children: ReactNode
}

export function AdminAuthProvider({ children }: AdminAuthProviderProps) {
  const [admin, setAdmin] = useState<AdminProfile | null>(null)

  const signIn = useCallback(async (input: AdminLoginInput) => {
    const sessionUser = await loginAdmin(input)

    setAdmin({
      id: String(sessionUser.id),
      name: sessionUser.fullName,
      email: sessionUser.email,
      phoneNumber: sessionUser.phoneNumber,
      initials: computeInitials(sessionUser.fullName),
      avatarUrl: null,
      notificationCount: 0,
    })
  }, [])

  const signOut = useCallback(() => {
    clearTokens()
    setAdmin(null)
  }, [])

  const changePassword = useCallback((currentPassword: string, newPassword: string) => {
    void currentPassword
    void newPassword
    return false // no backend endpoint yet
  }, [])

  const updateProfile = useCallback((input: AdminProfileUpdateInput) => {
    setAdmin((current) => {
      if (!current) return current
      return { ...current, ...input, initials: computeInitials(input.name) || current.initials }
    })
  }, [])

  const value = useMemo(
    () => ({
      admin,
      isAuthenticated: admin !== null,
      signIn,
      signOut,
      changePassword,
      updateProfile,
    }),
    [admin, changePassword, signIn, signOut, updateProfile],
  )

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>
}