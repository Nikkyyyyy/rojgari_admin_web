import type {
  VerificationHistoryAction,
  VerificationStatus,
  VerificationTab,
  WorkerVerificationApplication,
} from '../types/verification'

const statusLabels: Record<VerificationStatus, string> = {
  pending: 'Pending',
  verified: 'Verified',
  rejected: 'Rejected',
}

const historyLabels: Record<VerificationHistoryAction, string> = {
  approved: 'Approved',
  rejected: 'Rejected',
  resubmission_requested: 'Resubmission requested',
}

export function getVerificationStatusLabel(status: VerificationStatus) {
  return statusLabels[status]
}

export function getVerificationStatusClassName(status: VerificationStatus) {
  return `verification-status--${status}`
}

export function getVerificationHistoryLabel(action: VerificationHistoryAction) {
  return historyLabels[action]
}

export function matchesVerificationTab(
  application: Pick<WorkerVerificationApplication, 'status' | 'resubmissionRequested'>,
  tab: VerificationTab,
) {
  if (tab === 'all') return true
  if (tab === 'resubmit') return application.resubmissionRequested
  // Workers awaiting resubmission sit in their own bucket, not "Pending".
  if (tab === 'pending') return application.status === 'pending' && !application.resubmissionRequested
  return application.status === tab
}

