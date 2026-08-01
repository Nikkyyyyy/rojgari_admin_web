import { DashboardStatCard } from '../dashboard/DashboardStatCard'
import type { WorkerSummary } from '../../types/worker'

interface WorkerSummaryGridProps {
  stats: WorkerSummary
}

export function WorkerSummaryGrid({ stats }: WorkerSummaryGridProps) {
  return (
    <section className="dashboard-stats-grid" aria-label="Worker summary">
      {stats.map((stat) => (
        <DashboardStatCard key={stat.id} stat={stat} />
      ))}
    </section>
  )
}
