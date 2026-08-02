import type { DashboardStat } from '../../types/dashboard'
import { DashboardStatCard } from '../dashboard/DashboardStatCard'

export function BookingSummaryGrid({ stats }: { stats: DashboardStat[] }) {
  return (
    <section className="booking-summary-grid" aria-label="Booking summary">
      {stats.map((stat) => <DashboardStatCard key={stat.id} stat={stat} />)}
    </section>
  )
}

