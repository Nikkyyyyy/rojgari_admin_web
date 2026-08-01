import { MdLogout } from 'react-icons/md'
import { AdminModal } from './AdminModal'

interface LogoutConfirmationModalProps {
  onCancel: () => void
  onConfirm: () => void
}

export function LogoutConfirmationModal({
  onCancel,
  onConfirm,
}: LogoutConfirmationModalProps) {
  return (
    <AdminModal
      title="Confirm Logout"
      description="Are you sure you want to leave the Rojgari Admin Portal?"
      onClose={onCancel}
      size="small"
      footer={
        <>
          <button type="button" className="admin-button admin-button--secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="admin-button admin-button--danger" onClick={onConfirm}>
            <MdLogout aria-hidden="true" />
            Logout
          </button>
        </>
      }
    />
  )
}

