import type { BookingsTrendApiPoint } from '../types/reports'

// FRONTEND MOCK DATA:
// This file supports UI development only.
// Replace usage through the reports service layer once the backend
// reports endpoints are wired in.

function buildMockBookingsTrend(): BookingsTrendApiPoint[] {
  const now = new Date()
  now.setMinutes(0, 0, 0)

  const points: BookingsTrendApiPoint[] = []
  for (let i = 23; i >= 0; i -= 1) {
    const hour = new Date(now.getTime() - i * 60 * 60 * 1000)
    const wave = 4 + 3 * Math.sin(i / 2.5)
    const count = Math.max(0, Math.round(wave + (i % 5)))
    points.push({ hour: hour.toISOString(), count })
  }
  return points
}

export const mockBookingsTrend24h: BookingsTrendApiPoint[] = buildMockBookingsTrend()

export const mockActiveUsers = 47

// Short client-side polling history preview - see ActiveUsersPanel.
export const mockActiveUsersHistory: number[] = [31, 34, 33, 38, 41, 39, 44, 42, 47]