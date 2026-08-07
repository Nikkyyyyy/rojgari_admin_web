import { useCallback, useEffect, useState } from 'react'
import { DashboardStatCard } from '../../components/dashboard/DashboardStatCard'
import { PendingVerificationPanel } from '../../components/dashboard/PendingVerificationPanel'
import { RecentActivityPanel } from '../../components/dashboard/RecentActivityPanel'
import { AdminDataStatePanel } from '../../components/layout/AdminDataStatePanel'
import type { AdminDataState } from '../../components/layout/AdminDataStatePanel'
import { AdminPageHeader } from '../../components/layout/AdminPageHeader'
import { recentAdminActivities } from '../../mocks/dashboardMockData'
import {
  getCachedDashboardSummary,
  getCachedPendingVerificationSummary,
  getDashboardSummary,
  getPendingVerificationSummary,
} from '../../services/dashboardService'
import type {
  DashboardStat,
  PendingVerificationSummary,
} from '../../types/dashboard'

export function DashboardPage() {
  // BACKEND INTEGRATION TODO:
  // Recent Activity still has no backend endpoint to source real data from.

  // Stats and pending workers are fetched and rendered independently, not
  // bundled behind one Promise.all - a slow one no longer holds up the
  // other, and each section shows its own result the moment it's ready.
  const [stats, setStats] = useState<DashboardStat[]>(() => getCachedDashboardSummary() ?? [])
  const [statsState, setStatsState] = useState<AdminDataState>(() =>
    getCachedDashboardSummary() ? 'ready' : 'loading',
  )

  const loadStats = useCallback(() => {
    if (!getCachedDashboardSummary()) {
      setStatsState('loading')
    }
    getDashboardSummary()
      .then((summary) => {
        setStats(summary)
        setStatsState('ready')
      })
      .catch(() => {
        if (!getCachedDashboardSummary()) {
          setStatsState('error')
        }
      })
  }, [])

  const [pendingWorkers, setPendingWorkers] = useState<PendingVerificationSummary[]>(
    () => getCachedPendingVerificationSummary() ?? [],
  )
  const [pendingState, setPendingState] = useState<AdminDataState>(() =>
    getCachedPendingVerificationSummary() ? 'ready' : 'loading',
  )

  const loadPendingWorkers = useCallback(() => {
    if (!getCachedPendingVerificationSummary()) {
      setPendingState('loading')
    }
    getPendingVerificationSummary()
      .then((pending) => {
        setPendingWorkers(pending)
        setPendingState('ready')
      })
      .catch(() => {
        if (!getCachedPendingVerificationSummary()) {
          setPendingState('error')
        }
      })
  }, [])

  useEffect(() => {
    loadStats()
    loadPendingWorkers()
  }, [loadStats, loadPendingWorkers])

  return (
    <>
      <AdminPageHeader
        title="Dashboard"
        description="Welcome back, Admin"
      />
      <div className="dashboard-content">
        {statsState === 'ready' ? (
          <section className="dashboard-stats-grid" aria-label="Dashboard summary">
            {stats.map((stat) => (
              <DashboardStatCard key={stat.id} stat={stat} />
            ))}
          </section>
        ) : (
          <AdminDataStatePanel state={statsState} resourceName="dashboard summary" onRetry={loadStats} />
        )}

        <div className="dashboard-main-grid">
          {pendingState === 'ready' ? (
            <PendingVerificationPanel workers={pendingWorkers} />
          ) : (
            <AdminDataStatePanel
              state={pendingState}
              resourceName="pending verification list"
              onRetry={loadPendingWorkers}
            />
          )}
          <RecentActivityPanel activities={recentAdminActivities} />
        </div>
      </div>
    </>
  )
}
