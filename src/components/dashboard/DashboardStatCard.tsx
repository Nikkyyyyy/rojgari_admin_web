import type { DashboardStat } from '../../types/dashboard'
import { DashboardStatIcon } from '../../utils/dashboardIconResolver'

interface DashboardStatCardProps {
  stat: DashboardStat
}

export function DashboardStatCard({ stat }: DashboardStatCardProps) {
  return (
    <article
      className="dashboard-stat-card"
      aria-label={`${stat.title}: ${stat.value}`}
    >
      <span className={`dashboard-stat-card__icon dashboard-tone--${stat.tone}`}>
        <DashboardStatIcon iconKey={stat.iconKey} />
      </span>
      <div className="dashboard-stat-card__content">
        <span className="dashboard-stat-card__title">{stat.title}</span>
        <strong className="dashboard-stat-card__value">{stat.value}</strong>
        <div className="dashboard-stat-card__details">
          {stat.details.map((detail) => (
            <span key={`${detail.label}-${detail.value ?? ''}`} className={`dashboard-detail--${detail.tone}`}>
              {detail.label} {detail.value}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

