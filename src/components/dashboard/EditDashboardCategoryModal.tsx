import { useState } from 'react'
import type { FormEvent } from 'react'
import { MdCategory } from 'react-icons/md'
import { FormField } from '../auth/FormField'
import type { DashboardCategorySummary } from '../../types/dashboard'
import { CategoryIcon } from '../../utils/categoryIconResolver'
import { AdminModal } from '../layout/AdminModal'

interface EditDashboardCategoryModalProps {
  category: DashboardCategorySummary
  onClose: () => void
  onSave: (category: DashboardCategorySummary) => void
}

export function EditDashboardCategoryModal({
  category,
  onClose,
  onSave,
}: EditDashboardCategoryModalProps) {
  const [name, setName] = useState(category.category)
  const [nameError, setNameError] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const normalizedName = name.trim()
    if (normalizedName.length < 2) {
      setNameError('Category name must contain at least 2 characters.')
      return
    }

    // BACKEND INTEGRATION TODO:
    // Replace this in-memory edit with the approved category-management
    // service after the backend update contract is confirmed.
    onSave({ ...category, category: normalizedName })
  }

  return (
    <AdminModal
      title="Edit Category"
      description="Update this category for the frontend dashboard preview."
      onClose={onClose}
      footer={
        <>
          <button type="button" className="admin-button admin-button--secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            type="submit"
            form="edit-dashboard-category-form"
            className="admin-button admin-button--primary"
          >
            Save Changes
          </button>
        </>
      }
    >
      <form
        id="edit-dashboard-category-form"
        className="edit-dashboard-category-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="edit-dashboard-category-preview">
          <span className={`dashboard-category-icon dashboard-category-icon--${category.iconKey}`}>
            <CategoryIcon iconKey={category.iconKey} />
          </span>
          <div>
            <strong>{name.trim() || 'Category name'}</strong>
            <span>{category.totalWorkers} workers currently listed</span>
          </div>
        </div>
        <FormField
          label="Category Name"
          name="dashboard-category-name"
          value={name}
          onChange={(event) => {
            setName(event.target.value)
            setNameError('')
          }}
          autoComplete="off"
          icon={<MdCategory aria-hidden="true" />}
          error={nameError}
        />
        <p className="edit-dashboard-category-note">
          Worker totals and the semantic icon key come from backend-managed category data and are
          not editable here.
        </p>
      </form>
    </AdminModal>
  )
}
