import { AdminModal } from '../layout/AdminModal'
import type { ServiceCategory } from '../../types/category'

interface DeleteCategoryDialogProps {
  category: ServiceCategory
  onClose: () => void
  onConfirm: () => void
  isDeleting?: boolean
  errorMessage?: string | null
}

export function DeleteCategoryDialog({
  category,
  onClose,
  onConfirm,
  isDeleting = false,
  errorMessage,
}: DeleteCategoryDialogProps) {
  return (
    <AdminModal
      title="Delete Category?"
      description={`You are about to permanently delete ${category.name}. This cannot be undone. A category already used by existing bookings cannot be deleted.`}
      onClose={onClose}
      size="small"
      footer={
        <>
          <button
            type="button"
            className="admin-button admin-button--secondary"
            onClick={onClose}
            disabled={isDeleting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="admin-button admin-button--danger"
            onClick={onConfirm}
            disabled={isDeleting}
          >
            {isDeleting ? 'Deleting…' : 'Delete'}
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
