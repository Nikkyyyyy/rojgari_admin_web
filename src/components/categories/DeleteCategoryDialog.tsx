import { AdminModal } from '../layout/AdminModal'
import type { ServiceCategory } from '../../types/category'

interface DeleteCategoryDialogProps {
  category: ServiceCategory
  onClose: () => void
  onConfirm: () => void
}

export function DeleteCategoryDialog({ category, onClose, onConfirm }: DeleteCategoryDialogProps) {
  return (
    <AdminModal
      title="Delete Category?"
      description={`You are about to delete ${category.name}. Deleting this category will remove it from future bookings. Existing bookings will remain unchanged.`}
      onClose={onClose}
      size="small"
      footer={
        <>
          <button type="button" className="admin-button admin-button--secondary" onClick={onClose}>Cancel</button>
          <button type="button" className="admin-button admin-button--danger" onClick={onConfirm}>Delete</button>
        </>
      }
    />
  )
}
