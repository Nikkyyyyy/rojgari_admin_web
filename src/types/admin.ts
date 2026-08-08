import type { IconType } from 'react-icons'

// Frontend view-model types. Backend response mapping will be added only after
// the admin API contract is approved.
export interface AdminProfile {
  id: string
  name: string
  email: string
  phoneNumber: string
  initials: string
  avatarUrl: string | null
  notificationCount: number
}

export interface AdminProfileUpdateInput {
  name: string
  email: string
  phoneNumber: string
  avatarUrl: string | null
  /** A newly selected avatar file to upload, if the admin changed their photo. */
  photoFile?: File | null
}

export interface AdminNavigationItem {
  label: string
  path: string
  icon: IconType
}

export interface AdminNotification {
  id: string
  title: string
  timeLabel: string
  isUnread: boolean
}
