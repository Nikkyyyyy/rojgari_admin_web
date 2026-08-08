import type { WorkerListItem } from '../../types/worker'
import { VerificationStatusBadge } from '../verification/VerificationStatusBadge'
import { WorkerAvailabilityBadge } from './WorkerAvailabilityBadge'

interface WorkerProfileHeaderProps {
  worker: WorkerListItem
}

export function WorkerProfileHeader({ worker }: WorkerProfileHeaderProps) {
  return (
    <div className="worker-profile-header">
      <span className={`workers-avatar workers-avatar--${worker.avatarTone}`} aria-hidden="true">
        {worker.initials}
      </span>
      <div>
        <h2>{worker.name}</h2>
        <div className="worker-profile-header__badges">
          <VerificationStatusBadge status={worker.verificationStatus} />
          <WorkerAvailabilityBadge status={worker.availabilityStatus} />
        </div>
      </div>
    </div>
  )
}
