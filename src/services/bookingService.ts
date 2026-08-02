import type { BookingFiltersState, BookingListItem } from '../types/booking'

// BACKEND INTEGRATION TODO:
// Replace the frontend mock collection with approved backend contracts for:
// - Booking List API and server pagination
// - Booking Detail API
// - Booking Timeline API
// - Booking Media API
// - server-side filtering and date ranges
//
// Keep request URLs, credentials, pagination mapping, filtering parameters,
// response validation, and error mapping inside this service layer.
// Do not connect visual components directly to backend URLs.

function notImplemented(operation: string): never {
  throw new Error(`${operation} is not implemented. Backend integration is pending.`)
}

export async function getBookings(_filters: BookingFiltersState, _page: number): Promise<BookingListItem[]> {
  void _filters
  void _page
  return notImplemented('Booking list loading')
}

export async function getBookingDetail(_bookingId: string): Promise<BookingListItem> {
  void _bookingId
  return notImplemented('Booking detail loading')
}

export async function getBookingTimeline(_bookingId: string) {
  void _bookingId
  return notImplemented('Booking timeline loading')
}

export async function getBookingMedia(_bookingId: string) {
  void _bookingId
  return notImplemented('Booking media loading')
}
