import { MdVisibility } from 'react-icons/md'
import type { BookingListItem } from '../../types/booking'
import { CategoryIcon } from '../../utils/categoryIconResolver'
import { BookingActionsMenu } from './BookingActionsMenu'
import { BookingStatusBadge } from './BookingStatusBadge'

interface BookingsTableProps {
  bookings: BookingListItem[]
  openMenuId: string | null
  onToggleMenu: (id: string) => void
  onCloseMenu: () => void
  onView: (booking: BookingListItem) => void
  onCopy: (booking: BookingListItem) => void
  onPrint: (booking: BookingListItem) => void
  onOpenPerson: (booking: BookingListItem, kind: 'worker' | 'customer') => void
}

function PersonCell({ person }: { person: BookingListItem['customer'] | null }) {
  if (!person) {
    return (
      <span className="booking-person booking-person--unassigned">
        <span className="booking-avatar">--</span>
        <span><strong>Unassigned</strong><small>No worker yet</small></span>
      </span>
    )
  }
  return <span className="booking-person"><span className="booking-avatar">{person.initials}</span><span><strong>{person.name}</strong><small>{person.phone}</small></span></span>
}

export function BookingsTable(props: BookingsTableProps) {
  const actionProps = (booking: BookingListItem) => ({
    booking,
    open: props.openMenuId === booking.id,
    onToggle: () => props.onToggleMenu(booking.id),
    onClose: props.onCloseMenu,
    onView: () => props.onView(booking),
    onCopy: () => props.onCopy(booking),
    onPrint: () => props.onPrint(booking),
    onOpenPerson: (kind: 'worker' | 'customer') => props.onOpenPerson(booking, kind),
  })

  if (!props.bookings.length) return <div className="bookings-empty" role="status"><strong>No bookings found</strong><span>Try changing or clearing the current filters.</span></div>

  return (
    <>
      <div className="bookings-table-scroll" tabIndex={0} aria-label="Bookings table">
        <table className="bookings-table">
          <thead><tr><th scope="col">Booking ID</th><th scope="col">Customer</th><th scope="col">Worker</th><th scope="col">Category</th><th scope="col">Date &amp; Time</th><th scope="col">Status</th><th scope="col">Actions</th></tr></thead>
          <tbody>{props.bookings.map((booking) => (
            <tr key={booking.id}>
              <td><button type="button" className="booking-id-button" onClick={() => props.onView(booking)}>#{booking.id}</button></td>
              <td><PersonCell person={booking.customer} /></td>
              <td><PersonCell person={booking.worker} /></td>
              <td><span className={`booking-category booking-category--${booking.category.iconKey}`}><span><CategoryIcon iconKey={booking.category.iconKey} /></span>{booking.category.name}</span></td>
              <td><span className="booking-date"><strong>{booking.bookingDateLabel}</strong><small>{booking.scheduledTime}</small></span></td>
              <td><BookingStatusBadge status={booking.status} /></td>
              <td><span className="booking-row-actions"><button type="button" className="booking-icon-button" onClick={() => props.onView(booking)} aria-label={`View booking ${booking.id}`}><MdVisibility aria-hidden="true" /></button><BookingActionsMenu {...actionProps(booking)} /></span></td>
            </tr>
          ))}</tbody>
        </table>
      </div>

      <div className="booking-mobile-list" aria-label="Bookings">
        {props.bookings.map((booking) => (
          <article className="booking-mobile-card" key={booking.id}>
            <header><div><button type="button" className="booking-id-button" onClick={() => props.onView(booking)}>#{booking.id}</button><span className={`booking-category booking-category--${booking.category.iconKey}`}><span><CategoryIcon iconKey={booking.category.iconKey} /></span>{booking.category.name}</span></div><BookingActionsMenu {...actionProps(booking)} /></header>
            <div className="booking-mobile-people"><PersonCell person={booking.customer} /><PersonCell person={booking.worker} /></div>
            <dl><div><dt>Date &amp; Time</dt><dd>{booking.bookingDateLabel}, {booking.scheduledTime}</dd></div><div><dt>Status</dt><dd><BookingStatusBadge status={booking.status} /></dd></div></dl>
            <button type="button" className="dashboard-outline-action" onClick={() => props.onView(booking)}><MdVisibility aria-hidden="true" /> View Details</button>
          </article>
        ))}
      </div>
    </>
  )
}
