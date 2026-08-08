import type { CategoryIconKey, DashboardStat } from '../types/dashboard'
import type { WorkerListFilters, WorkerSortOption } from '../types/worker'
// FRONTEND MOCK DATA:
// This worker data exists only for UI development.
//
// Replace it through workerService after the Django API contract
// for worker listing and detail retrieval is approved.
//
// Do not treat mock IDs, counts, statuses, ratings or availability
// as confirmed backend values.

export const workerSummaryStats: DashboardStat[] = [
  {
    id: 'total-workers',
    title: 'Total Workers',
    value: '128',
    iconKey: 'workers',
    tone: 'purple',
    details: [{ label: 'All registered workers', tone: 'purple' }],
  },
  {
    id: 'verified-workers',
    title: 'Verified',
    value: '98',
    iconKey: 'verified_workers',
    tone: 'green',
    details: [{ label: 'Approved workers', tone: 'green' }],
  },
  {
    id: 'pending-workers',
    title: 'Pending Verification',
    value: '30',
    iconKey: 'pending_workers',
    tone: 'orange',
    details: [{ label: 'Awaiting review', tone: 'orange' }],
  },
  {
    id: 'online-workers',
    title: 'Available Now',
    value: '74',
    iconKey: 'available_workers',
    tone: 'blue',
    details: [{ label: 'Currently online', tone: 'blue' }],
  },
]

export const workerSkillOptions: Array<{ value: CategoryIconKey; label: string }> = [
  { value: 'plumbing', label: 'Plumbing' },
  { value: 'electrical', label: 'Electrician' },
  { value: 'mechanic', label: 'Mechanic' },
  { value: 'gardening', label: 'Gardening' },
  { value: 'cleaning', label: 'Maid/Cleaning' },
  { value: 'carpentry', label: 'Carpenter' },
  { value: 'painting', label: 'Painting' },
  { value: 'ac_repair', label: 'AC Repair' },
  { value: 'computer_repair', label: 'Computer Repair' },
  { value: 'tv_repair', label: 'TV Repair' },
]

export const workerSortOptions: WorkerSortOption[] = [
  'newest',
  'oldest',
  'name_asc',
  'name_desc',
  'highest_rating',
  'most_completed_jobs',
]

export const defaultWorkerFilters: WorkerListFilters = {
  search: '',
  skill: 'all',
  verification: 'all',
  availability: 'all',
  sort: 'newest',
}