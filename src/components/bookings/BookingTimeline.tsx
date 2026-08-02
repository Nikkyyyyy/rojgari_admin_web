import { MdCheck } from 'react-icons/md'
import type { BookingTimelineStep } from '../../types/booking'

export function BookingTimeline({ steps }: { steps: BookingTimelineStep[] }) {
  return (
    <ol className="booking-timeline" aria-label="Booking timeline">
      {steps.map((step) => (
        <li key={step.id} className={step.completed ? 'is-complete' : undefined}>
          <span className="booking-timeline__marker">{step.completed ? <MdCheck aria-hidden="true" /> : null}</span>
          <div><strong>{step.label}</strong><span>{step.occurredAt ?? 'Pending'}</span></div>
        </li>
      ))}
    </ol>
  )
}

