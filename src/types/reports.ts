export interface BookingsTrendApiPoint {
  hour: string
  count: number
}

export interface BookingsTrendPoint {
  label: string
  count: number
}

export interface BookingsTrendInsights {
  totalBookings: number
  peakHour: { label: string; count: number } | null
  lowestHour: { label: string; count: number } | null
}