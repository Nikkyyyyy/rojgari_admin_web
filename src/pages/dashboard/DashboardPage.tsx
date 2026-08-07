import { useCallback, useEffect, useState } from 'react'
import { DashboardCategoriesPanel } from '../../components/dashboard/DashboardCategoriesPanel'
import { DashboardStatCard } from '../../components/dashboard/DashboardStatCard'
import { EditDashboardCategoryModal } from '../../components/dashboard/EditDashboardCategoryModal'
import { PendingVerificationPanel } from '../../components/dashboard/PendingVerificationPanel'
import { RecentActivityPanel } from '../../components/dashboard/RecentActivityPanel'
import { AdminDataStatePanel } from '../../components/layout/AdminDataStatePanel'
import type { AdminDataState } from '../../components/layout/AdminDataStatePanel'
import { AdminPageHeader } from '../../components/layout/AdminPageHeader'
import {
  dashboardCategorySummaries,
  pendingVerificationSummaries,
  recentAdminActivities,
} from '../../mocks/dashboardMockData'
import { getCachedDashboardSummary, getDashboardSummary } from '../../services/dashboardService'
import type { DashboardCategorySummary, DashboardStat } from '../../types/dashboard'

export function DashboardPage() {
  // BACKEND INTEGRATION TODO:
  // Pending Verification, Recent Activity, and the per-category worker
  // breakdown still have no backend endpoint to source real data from.
  // Only the 4 stat cards above are wired to the real dashboard API.
  const [categories, setCategories] = useState<DashboardCategorySummary[]>(() =>
    dashboardCategorySummaries.map((category) => ({ ...category })),
  )
  const [stats, setStats] = useState<DashboardStat[]>(() => getCachedDashboardSummary() ?? [])
  const [dataState, setDataState] = useState<AdminDataState>(() =>
    getCachedDashboardSummary() ? 'ready' : 'loading',
  )
  const [editingCategory, setEditingCategory] = useState<DashboardCategorySummary | null>(null)

  const loadDashboard = useCallback(() => {
    // Only show the full loading state when there's nothing cached to
    // display yet - a revisit refreshes silently in the background.
    if (!getCachedDashboardSummary()) {
      setDataState('loading')
    }
    getDashboardSummary()
      .then((summary) => {
        setStats(summary)
        setDataState('ready')
      })
      .catch(() => {
        if (!getCachedDashboardSummary()) {
          setDataState('error')
        }
      })
  }, [])

  useEffect(() => {
    loadDashboard()
  }, [loadDashboard])

  const saveCategory = (updatedCategory: DashboardCategorySummary) => {
    setCategories((current) =>
      current.map((category) =>
        category.iconKey === updatedCategory.iconKey ? updatedCategory : category,
      ),
    )
    setEditingCategory(null)
  }

  if (dataState !== 'ready') {
    return (
      <>
        <AdminPageHeader title="Dashboard" description="Welcome back, Admin" />
        <AdminDataStatePanel state={dataState} resourceName="dashboard data" onRetry={loadDashboard} />
      </>
    )
  }

  return (
    <>
      <AdminPageHeader
        title="Dashboard"
        description="Welcome back, Admin"
      />
      <div className="dashboard-content">
        <section className="dashboard-stats-grid" aria-label="Dashboard summary">
          {stats.map((stat) => (
            <DashboardStatCard key={stat.id} stat={stat} />
          ))}
        </section>

        <div className="dashboard-main-grid">
          <PendingVerificationPanel workers={pendingVerificationSummaries} />
          <RecentActivityPanel activities={recentAdminActivities} />
        </div>

        <DashboardCategoriesPanel categories={categories} onEdit={setEditingCategory} />
      </div>

      {editingCategory && (
        <EditDashboardCategoryModal
          category={editingCategory}
          onClose={() => setEditingCategory(null)}
          onSave={saveCategory}
        />
      )}
    </>
  )
}
