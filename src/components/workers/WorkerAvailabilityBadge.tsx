import type { WorkerAvailabilityStatus } from '../../types/worker'
import {
  getWorkerAvailabilityClassName,
  getWorkerAvailabilityLabel,
} from '../../utils/workerStatus'

interface WorkerAvailabilityBadgeProps {
  status: WorkerAvailabilityStatus
}

export function WorkerAvailabilityBadge({ status }: WorkerAvailabilityBadgeProps) {
  return (
    <span className={`worker-status-badge ${getWorkerAvailabilityClassName(status)}`}>
      <span className="worker-status-badge__dot" aria-hidden="true" />
      {getWorkerAvailabilityLabel(status)}
    </span>
  )
}
