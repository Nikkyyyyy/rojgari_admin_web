import type { AdminProfile } from '../../types/admin'
import { AdminModal } from './AdminModal'

interface ProfileImageModalProps {
  admin: AdminProfile
  onClose: () => void
}

export function ProfileImageModal({ admin, onClose }: ProfileImageModalProps) {
  if (!admin.avatarUrl) return null

  return (
    <AdminModal
      title="Profile Photo"
      description={`${admin.name}'s current admin profile photo.`}
      onClose={onClose}
    >
      <div className="profile-image-viewer">
        <img src={admin.avatarUrl} alt={`${admin.name} profile`} />
      </div>
    </AdminModal>
  )
}
