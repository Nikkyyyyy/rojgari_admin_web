import type { BookingsTrendPoint } from '../types/reports'

export function computeBookingsTrendInsights(points: BookingsTrendPoint[]) {
  const totalBookings = points.reduce((sum, point) => sum + point.count, 0)

  let peakHour = points[0] ?? null
  let lowestHour = points[0] ?? null

  for (const point of points) {
    if (peakHour && point.count > peakHour.count) peakHour = point
    if (lowestHour && point.count < lowestHour.count) lowestHour = point
  }

  return { totalBookings, peakHour, lowestHour }
}