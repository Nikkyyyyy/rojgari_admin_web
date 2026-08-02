export type DashboardTone = 'purple' | 'blue' | 'orange' | 'green'

export type DashboardStatIconKey =
  | 'workers'
  | 'today_bookings'
  | 'total_bookings'
  | 'categories'
  | 'verified_workers'
  | 'pending_workers'
  | 'available_workers'
  | 'booking_completed'
  | 'booking_ongoing'
  | 'booking_cancelled'

export type ActivityIconKey = 'worker' | 'verified' | 'booking' | 'calendar' | 'category'

// Category icon keys are stable strings shared with Flutter and the backend.
// Known mock values receive tailored React icons, while new valid Flutter
// Material names remain supported without changing this type.
export type CategoryIconKey = string

export interface DashboardStatDetail {
  label: string
  value?: string
  tone: DashboardTone
}

export interface DashboardStat {
  id: string
  title: string
  value: string
  iconKey: DashboardStatIconKey
  tone: DashboardTone
  details: DashboardStatDetail[]
}

export interface PendingVerificationSummary {
  name: string
  initials: string
  skill: string
  submittedOn: string
  documentCount: number
}

export interface RecentActivity {
  id: string
  text: string
  time: string
  iconKey: ActivityIconKey
  tone: DashboardTone
}

export interface DashboardCategorySummary {
  category: string
  iconKey: CategoryIconKey
  totalWorkers: number
}
