import { useCallback, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { mockAdminCredentials } from '../mocks/adminAuthMockData'
import { mockAdminProfile } from '../mocks/adminMockData'
import { matchesMockAdminCredentials } from '../services/mockAdminAuthService'
import type { AdminProfile, AdminProfileUpdateInput } from '../types/admin'
import type { AdminLoginInput } from '../types/auth'
import { MockAdminAuthContext } from './mockAdminAuthContext'

interface MockAdminAuthProviderProps {
  children: ReactNode
}

export function MockAdminAuthProvider({ children }: MockAdminAuthProviderProps) {
  const [admin, setAdmin] = useState<AdminProfile | null>(null)
  const [demoPassword, setDemoPassword] = useState(mockAdminCredentials.password)

  const signIn = useCallback(
    (input: AdminLoginInput) => {
      const credentialsMatch = matchesMockAdminCredentials(input, demoPassword)
      setAdmin(credentialsMatch ? mockAdminProfile : null)
      return credentialsMatch
    },
    [demoPassword],
  )

  const signOut = useCallback(() => {
    setAdmin(null)
  }, [])

  const changePassword = useCallback(
    (currentPassword: string, newPassword: string) => {
      if (currentPassword !== demoPassword) return false
      setDemoPassword(newPassword)
      return true
    },
    [demoPassword],
  )

  const updateProfile = useCallback((input: AdminProfileUpdateInput) => {
    setAdmin((current) => {
      if (!current) return current
      const initials = input.name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join('')

      return { ...current, ...input, initials: initials || current.initials }
    })
  }, [])

  const value = useMemo(
    () => ({
      admin,
      isAuthenticated: admin !== null,
      demoPassword,
      signIn,
      signOut,
      changePassword,
      updateProfile,
    }),
    [admin, changePassword, demoPassword, signIn, signOut, updateProfile],
  )

  return <MockAdminAuthContext.Provider value={value}>{children}</MockAdminAuthContext.Provider>
}
