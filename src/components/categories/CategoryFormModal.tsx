import { useState } from 'react'
import type { FormEvent } from 'react'
import { MdCategory, MdInfoOutline } from 'react-icons/md'
import { AdminModal } from '../layout/AdminModal'
import { categoryIconOptions, resolveCategoryIconKey } from '../../constants/categoryIconOptions'
import type { CategoryFormValues, ServiceCategory } from '../../types/category'
import { CategoryIcon } from '../../utils/categoryIconResolver'

interface CategoryFormModalProps {
  category: ServiceCategory | null
  onClose: () => void
  onSubmit: (values: CategoryFormValues) => void
}

const emptyValues: CategoryFormValues = {
  name: '',
  iconName: 'plumbing',
  description: '',
}

export function CategoryFormModal({ category, onClose, onSubmit }: CategoryFormModalProps) {
  const [values, setValues] = useState<CategoryFormValues>(() => category ? {
    name: category.name,
    iconName: category.iconName,
    description: category.description,
  } : emptyValues)
  const [iconNameInput, setIconNameInput] = useState(category?.iconName ?? '')
  const [errors, setErrors] = useState<{ name?: string; iconName?: string }>({})
  const resolvedIconKey = resolveCategoryIconKey(iconNameInput)

  const updateValue = <Key extends keyof CategoryFormValues>(key: Key, value: CategoryFormValues[Key]) => {
    setValues((current) => ({ ...current, [key]: value }))
    if (key === 'name') setErrors((current) => ({ ...current, name: undefined }))
  }

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = {
      name: values.name.trim() ? undefined : 'Category name is required.',
      iconName: !iconNameInput.trim()
        ? 'Flutter icon name is required.'
        : !resolvedIconKey
          ? 'Use a valid Flutter icon name, such as Icons.cleaning_services.'
          : undefined,
    }
    setErrors(nextErrors)
    if (nextErrors.name || nextErrors.iconName || !resolvedIconKey) return
    onSubmit({ ...values, name: values.name.trim(), iconName: resolvedIconKey, description: values.description.trim() })
  }

  const fieldDescription = (field: 'name') => errors[field] ? `${field}-error` : undefined

  return (
    <AdminModal
      title={category ? 'Edit Category' : 'Add New Category'}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="admin-button admin-button--secondary" onClick={onClose}>Cancel</button>
          <button type="submit" form="category-form" className="admin-button admin-button--primary">{category ? 'Update Category' : 'Add Category'}</button>
        </>
      }
    >
      <form id="category-form" className="category-form" onSubmit={submitForm} noValidate>
        <label>
          <span>Category Name <b aria-hidden="true">*</b></span>
          <input
            autoComplete="off"
            value={values.name}
            onChange={(event) => updateValue('name', event.target.value)}
            placeholder="Enter category name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={fieldDescription('name')}
          />
          {errors.name && <small id="name-error" className="category-field-error">{errors.name}</small>}
        </label>

        <label>
          <span>Flutter Icon Name <b aria-hidden="true">*</b></span>
          <span className="category-icon-input">
            <input
              autoComplete="off"
              list="category-flutter-icon-options"
              value={iconNameInput}
              onChange={(event) => {
                setIconNameInput(event.target.value)
                setErrors((current) => ({ ...current, iconName: undefined }))
              }}
              placeholder="Enter Flutter icon name"
              aria-invalid={Boolean(errors.iconName)}
              aria-describedby={errors.iconName ? 'iconName-error' : 'category-icon-help'}
            />
            <datalist id="category-flutter-icon-options">
              {categoryIconOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </datalist>
            <span className="category-icon-preview" role="img" aria-label={resolvedIconKey ? `${resolvedIconKey} icon preview` : 'Icon preview unavailable'}>
              {resolvedIconKey ? <CategoryIcon iconKey={resolvedIconKey} /> : <MdCategory aria-hidden="true" />}
            </span>
          </span>
          {errors.iconName && <small id="iconName-error" className="category-field-error">{errors.iconName}</small>}
          <small id="category-icon-help">
            Enter any Flutter Material icon name, for example Icons.cleaning_services or Icons.home_repair_service.
          </small>
        </label>

        <div className="category-icon-note">
          <MdInfoOutline aria-hidden="true" />
          <p><strong>Use any Flutter Material icon name.</strong><br />The matching icon preview appears automatically.</p>
        </div>

        <label>
          <span>Description</span>
          <span className="category-description-field">
            <textarea
              value={values.description}
              maxLength={150}
              onChange={(event) => updateValue('description', event.target.value)}
              placeholder="Enter category description"
            />
            <small>{values.description.length}/150</small>
          </span>
        </label>
      </form>
    </AdminModal>
  )
}
