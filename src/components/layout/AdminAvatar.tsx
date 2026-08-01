import type { AdminProfile } from '../../types/admin'

interface AdminAvatarProps {
  admin: AdminProfile
  size?: 'small' | 'medium' | 'large'
}

export function AdminAvatar({ admin, size = 'medium' }: AdminAvatarProps) {
  return (
    <span
      className={`admin-avatar admin-avatar--${size}`}
      role="img"
      aria-label={`${admin.name} avatar`}
    >
      {admin.avatarUrl ? <img src={admin.avatarUrl} alt="" /> : admin.initials}
    </span>
  )
}
