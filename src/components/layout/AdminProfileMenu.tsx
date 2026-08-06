import {
  MdHelpOutline,
  MdLockOutline,
  MdLogout,
  MdPersonAdd,
  MdPersonOutline,
  MdSettings,
} from 'react-icons/md'
import { NavLink } from 'react-router-dom'
import type { AdminProfile } from '../../types/admin'
import { AdminAvatar } from './AdminAvatar'

interface AdminProfileMenuProps {
  admin: AdminProfile
  open: boolean
  onClose: () => void
  onOpenProfile: () => void
  onOpenChangePassword: () => void
  onViewProfilePhoto: () => void
  onHelp: () => void
  onLogout: () => void
}

export function AdminProfileMenu({
  admin,
  open,
  onClose,
  onOpenProfile,
  onOpenChangePassword,
  onViewProfilePhoto,
  onHelp,
  onLogout,
}: AdminProfileMenuProps) {
  if (!open) return null

  return (
    <div className="admin-profile-menu" role="menu" aria-label="Admin profile menu">
      <div className="admin-profile-menu__header">
        <button
          type="button"
          className="admin-profile-menu__avatar-button"
          onClick={onViewProfilePhoto}
          aria-label={admin.avatarUrl ? 'View full profile photo' : 'Open profile to add a photo'}
        >
          <AdminAvatar admin={admin} size="large" />
        </button>
        <div>
          <strong>{admin.name}</strong>
          <span>{admin.email}</span>
        </div>
      </div>

      <div className="admin-profile-menu__group">
        <button type="button" role="menuitem" onClick={onOpenProfile}>
          <MdPersonOutline aria-hidden="true" />
          <span>Profile</span>
        </button>
        <button type="button" role="menuitem" onClick={onOpenChangePassword}>
          <MdLockOutline aria-hidden="true" />
          <span>Change Password</span>
        </button>
      </div>

      <div className="admin-profile-menu__group admin-profile-menu__group--divided">
        <NavLink
          to="/signup"
          role="menuitem"
          onClick={onClose}
          className={({ isActive }) => (isActive ? 'is-active' : undefined)}
        >
          <MdPersonAdd aria-hidden="true" />
          <span>Create Admin Account</span>
        </NavLink>
        <NavLink
          to="/settings"
          role="menuitem"
          onClick={onClose}
          className={({ isActive }) => (isActive ? 'is-active' : undefined)}
        >
          <MdSettings aria-hidden="true" />
          <span>System Settings</span>
        </NavLink>
        <button type="button" role="menuitem" onClick={onHelp}>
          <MdHelpOutline aria-hidden="true" />
          <span>Help &amp; Support</span>
        </button>
      </div>

      <div className="admin-profile-menu__group admin-profile-menu__group--divided">
        <button type="button" role="menuitem" className="danger" onClick={onLogout}>
          <MdLogout aria-hidden="true" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  )
}
