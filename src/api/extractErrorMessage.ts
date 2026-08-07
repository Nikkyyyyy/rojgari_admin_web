import { isAxiosError } from 'axios'

export function extractErrorMessage(
  error: unknown,
  fallbackMessage = 'Something went wrong. Please try again.',
): string {
  if (isAxiosError(error)) {
    const data = error.response?.data as Record<string, unknown> | undefined
    if (data) {
      if (typeof data.detail === 'string') return data.detail
      if (typeof data.message === 'string') return data.message

      // Standard DRF validation error shape: {"field_name": ["message"]}
      for (const value of Object.values(data)) {
        if (Array.isArray(value) && typeof value[0] === 'string') {
          return value[0]
        }
      }
    }
  }
  return fallbackMessage
}
