import type { BookingStatus } from '../types/booking'

const labels: Record<BookingStatus, string> = {
  working: 'Working',
  on_the_way: 'On The Way',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

export function getBookingStatusLabel(status: BookingStatus) {
  return labels[status]
}
