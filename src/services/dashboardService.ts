import axiosClient from '../api/axiosClient'
import type {
  DashboardCategorySummary,
  DashboardStat,
  PendingVerificationSummary,
  RecentActivity,
} from '../types/dashboard'

export class DashboardServiceNotImplementedError extends Error {
  constructor(operation: string) {
    super(`${operation} requires an approved Django dashboard contract.`)
    this.name = 'DashboardServiceNotImplementedError'
  }
}

// BACKEND INTEGRATION TODO:
// Replace dashboard mock data with approved backend responses.
//
// Expected future integration may provide:
// - total worker count
// - verified and pending worker counts
// - booking totals by status
// - today's booking counts
// - category totals
// - pending verification summaries
// - recent admin activity
// - category worker totals
//
// Keep backend requests and response mapping inside this service.
// Do not connect DashboardPage or visual components directly
// to backend URLs.
//
// Aggregate values must remain authoritative on the backend.
// Do not rely on browser-only calculations for admin reporting.
interface DashboardApiResponse {
  workers: {
    total: number
    verified: number
    pending: number
    rejected: number
  }
  bookings: {
    today: number
    completed_today: number
    working_today: number
    total: number
    completed: number
  }
  skills: {
    total: number
  }
}

// Module-level cache (not React state) so it survives DashboardPage
// unmounting/remounting on navigation - lets a revisit show the last
// known values instantly instead of a loading flash, while a fresh
// fetch still runs in the background to catch anything that changed.
let cachedDashboardSummary: DashboardStat[] | null = null

export function getCachedDashboardSummary(): DashboardStat[] | null {
  return cachedDashboardSummary
}

export async function getDashboardSummary(): Promise<DashboardStat[]> {
  const response = await axiosClient.get<DashboardApiResponse>('dashboard/')
  const { workers, bookings, skills } = response.data

  const summary: DashboardStat[] = [
    {
      id: 'total-workers',
      title: 'Total Workers',
      value: String(workers.total),
      iconKey: 'workers',
      tone: 'purple',
      details: [
        { label: 'Verified:', value: String(workers.verified), tone: 'green' },
        { label: 'Pending:', value: String(workers.pending), tone: 'orange' },
      ],
    },
    {
      id: 'today-bookings',
      title: 'Bookings (Today)',
      value: String(bookings.today),
      iconKey: 'today_bookings',
      tone: 'blue',
      details: [
        { label: 'Completed:', value: String(bookings.completed_today), tone: 'green' },
        { label: 'Ongoing:', value: String(bookings.working_today), tone: 'blue' },
      ],
    },
    {
      id: 'total-bookings',
      title: 'Total Bookings',
      value: String(bookings.total),
      iconKey: 'total_bookings',
      tone: 'orange',
      details: [{ label: 'Completed:', value: String(bookings.completed), tone: 'green' }],
    },
    {
      id: 'categories',
      title: 'Categories',
      value: String(skills.total),
      iconKey: 'categories',
      tone: 'green',
      details: [{ label: 'Service types', tone: 'green' }],
    },
  ]

  cachedDashboardSummary = summary
  return summary
}

export async function getPendingVerificationSummary(): Promise<PendingVerificationSummary[]> {
  throw new DashboardServiceNotImplementedError('Pending verification summary')
}

export async function getRecentAdminActivity(): Promise<RecentActivity[]> {
  throw new DashboardServiceNotImplementedError('Recent admin activity')
}

export async function getDashboardCategorySummary(): Promise<DashboardCategorySummary[]> {
  throw new DashboardServiceNotImplementedError('Dashboard category summary')
}
