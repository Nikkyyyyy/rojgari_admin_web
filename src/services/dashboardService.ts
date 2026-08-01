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
export async function getDashboardSummary(): Promise<DashboardStat[]> {
  throw new DashboardServiceNotImplementedError('Dashboard summary')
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
