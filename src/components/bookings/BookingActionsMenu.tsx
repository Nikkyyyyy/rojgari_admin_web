import { useEffect, useRef } from 'react'
import { MdContentCopy, MdDownload, MdMoreVert, MdPersonOutline, MdPrint, MdVisibility } from 'react-icons/md'
import type { BookingListItem } from '../../types/booking'

interface BookingActionsMenuProps {
  booking: BookingListItem
  open: boolean
  onToggle: () => void
  onClose: () => void
  onView: () => void
  onCopy: () => void
  onPrint: () => void
  onOpenPerson: (kind: 'worker' | 'customer') => void
}

export function BookingActionsMenu({ booking, open, onToggle, onClose, onView, onCopy, onPrint, onOpenPerson }: BookingActionsMenuProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open || !ref.current || ref.current.offsetParent === null) return
    const closeOutside = (event: MouseEvent) => { if (!ref.current?.contains(event.target as Node)) onClose() }
    const closeEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('mousedown', closeOutside)
    document.addEventListener('keydown', closeEscape)
    return () => {
      document.removeEventListener('mousedown', closeOutside)
      document.removeEventListener('keydown', closeEscape)
    }
  }, [onClose, open])

  const choose = (action: () => void) => { onClose(); action() }

  return (
    <div className="booking-actions-menu" ref={ref}>
      <button type="button" className="booking-icon-button" aria-label={`More actions for booking ${booking.id}`} aria-haspopup="menu" aria-expanded={open} onClick={onToggle}><MdMoreVert aria-hidden="true" /></button>
      {open && (
        <div className="booking-actions-popup" role="menu">
          <button type="button" role="menuitem" onClick={() => choose(onView)}><MdVisibility aria-hidden="true" /> View Details</button>
          <button type="button" role="menuitem" onClick={() => choose(onCopy)}><MdContentCopy aria-hidden="true" /> Copy Booking ID</button>
          <button type="button" role="menuitem" onClick={() => choose(onPrint)}><MdPrint aria-hidden="true" /> Print Booking</button>
          <button type="button" role="menuitem" disabled><MdDownload aria-hidden="true" /> Download Invoice</button>
          <span role="separator" />
          <button type="button" role="menuitem" onClick={() => choose(() => onOpenPerson('worker'))}><MdPersonOutline aria-hidden="true" /> Open Worker</button>
          <button type="button" role="menuitem" onClick={() => choose(() => onOpenPerson('customer'))}><MdPersonOutline aria-hidden="true" /> Open Customer</button>
        </div>
      )}
    </div>
  )
}

