import { MdStar, MdVisibility } from 'react-icons/md'
import type { WorkerListItem } from '../../types/worker'
import { CategoryIcon } from '../../utils/categoryIconResolver'
import { formatWorkerExperience, formatWorkerRating } from '../../utils/workerStatus'
import { VerificationStatusBadge } from '../verification/VerificationStatusBadge'
import { WorkerAccountBadge } from './WorkerAccountBadge'
import { WorkerActionsMenu } from './WorkerActionsMenu'
import { WorkerAvailabilityBadge } from './WorkerAvailabilityBadge'

interface WorkerTableRowProps {
  worker: WorkerListItem
  menuOpen: boolean
  onToggleMenu: () => void
  onCloseMenu: () => void
  onView: () => void
  onOpenVerification: () => void
  onToggleAccount: () => void
  onCopy: (label: 'Phone number' | 'Email address', value: string) => void
}

export function WorkerTableRow({
  worker,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  onView,
  onOpenVerification,
  onToggleAccount,
  onCopy,
}: WorkerTableRowProps) {
  return (
    <tr>
      <td>
        <div className="workers-table__identity">
          <span className={`workers-avatar workers-avatar--${worker.avatarTone}`} aria-hidden="true">
            {worker.initials}
          </span>
          <div>
            <strong>{worker.name}</strong>
            <WorkerAccountBadge status={worker.accountStatus} />
          </div>
        </div>
      </td>
      <td>
        <div className="workers-table__contact">
          <span>{worker.phone}</span>
          <span>{worker.email}</span>
        </div>
      </td>
      <td>
        <span className="workers-table__skill">
          <span className={`dashboard-category-icon dashboard-category-icon--${worker.primarySkill.iconKey}`}>
            <CategoryIcon iconKey={worker.primarySkill.iconKey} />
          </span>
          {worker.primarySkill.name}
        </span>
      </td>
      <td>{formatWorkerExperience(worker.yearsOfExperience)}</td>
      <td><VerificationStatusBadge status={worker.verificationStatus} /></td>
      <td><WorkerAvailabilityBadge status={worker.availabilityStatus} /></td>
      <td>{worker.completedJobs}</td>
      <td>
        <span className="workers-table__rating">
          {worker.averageRating !== null && <MdStar aria-hidden="true" />}
          {formatWorkerRating(worker.averageRating)}
        </span>
      </td>
      <td>
        <div className="workers-table__actions">
          <button
            type="button"
            className="worker-icon-button"
            aria-label={`View details for ${worker.name}`}
            onClick={onView}
          >
            <MdVisibility aria-hidden="true" />
          </button>
          <WorkerActionsMenu
            worker={worker}
            isOpen={menuOpen}
            onToggle={onToggleMenu}
            onClose={onCloseMenu}
            onView={onView}
            onOpenVerification={onOpenVerification}
            onToggleAccount={onToggleAccount}
            onCopy={onCopy}
          />
        </div>
      </td>
    </tr>
  )
}
