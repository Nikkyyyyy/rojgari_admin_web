import { AdminModal } from './AdminModal'

interface SessionExpiredModalProps {
  onConfirm: () => void
}

export function SessionExpiredModal({ onConfirm }: SessionExpiredModalProps) {
  return (
    <AdminModal
      title="Login expired"
      description="Login expired, please login again."
      onClose={onConfirm}
      size="small"
      footer={
        <button type="button" className="admin-button admin-button--primary" onClick={onConfirm}>
          OK
        </button>
      }
    />
  )
}
