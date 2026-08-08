import { MdCheck } from 'react-icons/md'
import type { BookingTimelineStep } from '../../types/booking'

export function BookingTimeline({ steps }: { steps: BookingTimelineStep[] }) {
  if (!steps.length) {
    return <p className="booking-timeline-empty">No timeline history recorded for this booking yet.</p>
  }

  return (
    <ol className="booking-timeline" aria-label="Booking timeline">
      {steps.map((step, index) => (
        <li key={`${step.status}-${index}`} className="is-complete">
          <span className="booking-timeline__marker"><MdCheck aria-hidden="true" /></span>
          <div><strong>{step.label}</strong><span>{step.occurredAt}</span></div>
        </li>
      ))}
    </ol>
  )
}
