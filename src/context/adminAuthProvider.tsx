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
import {
  loadAdminProfile,
  updateAdminProfile,
  updateAdminProfilePhoto,
} from '../services/adminProfileService'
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
        // Prefer the authoritative profile from GET /profile/; fall back to the
        // copy cached at login if that request fails (e.g. transient error).
        let profile = getStoredAdminProfile<AdminProfile>()
        try {
          profile = await loadAdminProfile()
          setStoredAdminProfile(profile)
        } catch {
          // keep the stored profile
        }
        if (profile) {
          if (!cancelled) setAdmin(profile)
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

    let profile: AdminProfile = {
      id: String(sessionUser.id),
      name: sessionUser.fullName,
      email: sessionUser.email,
      phoneNumber: sessionUser.phoneNumber,
      initials: computeInitials(sessionUser.fullName),
      avatarUrl: null,
      notificationCount: 0,
    }

    // Enrich with the authoritative profile (includes the avatar, which the
    // login response doesn't carry); fall back to the login-derived profile.
    try {
      profile = await loadAdminProfile()
    } catch {
      // keep the login-derived profile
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

  const updateProfile = useCallback(async (input: AdminProfileUpdateInput) => {
    // A new avatar goes through its own multipart endpoint first, if provided.
    let uploadedPhotoUrl: string | null = null
    if (input.photoFile) {
      uploadedPhotoUrl = await updateAdminProfilePhoto(input.photoFile)
    }

    const updated = await updateAdminProfile({
      fullName: input.name,
      phoneNumber: input.phoneNumber,
    })

    setAdmin((current) => {
      const merged: AdminProfile = {
        ...updated,
        // Prefer the freshly uploaded photo; otherwise keep what the profile
        // response returned, then the current avatar as a last resort.
        avatarUrl: uploadedPhotoUrl ?? updated.avatarUrl ?? current?.avatarUrl ?? null,
        notificationCount: current?.notificationCount ?? updated.notificationCount,
      }
      setStoredAdminProfile(merged)
      return merged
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