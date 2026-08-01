import type { WorkerListItem } from '../../types/worker'
import { AdminModal } from '../layout/AdminModal'

interface WorkerStatusDialogProps {
  worker: WorkerListItem
  onClose: () => void
  onConfirm: () => void
}

export function WorkerStatusDialog({ worker, onClose, onConfirm }: WorkerStatusDialogProps) {
  const isDeactivating = worker.accountStatus === 'active'
  const actionLabel = isDeactivating ? 'Mark Inactive' : 'Reactivate Worker'

  return (
    <AdminModal
      title={isDeactivating ? 'Mark Worker as Inactive?' : 'Reactivate Worker?'}
      description={
        isDeactivating
          ? 'This changes the worker state only in the temporary frontend preview.'
          : 'This restores the worker only in the temporary frontend preview.'
      }
      size="small"
      onClose={onClose}
      footer={
        <>
          <button type="button" className="admin-button admin-button--secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className={`admin-button ${isDeactivating ? 'admin-button--danger' : 'admin-button--primary'}`}
            onClick={onConfirm}
          >
            {actionLabel}
          </button>
        </>
      }
    >
      <p className="worker-status-dialog__message">
        {worker.name} will appear as {isDeactivating ? 'inactive' : 'active'} until the page is refreshed.
        No backend data will be changed.
      </p>
    </AdminModal>
  )
}
