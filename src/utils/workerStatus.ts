import type {
  WorkerAccountStatus,
  WorkerAvailabilityStatus,
  WorkerSortOption,
} from '../types/worker'

const availabilityLabels: Record<WorkerAvailabilityStatus, string> = {
  online: 'Online',
  offline: 'Offline',
}

const accountLabels: Record<WorkerAccountStatus, string> = {
  active: 'Active',
  inactive: 'Inactive',
}

const sortLabels: Record<WorkerSortOption, string> = {
  newest: 'Newest Registered',
  oldest: 'Oldest Registered',
  name_asc: 'Name A–Z',
  name_desc: 'Name Z–A',
  highest_rating: 'Highest Rating',
  most_completed_jobs: 'Most Completed Jobs',
}

export function getWorkerAvailabilityLabel(status: WorkerAvailabilityStatus) {
  return availabilityLabels[status]
}

export function getWorkerAvailabilityClassName(status: WorkerAvailabilityStatus) {
  return `worker-availability--${status}`
}

export function getWorkerAccountLabel(status: WorkerAccountStatus) {
  return accountLabels[status]
}

export function getWorkerAccountClassName(status: WorkerAccountStatus) {
  return `worker-account--${status}`
}

export function getWorkerSortLabel(sort: WorkerSortOption) {
  return sortLabels[sort]
}

export function formatWorkerExperience(years: number) {
  return `${years} ${years === 1 ? 'year' : 'years'}`
}

export function formatWorkerRating(rating: number | null) {
  return rating === null || rating <= 0 ? 'Not rated' : rating.toFixed(1)
}
