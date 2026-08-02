import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { MdClose, MdEmail, MdLocationOn, MdPhone } from 'react-icons/md'
import type { BookingListItem, BookingMedia } from '../../types/booking'
import { formatBookingAmount } from '../../utils/bookingStatus'
import { CategoryIcon } from '../../utils/categoryIconResolver'
import { BookingStatusBadge } from './BookingStatusBadge'
import { BookingTimeline } from './BookingTimeline'

interface BookingDetailDrawerProps {
  booking: BookingListItem
  onClose: () => void
  onPreviewMedia: (media: BookingMedia) => void
}

const focusable = 'button:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])'

export function BookingDetailDrawer({ booking, onClose, onPreviewMedia }: BookingDetailDrawerProps) {
  const titleId = useId()
  const drawerRef = useRef<HTMLElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); onClose(); return }
      if (event.key !== 'Tab' || !drawerRef.current) return
      const items = Array.from(drawerRef.current.querySelectorAll<HTMLElement>(focusable))
      if (!items.length) return
      if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1)?.focus() }
      else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0].focus() }
    }
    document.addEventListener('keydown', keydown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', keydown)
      requestAnimationFrame(() => previous?.focus())
    }
  }, [onClose])

  return createPortal(
    <div className="booking-drawer-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <aside ref={drawerRef} className="booking-detail-drawer" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <header className="booking-drawer-header"><div><span>Booking Details</span><strong id={titleId}>{booking.id}</strong></div><button ref={closeRef} type="button" onClick={onClose} aria-label="Close booking details"><MdClose aria-hidden="true" /></button></header>
        <div className="booking-drawer-content">
          <section className="booking-detail-hero"><span className={`booking-category booking-category--${booking.category.iconKey}`}><span><CategoryIcon iconKey={booking.category.iconKey} /></span>{booking.category.name}</span><BookingStatusBadge status={booking.status} /><strong>{formatBookingAmount(booking.amount)}</strong></section>

          <section className="booking-detail-section"><h3>Booking Summary</h3><dl className="booking-detail-grid"><div><dt>Booking ID</dt><dd>{booking.id}</dd></div><div><dt>Current Status</dt><dd><BookingStatusBadge status={booking.status} /></dd></div><div><dt>Booking Date</dt><dd>{booking.bookingDateLabel}</dd></div><div><dt>Scheduled Time</dt><dd>{booking.scheduledTime}</dd></div><div><dt>Category</dt><dd>{booking.category.name}</dd></div><div><dt>Amount</dt><dd>{formatBookingAmount(booking.amount)}</dd></div></dl></section>

          <section className="booking-detail-section"><h3>Customer Details</h3><div className="booking-contact-card"><span className="booking-avatar">{booking.customer.initials}</span><div><strong>{booking.customer.name}</strong><span><MdPhone aria-hidden="true" /> {booking.customer.phone}</span><span><MdEmail aria-hidden="true" /> {booking.customer.email}</span></div></div></section>
          <section className="booking-detail-section"><h3>Worker Details</h3><div className="booking-contact-card"><span className="booking-avatar">{booking.worker.initials}</span><div><strong>{booking.worker.name}</strong><span><MdPhone aria-hidden="true" /> {booking.worker.phone}</span><span><MdEmail aria-hidden="true" /> {booking.worker.email}</span></div></div></section>

          <section className="booking-detail-section"><h3>Service Information</h3><p>{booking.serviceDescription}</p><p className="booking-location"><MdLocationOn aria-hidden="true" /> {booking.location}</p></section>

          <section className="booking-detail-section"><h3>Attached Images</h3><div className="booking-media-grid">{booking.media.map((media) => <button key={media.id} type="button" onClick={() => onPreviewMedia(media)} aria-label={`Preview ${media.label}`}><img src={media.src} alt="" /><span>{media.label}</span></button>)}</div></section>
          <section className="booking-detail-section"><h3>Booking Timeline</h3><BookingTimeline steps={booking.timeline} /></section>
          <section className="booking-detail-section"><h3>Mock Notes</h3><p>{booking.notes}</p></section>
        </div>
      </aside>
    </div>,
    document.body,
  )
}

