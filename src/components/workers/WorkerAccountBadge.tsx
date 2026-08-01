import type { WorkerAccountStatus } from '../../types/worker'
import { getWorkerAccountClassName, getWorkerAccountLabel } from '../../utils/workerStatus'

interface WorkerAccountBadgeProps {
  status: WorkerAccountStatus
}

export function WorkerAccountBadge({ status }: WorkerAccountBadgeProps) {
  return (
    <span className={`worker-status-badge ${getWorkerAccountClassName(status)}`}>
      <span className="worker-status-badge__dot" aria-hidden="true" />
      {getWorkerAccountLabel(status)}
    </span>
  )
}
