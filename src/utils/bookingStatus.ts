import type { BookingStatus } from '../types/booking'

const labels: Record<BookingStatus, string> = {
  working: 'Working',
  on_the_way: 'On The Way',
  completed: 'Completed',
  cancelled: 'Cancelled',
  disputed: 'Disputed',
}

export function getBookingStatusLabel(status: BookingStatus) {
  return labels[status]
}

export function formatBookingAmount(amount: number) {
  return `Rs. ${amount.toLocaleString('en-US')}`
}

