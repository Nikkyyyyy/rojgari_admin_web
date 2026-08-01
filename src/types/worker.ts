import type { CategoryIconKey, DashboardStat } from './dashboard'
import type { VerificationStatus } from './verification'

export type WorkerAvailabilityStatus = 'online' | 'offline'

export type WorkerAccountStatus = 'active' | 'inactive'

export type WorkerSortOption =
  | 'newest'
  | 'oldest'
  | 'name_asc'
  | 'name_desc'
  | 'highest_rating'
  | 'most_completed_jobs'

export interface WorkerSkill {
  name: string
  iconKey: CategoryIconKey
}

export interface WorkerDocumentSummary {
  id: string
  label: string
  kind: 'citizenship_front' | 'citizenship_back' | 'experience_certificate'
  available: boolean
  optional?: boolean
}

export interface WorkerListItem {
  id: string
  name: string
  initials: string
  avatarTone: number
  phone: string
  email: string
  address: string
  primarySkill: WorkerSkill
  skills: WorkerSkill[]
  yearsOfExperience: number
  verificationStatus: VerificationStatus
  availabilityStatus: WorkerAvailabilityStatus
  accountStatus: WorkerAccountStatus
  completedJobs: number
  averageRating: number | null
  totalReviews: number
  registeredOn: string
  registeredTimestamp: number
  about: string
  serviceAreas: string[]
  verificationSubmittedOn?: string
  verifiedOn?: string
  verificationNote?: string
  documents: WorkerDocumentSummary[]
}

export interface WorkerListFilters {
  search: string
  skill: 'all' | CategoryIconKey
  verification: 'all' | VerificationStatus
  availability: 'all' | WorkerAvailabilityStatus
  sort: WorkerSortOption
}

export interface PaginatedWorkers {
  results: WorkerListItem[]
  currentPage: number
  pageSize: number
  totalWorkers: number
  totalPages: number
  hasNext: boolean
  hasPrevious: boolean
}

export type WorkerSummary = DashboardStat[]
