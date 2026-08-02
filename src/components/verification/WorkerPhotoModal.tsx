import type { WorkerVerificationApplication } from '../../types/verification'
import { AdminModal } from '../layout/AdminModal'

interface WorkerPhotoModalProps {
  application: WorkerVerificationApplication
  onClose: () => void
}

export function WorkerPhotoModal({ application, onClose }: WorkerPhotoModalProps) {
  return (
    <AdminModal
      title="Worker Photo"
      description={`${application.name}'s submitted worker profile photo.`}
      onClose={onClose}
    >
      <div className="profile-image-viewer">
        <img src={application.avatarUrl} alt={`${application.name} profile`} />
      </div>
    </AdminModal>
  )
}

