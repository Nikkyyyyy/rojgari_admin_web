import type { RecentActivity } from '../../types/dashboard'
import { ActivityIcon } from '../../utils/dashboardIconResolver'

interface RecentActivityItemProps {
  activity: RecentActivity
}

export function RecentActivityItem({ activity }: RecentActivityItemProps) {
  return (
    <li className="recent-activity-item">
      <span className={`recent-activity-item__icon dashboard-tone--${activity.tone}`} aria-hidden="true">
        <ActivityIcon iconKey={activity.iconKey} />
      </span>
      <p>{activity.text}</p>
      <time>{activity.time}</time>
    </li>
  )
}

