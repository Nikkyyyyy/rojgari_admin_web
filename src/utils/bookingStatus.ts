import type { BookingStatus } from '../types/booking'

const labels: Record<BookingStatus, string> = {
  active: 'Active',
  assigned: 'Assigned',
  working: 'Working',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

export function getBookingStatusLabel(status: BookingStatus) {
  return labels[status]
}
