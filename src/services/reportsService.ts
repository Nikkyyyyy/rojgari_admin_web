import axiosClient from '../api/axiosClient'
import type { BookingsTrendApiPoint, BookingsTrendPoint } from '../types/reports'

interface BookingsTrendApiResponse {
  bookings_trend_24h: BookingsTrendApiPoint[]
}

interface ActiveUsersApiResponse {
  active_users: number
}

function formatHourLabel(isoHour: string): string {
  return new Date(isoHour).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })
}

let cachedBookingsTrend: BookingsTrendPoint[] | null = null

export function getCachedBookingsTrend(): BookingsTrendPoint[] | null {
  return cachedBookingsTrend
}

export async function getBookingsTrend(): Promise<BookingsTrendPoint[]> {
  const response = await axiosClient.get<BookingsTrendApiResponse>('reports/bookings-trend/')

  const trend = response.data.bookings_trend_24h.map((point) => ({
    label: formatHourLabel(point.hour),
    count: point.count,
  }))

  cachedBookingsTrend = trend
  return trend
}

export async function getActiveUsers(): Promise<number> {
  const response = await axiosClient.get<ActiveUsersApiResponse>('reports/active-users/')
  return response.data.active_users
}