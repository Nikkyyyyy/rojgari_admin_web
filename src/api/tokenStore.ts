const REFRESH_TOKEN_STORAGE_KEY = "admin_refresh_token"
const ADMIN_PROFILE_STORAGE_KEY = "admin_profile"

// let means the value can change.
let accessToken: string | null = null

export function getAccessToken(): string | null {
  return accessToken
}

export function setAccessToken(token: string | null): void {
  accessToken = token
}

export function getRefreshToken(): string | null {
  return localStorage.getItem(REFRESH_TOKEN_STORAGE_KEY)
}

export function setRefreshToken(token: string | null): void {
  if (token) {
    localStorage.setItem(REFRESH_TOKEN_STORAGE_KEY, token)
  } else {
    localStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY)
  }
}

// Persisted alongside the refresh token so a silent refresh on app
// startup can restore the admin's profile without a /me endpoint.
export function getStoredAdminProfile<T>(): T | null {
  const raw = localStorage.getItem(ADMIN_PROFILE_STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

export function setStoredAdminProfile(profile: unknown | null): void {
  if (profile) {
    localStorage.setItem(ADMIN_PROFILE_STORAGE_KEY, JSON.stringify(profile))
  } else {
    localStorage.removeItem(ADMIN_PROFILE_STORAGE_KEY)
  }
}

export function clearTokens(): void {
  setAccessToken(null)
  setRefreshToken(null)
  setStoredAdminProfile(null)
}