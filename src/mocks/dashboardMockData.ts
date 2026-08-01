import type {
  DashboardCategorySummary,
  DashboardStat,
  PendingVerificationSummary,
  RecentActivity,
} from '../types/dashboard'

// FRONTEND MOCK DATA:
// This file supports UI development only.
// Replace usage through the dashboard service layer after backend
// dashboard endpoints and response contracts are approved.
export const dashboardCategorySummaries: DashboardCategorySummary[] = [
  { category: 'Plumbing', iconKey: 'plumbing', totalWorkers: 24 },
  { category: 'Electrician', iconKey: 'electrical', totalWorkers: 22 },
  { category: 'Mechanic', iconKey: 'mechanic', totalWorkers: 20 },
  { category: 'Gardening', iconKey: 'gardening', totalWorkers: 12 },
  { category: 'Maid/Cleaning', iconKey: 'cleaning', totalWorkers: 30 },
  { category: 'Carpenter', iconKey: 'carpentry', totalWorkers: 18 },
  { category: 'Painting', iconKey: 'painting', totalWorkers: 15 },
  { category: 'AC Repair', iconKey: 'ac_repair', totalWorkers: 16 },
  { category: 'Computer Repair', iconKey: 'computer_repair', totalWorkers: 11 },
  { category: 'TV Repair', iconKey: 'tv_repair', totalWorkers: 9 },
]

export const dashboardStats: DashboardStat[] = [
  {
    id: 'total-workers',
    title: 'Total Workers',
    value: '128',
    iconKey: 'workers',
    tone: 'purple',
    details: [
      { label: 'Verified:', value: '98', tone: 'green' },
      { label: 'Pending:', value: '30', tone: 'orange' },
    ],
  },
  {
    id: 'today-bookings',
    title: 'Bookings (Today)',
    value: '24',
    iconKey: 'today_bookings',
    tone: 'blue',
    details: [
      { label: 'Completed:', value: '16', tone: 'green' },
      { label: 'Ongoing:', value: '8', tone: 'blue' },
    ],
  },
  {
    id: 'total-bookings',
    title: 'Total Bookings',
    value: '342',
    iconKey: 'total_bookings',
    tone: 'orange',
    details: [{ label: 'Completed:', value: '285', tone: 'green' }],
  },
  {
    id: 'categories',
    title: 'Categories',
    value: String(dashboardCategorySummaries.length),
    iconKey: 'categories',
    tone: 'green',
    details: [{ label: 'Service types', tone: 'green' }],
  },
]

export const pendingVerificationSummaries: PendingVerificationSummary[] = [
  { name: 'Rajan Sharma', initials: 'RS', skill: 'Plumber', submittedOn: '27 May 2024', documentCount: 3 },
  { name: 'Suman Thapa', initials: 'ST', skill: 'Electrician', submittedOn: '26 May 2024', documentCount: 3 },
  { name: 'Bikash Gurung', initials: 'BG', skill: 'Carpenter', submittedOn: '26 May 2024', documentCount: 2 },
  { name: 'Dinesh Yadav', initials: 'DY', skill: 'Mechanic', submittedOn: '25 May 2024', documentCount: 3 },
  { name: 'Nabin Karki', initials: 'NK', skill: 'AC Repair', submittedOn: '25 May 2024', documentCount: 2 },
]

export const recentAdminActivities: RecentActivity[] = [
  {
    id: 'activity-worker-submitted',
    text: 'New worker Rajan Sharma submitted verification',
    time: '10:30 AM',
    iconKey: 'worker',
    tone: 'purple',
  },
  {
    id: 'activity-worker-verified',
    text: 'Worker Suman Thapa has been verified',
    time: '09:45 AM',
    iconKey: 'verified',
    tone: 'green',
  },
  {
    id: 'activity-booking-completed',
    text: 'Booking #1024 is now completed',
    time: '09:20 AM',
    iconKey: 'booking',
    tone: 'blue',
  },
  {
    id: 'activity-booking-received',
    text: 'New booking #1030 received',
    time: '08:40 AM',
    iconKey: 'calendar',
    tone: 'orange',
  },
  {
    id: 'activity-category-updated',
    text: 'Category Plumbing updated',
    time: 'Yesterday',
    iconKey: 'category',
    tone: 'purple',
  },
]
