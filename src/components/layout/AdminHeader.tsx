import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { MdKeyboardArrowDown, MdMenu } from 'react-icons/md'
import type { AdminNotification, AdminProfile } from '../../types/admin'
import { AdminAvatar } from './AdminAvatar'
import { AdminProfileMenu } from './AdminProfileMenu'
import { NotificationButton } from './NotificationButton'

interface AdminHeaderProps {
  admin: AdminProfile
  notifications: AdminNotification[]
  menuButtonRef: RefObject<HTMLButtonElement | null>
  onMenuClick: () => void
  onOpenProfile: () => void
  onOpenChangePassword: () => void
  onViewProfilePhoto: () => void
  onHelp: () => void
  onLogout: () => void
}

export function AdminHeader({
  admin,
  notifications,
  menuButtonRef,
  onMenuClick,
  onOpenProfile,
  onOpenChangePassword,
  onViewProfilePhoto,
  onHelp,
  onLogout,
}: AdminHeaderProps) {
  const [profileOpen, setProfileOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const controlsRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!controlsRef.current?.contains(event.target as Node)) {
        setProfileOpen(false)
        setNotificationsOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setProfileOpen(false)
        setNotificationsOpen(false)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <header className="admin-header">
      <button
        ref={menuButtonRef}
        type="button"
        className="admin-header__menu-button"
        onClick={onMenuClick}
        aria-label="Toggle admin navigation"
      >
        <MdMenu aria-hidden="true" />
      </button>

      <div className="admin-header__future-slot" aria-hidden="true" />

      <div ref={controlsRef} className="admin-header__controls">
        <NotificationButton
          count={admin.notificationCount}
          notifications={notifications}
          open={notificationsOpen}
          onToggle={() => {
            setNotificationsOpen((current) => !current)
            setProfileOpen(false)
          }}
        />

        <div className="admin-profile-control">
          <div className="admin-profile-actions">
            <button
              type="button"
              className="admin-profile-photo-button"
              onClick={onViewProfilePhoto}
              aria-label={admin.avatarUrl ? 'View full profile photo' : 'Open profile to add a photo'}
            >
              <AdminAvatar admin={admin} size="small" />
            </button>
            <button
              type="button"
              className="admin-profile-button"
              onClick={() => {
                setProfileOpen((current) => !current)
                setNotificationsOpen(false)
              }}
              aria-label="Open admin profile menu"
              aria-haspopup="menu"
              aria-expanded={profileOpen}
            >
              <span className="admin-profile-button__name">{admin.name}</span>
              <MdKeyboardArrowDown
                className={profileOpen ? 'is-open' : undefined}
                aria-hidden="true"
              />
            </button>
          </div>
          <AdminProfileMenu
            admin={admin}
            open={profileOpen}
            onClose={() => setProfileOpen(false)}
            onOpenProfile={() => {
              setProfileOpen(false)
              onOpenProfile()
            }}
            onOpenChangePassword={() => {
              setProfileOpen(false)
              onOpenChangePassword()
            }}
            onViewProfilePhoto={() => {
              setProfileOpen(false)
              onViewProfilePhoto()
            }}
            onHelp={() => {
              setProfileOpen(false)
              onHelp()
            }}
            onLogout={() => {
              setProfileOpen(false)
              onLogout()
            }}
          />
        </div>
      </div>
    </header>
  )
}
