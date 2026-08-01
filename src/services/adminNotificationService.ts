import type { AdminNotification } from '../types/admin'

export class AdminNotificationServiceNotImplementedError extends Error {
  constructor(operation: string) {
    super(`${operation} requires an approved admin notification backend contract.`)
    this.name = 'AdminNotificationServiceNotImplementedError'
  }
}

// BACKEND INTEGRATION TODO:
// Load unread count and notification items from the backend.
//
// Keep:
// - pagination
// - unread state
// - mark-as-read actions
// - real-time update handling
// inside the notification service layer.
export async function loadAdminNotifications(): Promise<AdminNotification[]> {
  throw new AdminNotificationServiceNotImplementedError('Loading notifications')
}

export async function markAdminNotificationRead(notificationId: string): Promise<never> {
  void notificationId
  throw new AdminNotificationServiceNotImplementedError('Marking a notification as read')
}
