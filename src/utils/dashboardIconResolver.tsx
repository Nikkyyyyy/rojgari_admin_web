import {
  MdAssignmentTurnedIn,
  MdCalendarMonth,
  MdCategory,
  MdEventNote,
  MdGroups,
  MdLabelOutline,
  MdPersonOutline,
  MdVerifiedUser,
} from 'react-icons/md'
import type { ActivityIconKey, DashboardStatIconKey } from '../types/dashboard'

const statIcons = {
  workers: MdGroups,
  today_bookings: MdAssignmentTurnedIn,
  total_bookings: MdEventNote,
  categories: MdCategory,
}

const activityIcons = {
  worker: MdPersonOutline,
  verified: MdVerifiedUser,
  booking: MdAssignmentTurnedIn,
  calendar: MdCalendarMonth,
  category: MdLabelOutline,
}

export function DashboardStatIcon({ iconKey }: { iconKey: DashboardStatIconKey }) {
  const Icon = statIcons[iconKey]
  return <Icon aria-hidden="true" />
}

export function ActivityIcon({ iconKey }: { iconKey: ActivityIconKey }) {
  const Icon = activityIcons[iconKey]
  return <Icon aria-hidden="true" />
}

