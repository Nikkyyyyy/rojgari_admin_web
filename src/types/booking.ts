import type { CategoryIconKey } from './dashboard'

export type BookingStatus = 'working' | 'on_the_way' | 'completed' | 'cancelled' | 'disputed'

export interface BookingPerson {
  id: string
  name: string
  initials: string
  phone: string
  email: string
}

export interface BookingCategory {
  name: string
  iconKey: CategoryIconKey
}

export interface BookingTimelineStep {
  id: string
  label: string
  occurredAt?: string
  completed: boolean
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
  worker: BookingPerson
  category: BookingCategory
  bookingDate: string
  bookingDateLabel: string
  scheduledTime: string
  status: BookingStatus
  amount: number
  serviceDescription: string
  location: string
  notes: string
  timeline: BookingTimelineStep[]
  media: BookingMedia[]
}

export interface BookingFiltersState {
  search: string
  status: BookingStatus | 'all'
  category: CategoryIconKey | 'all'
  dateFrom: string
  dateTo: string
}

