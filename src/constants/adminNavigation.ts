import {
  MdCalendarMonth,
  MdCategory,
  MdDashboard,
  MdInsertChartOutlined,
  MdPeopleOutline,
  MdSettings,
  MdVerifiedUser,
} from 'react-icons/md'
import type { AdminNavigationItem } from '../types/admin'

export const adminNavigation: AdminNavigationItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: MdDashboard },
  { label: 'Worker Verification', path: '/worker-verification', icon: MdVerifiedUser },
  { label: 'Workers', path: '/workers', icon: MdPeopleOutline },
  { label: 'Bookings', path: '/bookings', icon: MdCalendarMonth },
  { label: 'Categories', path: '/categories', icon: MdCategory },
  { label: 'Reports', path: '/reports', icon: MdInsertChartOutlined },
  { label: 'Settings', path: '/settings', icon: MdSettings },
]
