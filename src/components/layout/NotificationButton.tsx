import { MdNotificationsNone } from 'react-icons/md'
import type { AdminNotification } from '../../types/admin'

interface NotificationButtonProps {
  count: number
  notifications: AdminNotification[]
  open: boolean
  onToggle: () => void
}

export function NotificationButton({
  count,
  notifications,
  open,
  onToggle,
}: NotificationButtonProps) {
  return (
    <div className="notification-control">
      <button
        type="button"
        className="notification-button"
        onClick={onToggle}
        aria-label={`Notifications, ${count} unread`}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <MdNotificationsNone aria-hidden="true" />
        {count > 0 && <span className="notification-button__badge">{count}</span>}
      </button>

      {open && (
        <div className="notification-menu" role="menu" aria-label="Admin notifications">
          <div className="notification-menu__header">
            <strong>Notifications</strong>
            <span>{count} unread</span>
          </div>
          <div className="notification-menu__list">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className="notification-menu__item"
                role="menuitem"
                tabIndex={0}
              >
                <span className="notification-menu__dot" aria-hidden="true" />
                <div>
                  <p>{notification.title}</p>
                  <span>{notification.timeLabel}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="notification-menu__footnote">
            Notification center will be implemented later.
          </p>
        </div>
      )}
    </div>
  )
}
