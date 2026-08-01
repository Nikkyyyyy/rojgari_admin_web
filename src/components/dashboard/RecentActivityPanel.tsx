import type { RecentActivity } from '../../types/dashboard'
import { RecentActivityItem } from './RecentActivityItem'

interface RecentActivityPanelProps {
  activities: RecentActivity[]
}

export function RecentActivityPanel({ activities }: RecentActivityPanelProps) {
  return (
    <section className="dashboard-panel recent-activity-panel" aria-labelledby="recent-activity-title">
      <header className="dashboard-panel__header">
        <h2 id="recent-activity-title">Recent Activity</h2>
      </header>
      <ul className="recent-activity-list">
        {activities.map((activity) => (
          <RecentActivityItem key={activity.id} activity={activity} />
        ))}
      </ul>
    </section>
  )
}

