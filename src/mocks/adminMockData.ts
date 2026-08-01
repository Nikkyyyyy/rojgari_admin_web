import type { AdminNotification, AdminProfile } from '../types/admin'

export const mockAdminProfile: AdminProfile = {
  id: 'mock-admin',
  name: 'Admin',
  email: 'admin@rojgari.com',
  phoneNumber: '9800000000',
  initials: 'AD',
  avatarUrl: null,
  notificationCount: 3,
}

export const mockAdminNotifications: AdminNotification[] = [
  {
    id: 'notification-1',
    title: 'New worker verification submitted.',
    timeLabel: 'Just now',
    isUnread: true,
  },
  {
    id: 'notification-2',
    title: 'Booking status updated.',
    timeLabel: '18 min ago',
    isUnread: true,
  },
  {
    id: 'notification-3',
    title: 'Category updated.',
    timeLabel: '1 hr ago',
    isUnread: true,
  },
]
