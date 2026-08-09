import { AdminModal } from '../layout/AdminModal'
import type { ServiceCategory } from '../../types/category'

interface CategoryStatusDialogProps {
  category: ServiceCategory
  onClose: () => void
  onConfirm: () => void
  isSubmitting?: boolean
  errorMessage?: string | null
}

export function CategoryStatusDialog({
  category,
  onClose,
  onConfirm,
  isSubmitting = false,
  errorMessage,
}: CategoryStatusDialogProps) {
  const isDeactivating = category.isActive

  return (
    <AdminModal
      title={isDeactivating ? 'Deactivate Category?' : 'Activate Category?'}
      description={
        isDeactivating
          ? `${category.name} will no longer appear in the customer or worker apps. Deactivating doesn't delete anything, so it won't affect workers who already have it on their profile.`
          : `${category.name} will become visible in the customer and worker apps again.`
      }
      size="small"
      onClose={onClose}
      footer={
        <>
          <button type="button" className="admin-button admin-button--secondary" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </button>
          <button
            type="button"
            className={`admin-button ${isDeactivating ? 'admin-button--danger' : 'admin-button--primary'}`}
            onClick={onConfirm}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving…' : isDeactivating ? 'Deactivate' : 'Activate'}
          </button>
        </>
      }
    >
      {errorMessage && (
        <p className="category-field-error" role="alert">
          {errorMessage}
        </p>
      )}
    </AdminModal>
  )
}