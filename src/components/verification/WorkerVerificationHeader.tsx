import {
  MdAccessTime,
  MdEmail,
  MdLocationOn,
  MdPhone,
  MdWorkOutline,
} from 'react-icons/md'
import type { WorkerVerificationApplication } from '../../types/verification'
import { VerificationStatusBadge } from './VerificationStatusBadge'

interface WorkerVerificationHeaderProps {
  application: WorkerVerificationApplication
  onPreviewPhoto: () => void
}

export function WorkerVerificationHeader({ application, onPreviewPhoto }: WorkerVerificationHeaderProps) {
  return (
    <header className="verification-worker-header">
      <button
        type="button"
        className="verification-avatar-button"
        onClick={onPreviewPhoto}
        aria-label={`View ${application.name}'s profile photo`}
      >
        <span
          className={`verification-avatar verification-avatar--large verification-avatar--${application.avatarTone}`}
        >
          <img src={application.avatarUrl} alt="" />
        </span>
      </button>

      <div className="verification-worker-header__main">
        <div className="verification-worker-header__title">
          <h2>{application.name}</h2>
          <VerificationStatusBadge
            status={application.status}
            resubmissionRequested={application.resubmissionRequested}
          />
        </div>
        <div className="verification-worker-header__facts">
          <span><MdWorkOutline aria-hidden="true" />{application.primarySkill}</span>
          <span><MdAccessTime aria-hidden="true" />{application.experience} experience</span>
          <span><MdPhone aria-hidden="true" />{application.phone}</span>
          <span><MdEmail aria-hidden="true" />{application.email}</span>
          <span><MdLocationOn aria-hidden="true" />{application.address}</span>
        </div>
      </div>

      <div className="verification-worker-header__submitted">
        <span>Submitted On</span>
        <strong>{application.submittedDateTime}</strong>
      </div>
    </header>
  )
}

