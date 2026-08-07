export type VerificationStatus = 'pending' | 'verified' | 'rejected'

export type VerificationTab = VerificationStatus | 'resubmit' | 'all'

export type VerificationDocumentType = 'image' | 'pdf'

export type VerificationDocumentCompleteness = 'complete' | 'missing_optional'

export type VerificationSortOrder = 'newest' | 'oldest'

export type VerificationDecisionKind = 'approve' | 'reject' | 'resubmission'

export type VerificationHistoryAction = 'approved' | 'rejected' | 'resubmission_requested'

export interface VerificationDocument {
  id: string
  title: string
  filename: string
  type: VerificationDocumentType
  previewVariant: 'citizenship-front' | 'citizenship-back' | 'experience-certificate'
  url?: string
}

export interface VerificationHistoryEntry {
  id: string
  action: VerificationHistoryAction
  note?: string
  actedBy: string
  timeLabel: string
}

export interface WorkerVerificationApplication {
  id: string
  name: string
  initials: string
  avatarTone: number
  avatarUrl: string
  primarySkill: string
  submittedDate: string
  submittedDateTime: string
  submittedTimestamp: number
  status: VerificationStatus
  resubmissionRequested: boolean
  phone: string
  email: string
  address: string
  experience: string
  dateOfBirth: string
  skills: string[]
  about: string
  documentCompleteness: VerificationDocumentCompleteness
  documents: VerificationDocument[]
  history: VerificationHistoryEntry[]
}

export interface VerificationTabCounts {
  pending: number
  verified: number
  rejected: number
  resubmit: number
  all: number
}

export interface VerificationFilters {
  skill: string
  sortOrder: VerificationSortOrder
  documentCompleteness: 'all' | VerificationDocumentCompleteness
}

export interface VerificationPaginationConfig {
  pageSize: number
}

