import type { VerificationStatus } from '../../types/verification'
import {
  getVerificationStatusClassName,
  getVerificationStatusLabel,
} from '../../utils/verificationStatus'

interface VerificationStatusBadgeProps {
  status: VerificationStatus
  resubmissionRequested?: boolean
}

export function VerificationStatusBadge({
  status,
  resubmissionRequested = false,
}: VerificationStatusBadgeProps) {
  return (
    <span className={`verification-status ${getVerificationStatusClassName(status)}`}>
      <span className="verification-status__dot" aria-hidden="true" />
      {resubmissionRequested ? 'Resubmission Requested' : getVerificationStatusLabel(status)}
    </span>
  )
}

