import axios from "axios"
import type { AxiosError, InternalAxiosRequestConfig } from "axios"
import { clearTokens, getAccessToken, getRefreshToken, setAccessToken } from "./tokenStore"
import { notifySessionExpired } from "./sessionExpiry"

//axios.create() returns an object that already has methods like
// .get(), .post(), .put(), .delete(), etc.
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
})

axiosClient.interceptors.request.use((config) => {
  const accessToken = getAccessToken()
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`
  }
  return config
})

// Tracks a refresh call that is currently in flight, so that multiple
// requests failing with 401 at the same time trigger only one refresh
// call instead of one each.
let refreshPromise: Promise<string> | null = null

export async function refreshAccessToken(): Promise<string> {
  const refreshToken = getRefreshToken()
  if (!refreshToken) {
    throw new Error("No refresh token available.")
  }

  // Plain axios, not axiosClient - this call must not go through our own
  // interceptors, or a failed refresh could recursively trigger itself.
  const response = await axios.post<{ access: string }>(
    import.meta.env.VITE_REFRESH_TOKEN_URL,
    { refresh: refreshToken },
  )

  const newAccessToken = response.data.access
  setAccessToken(newAccessToken)
  return newAccessToken
}

interface RetriableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean
}

axiosClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetriableRequestConfig | undefined

    const shouldAttemptRefresh =
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      Boolean(originalRequest.headers?.Authorization)

    if (!shouldAttemptRefresh) {
      throw error
    }

    originalRequest._retry = true

    try {
      if (!refreshPromise) {
        refreshPromise = refreshAccessToken().finally(() => {
          refreshPromise = null
        })
      }
      const newAccessToken = await refreshPromise

      originalRequest.headers.Authorization = `Bearer ${newAccessToken}`
      return axiosClient(originalRequest)
    } catch (refreshError) {
      clearTokens()
      notifySessionExpired()
      throw refreshError
    }
  },
)

export default axiosClient