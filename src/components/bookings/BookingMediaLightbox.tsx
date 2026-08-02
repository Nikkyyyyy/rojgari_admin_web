import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { MdClose } from 'react-icons/md'
import type { BookingMedia } from '../../types/booking'

interface BookingMediaLightboxProps { media: BookingMedia; onClose: () => void }

export function BookingMediaLightbox({ media, onClose }: BookingMediaLightboxProps) {
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        onClose()
      } else if (event.key === 'Tab') {
        event.preventDefault()
        closeRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown, true)
    return () => { window.removeEventListener('keydown', handleKeyDown, true); requestAnimationFrame(() => previous?.focus()) }
  }, [onClose])

  return createPortal(
    <div className="booking-lightbox" role="dialog" aria-modal="true" aria-labelledby={titleId} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <figure>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close image preview"><MdClose aria-hidden="true" /></button>
        <img src={media.src} alt={media.alt} />
        <figcaption id={titleId}>{media.label}</figcaption>
      </figure>
    </div>,
    document.body,
  )
}
