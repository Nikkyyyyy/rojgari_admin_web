export type DashboardTone = 'purple' | 'blue' | 'orange' | 'green' | 'red'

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
  | 'booking_disputed'

export type ActivityIconKey = 'worker' | 'verified' | 'booking' | 'calendar' | 'category'

export type CategoryIconKey =
  | 'plumbing'
  | 'electrical'
  | 'mechanic'
  | 'gardening'
  | 'cleaning'
  | 'carpentry'
  | 'painting'
  | 'ac_repair'
  | 'computer_repair'
  | 'tv_repair'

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
