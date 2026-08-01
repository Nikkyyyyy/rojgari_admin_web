import { MdCall, MdStar, MdVisibility } from 'react-icons/md'
import type { WorkerListItem } from '../../types/worker'
import { CategoryIcon } from '../../utils/categoryIconResolver'
import { formatWorkerRating } from '../../utils/workerStatus'
import { VerificationStatusBadge } from '../verification/VerificationStatusBadge'
import { WorkerActionsMenu } from './WorkerActionsMenu'
import { WorkerAvailabilityBadge } from './WorkerAvailabilityBadge'

interface WorkerMobileCardProps {
  worker: WorkerListItem
  menuOpen: boolean
  onToggleMenu: () => void
  onCloseMenu: () => void
  onView: () => void
  onOpenVerification: () => void
  onToggleAccount: () => void
  onCopy: (label: 'Phone number' | 'Email address', value: string) => void
}

export function WorkerMobileCard(props: WorkerMobileCardProps) {
  const { worker } = props

  return (
    <article className="worker-mobile-card">
      <header className="worker-mobile-card__header">
        <span className={`workers-avatar workers-avatar--${worker.avatarTone}`} aria-hidden="true">
          {worker.initials}
        </span>
        <div>
          <h3>{worker.name}</h3>
          <span className="worker-mobile-card__skill">
            <CategoryIcon iconKey={worker.primarySkill.iconKey} />
            {worker.primarySkill.name}
          </span>
        </div>
        <WorkerActionsMenu
          worker={worker}
          isOpen={props.menuOpen}
          onToggle={props.onToggleMenu}
          onClose={props.onCloseMenu}
          onView={props.onView}
          onOpenVerification={props.onOpenVerification}
          onToggleAccount={props.onToggleAccount}
          onCopy={props.onCopy}
        />
      </header>

      <div className="worker-mobile-card__badges">
        <VerificationStatusBadge status={worker.verificationStatus} />
        <WorkerAvailabilityBadge status={worker.availabilityStatus} />
      </div>

      <dl className="worker-mobile-card__summary">
        <div>
          <dt><MdCall aria-hidden="true" /> Phone</dt>
          <dd>{worker.phone}</dd>
        </div>
        <div>
          <dt>Jobs Completed</dt>
          <dd>{worker.completedJobs}</dd>
        </div>
        <div>
          <dt><MdStar aria-hidden="true" /> Rating</dt>
          <dd>{formatWorkerRating(worker.averageRating)}</dd>
        </div>
      </dl>

      <button type="button" className="dashboard-outline-action" onClick={props.onView}>
        <MdVisibility aria-hidden="true" />
        View Details
      </button>
    </article>
  )
}
