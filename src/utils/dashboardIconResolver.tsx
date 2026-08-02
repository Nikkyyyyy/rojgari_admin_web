import {
  MdAssignmentTurnedIn,
  MdCancel,
  MdCalendarMonth,
  MdCategory,
  MdCheckCircle,
  MdError,
  MdEventNote,
  MdGroups,
  MdHourglassTop,
  MdLabelOutline,
  MdOnlinePrediction,
  MdPersonOutline,
  MdSchedule,
  MdVerifiedUser,
} from 'react-icons/md'
import type { ActivityIconKey, DashboardStatIconKey } from '../types/dashboard'

const statIcons = {
  workers: MdGroups,
  today_bookings: MdAssignmentTurnedIn,
  total_bookings: MdEventNote,
  categories: MdCategory,
  verified_workers: MdCheckCircle,
  pending_workers: MdHourglassTop,
  available_workers: MdOnlinePrediction,
  booking_completed: MdCheckCircle,
  booking_ongoing: MdSchedule,
  booking_cancelled: MdCancel,
  booking_disputed: MdError,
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
