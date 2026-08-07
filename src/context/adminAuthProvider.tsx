import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { refreshAccessToken } from '../api/axiosClient'
import {
  clearTokens,
  getRefreshToken,
  getStoredAdminProfile,
  setStoredAdminProfile,
} from '../api/tokenStore'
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
  const [isInitializing, setIsInitializing] = useState(true)

  // Runs once on app load: the access token is memory-only and is gone
  // after any reload, but the refresh token survives in localStorage for
  // up to 14 days. Use it to silently restore the session instead of
  // forcing a fresh login every time the tab reloads.
  useEffect(() => {
    let cancelled = false

    async function bootstrapSession() {
      if (!getRefreshToken()) {
        setIsInitializing(false)
        return
      }

      try {
        await refreshAccessToken()
        const storedProfile = getStoredAdminProfile<AdminProfile>()
        if (storedProfile) {
          if (!cancelled) setAdmin(storedProfile)
        } else {
          clearTokens()
        }
      } catch {
        clearTokens()
      } finally {
        if (!cancelled) setIsInitializing(false)
      }
    }

    bootstrapSession()
    return () => {
      cancelled = true
    }
  }, [])

  const signIn = useCallback(async (input: AdminLoginInput) => {
    const sessionUser = await loginAdmin(input)

    const profile: AdminProfile = {
      id: String(sessionUser.id),
      name: sessionUser.fullName,
      email: sessionUser.email,
      phoneNumber: sessionUser.phoneNumber,
      initials: computeInitials(sessionUser.fullName),
      avatarUrl: null,
      notificationCount: 0,
    }

    setStoredAdminProfile(profile)
    setAdmin(profile)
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
      isInitializing,
      signIn,
      signOut,
      changePassword,
      updateProfile,
    }),
    [admin, changePassword, isInitializing, signIn, signOut, updateProfile],
  )

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>
}