import type { CategoryIconKey } from './dashboard'

export type BookingStatus = 'active' | 'assigned' | 'working' | 'completed' | 'cancelled'

export interface BookingPerson {
  name: string
  initials: string
  phone: string
}

export interface BookingCategory {
  name: string
  iconKey: CategoryIconKey
}

export interface BookingTimelineStep {
  status: BookingStatus
  label: string
  occurredAt: string
}

export interface BookingMedia {
  id: string
  src: string
  alt: string
  label: string
}

export interface BookingListItem {
  id: string
  customer: BookingPerson
  worker: BookingPerson | null
  category: BookingCategory
  status: BookingStatus
  bookingDateLabel: string
  scheduledTime: string
  createdAtTimestamp: number
}

export interface BookingDetail extends BookingListItem {
  customerEmail: string
  workerEmail: string | null
  serviceDescription: string
  location: string
  media: BookingMedia[]
  timeline: BookingTimelineStep[]
}

export interface BookingStats {
  total: number
  completed: number
  completedPct: number
  ongoing: number
  ongoingPct: number
  cancelled: number
  cancelledPct: number
}

export interface BookingPaginationState {
  currentPage: number
  totalPages: number
  totalResults: number
  pageSize: number
}

export interface BookingFiltersState {
  search: string
  status: BookingStatus | 'all'
  categoryId: string | 'all'
  dateFrom: string
  dateTo: string
}
