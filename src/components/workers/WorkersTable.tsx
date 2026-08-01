import type { WorkerListItem } from '../../types/worker'
import { WorkerMobileCard } from './WorkerMobileCard'
import { WorkerTableRow } from './WorkerTableRow'

interface WorkersTableProps {
  workers: WorkerListItem[]
  openMenuWorkerId: string | null
  onToggleMenu: (workerId: string) => void
  onCloseMenu: () => void
  onView: (worker: WorkerListItem) => void
  onOpenVerification: (worker: WorkerListItem) => void
  onToggleAccount: (worker: WorkerListItem) => void
  onCopy: (label: 'Phone number' | 'Email address', value: string) => void
}

export function WorkersTable({
  workers,
  openMenuWorkerId,
  onToggleMenu,
  onCloseMenu,
  onView,
  onOpenVerification,
  onToggleAccount,
  onCopy,
}: WorkersTableProps) {
  if (workers.length === 0) {
    return (
      <div className="workers-empty-state" role="status">
        <strong>No workers found</strong>
        <span>Try changing or clearing the current filters.</span>
      </div>
    )
  }

  const sharedProps = (worker: WorkerListItem) => ({
    worker,
    menuOpen: openMenuWorkerId === worker.id,
    onToggleMenu: () => onToggleMenu(worker.id),
    onCloseMenu,
    onView: () => onView(worker),
    onOpenVerification: () => onOpenVerification(worker),
    onToggleAccount: () => onToggleAccount(worker),
    onCopy,
  })

  return (
    <>
      <div className="workers-table-scroll" tabIndex={0} aria-label="Registered workers table">
        <table className="workers-table">
          <thead>
            <tr>
              <th scope="col">Worker</th>
              <th scope="col">Contact</th>
              <th scope="col">Primary Skill</th>
              <th scope="col">Experience</th>
              <th scope="col">Verification</th>
              <th scope="col">Availability</th>
              <th scope="col">Jobs Completed</th>
              <th scope="col">Rating</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {workers.map((worker) => (
              <WorkerTableRow key={worker.id} {...sharedProps(worker)} />
            ))}
          </tbody>
        </table>
      </div>

      <div className="workers-mobile-list" aria-label="Registered workers">
        {workers.map((worker) => (
          <WorkerMobileCard key={worker.id} {...sharedProps(worker)} />
        ))}
      </div>
    </>
  )
}
