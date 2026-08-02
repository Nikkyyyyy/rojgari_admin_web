import { MdChevronRight } from 'react-icons/md'
import type { WorkerVerificationApplication } from '../../types/verification'
import { VerificationStatusBadge } from './VerificationStatusBadge'

interface VerificationApplicationListItemProps {
  application: WorkerVerificationApplication
  selected: boolean
  onSelect: (application: WorkerVerificationApplication) => void
}

export function VerificationApplicationListItem({
  application,
  selected,
  onSelect,
}: VerificationApplicationListItemProps) {
  return (
    <li>
      <button
        type="button"
        className={`verification-list-item ${selected ? 'verification-list-item--selected' : ''}`}
        aria-pressed={selected}
        onClick={() => onSelect(application)}
      >
        <span
          className={`verification-avatar verification-avatar--${application.avatarTone}`}
          aria-hidden="true"
        >
          <img src={application.avatarUrl} alt="" />
        </span>
        <span className="verification-list-item__identity">
          <strong>{application.name}</strong>
          <span>{application.primarySkill}</span>
          <small>Submitted: {application.submittedDate}</small>
        </span>
        <span className="verification-list-item__status">
          <VerificationStatusBadge
            status={application.status}
            resubmissionRequested={application.resubmissionRequested}
          />
        </span>
        <MdChevronRight className="verification-list-item__arrow" aria-hidden="true" />
      </button>
    </li>
  )
}

