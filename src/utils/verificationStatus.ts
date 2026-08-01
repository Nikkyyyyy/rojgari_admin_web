import type {
  VerificationHistoryAction,
  VerificationStatus,
  VerificationTab,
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

export function matchesVerificationTab(status: VerificationStatus, tab: VerificationTab) {
  return tab === 'all' || status === tab
}

