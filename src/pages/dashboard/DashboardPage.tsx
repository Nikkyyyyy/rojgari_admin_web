import { useMemo, useState } from 'react'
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
  dashboardStats,
  pendingVerificationSummaries,
  recentAdminActivities,
} from '../../mocks/dashboardMockData'
import type { DashboardCategorySummary } from '../../types/dashboard'

export function DashboardPage() {
  // BACKEND INTEGRATION TODO:
  // Initialize dashboard collections and statistics through dashboardService
  // after the approved response contracts are available. Components already
  // render supplied values, and the category total derives from this list.
  const [categories, setCategories] = useState<DashboardCategorySummary[]>(() =>
    dashboardCategorySummaries.map((category) => ({ ...category })),
  )
  const [dataState, setDataState] = useState<AdminDataState>('ready')
  const [editingCategory, setEditingCategory] = useState<DashboardCategorySummary | null>(null)

  const resolvedStats = useMemo(
    () =>
      dashboardStats.map((stat) =>
        stat.id === 'categories' ? { ...stat, value: String(categories.length) } : stat,
      ),
    [categories.length],
  )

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
        <AdminDataStatePanel state={dataState} resourceName="dashboard data" onRetry={() => setDataState('ready')} />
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
          {resolvedStats.map((stat) => (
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
