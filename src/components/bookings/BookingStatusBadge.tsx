import type { BookingStatus } from '../../types/booking'
import { getBookingStatusLabel } from '../../utils/bookingStatus'

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  return <span className={`booking-status booking-status--${status}`}>{getBookingStatusLabel(status)}</span>
}

