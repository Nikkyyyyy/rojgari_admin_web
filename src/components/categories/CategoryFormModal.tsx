import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { MdCategory, MdInfoOutline } from 'react-icons/md'
import { AdminModal } from '../layout/AdminModal'
import { normalizeFlutterIconName } from '../../constants/categoryIconOptions'
import type { CategoryFormValues, ServiceCategory } from '../../types/category'
import { CategoryIcon } from '../../utils/categoryIconResolver'

interface CategoryFormModalProps {
  category: ServiceCategory | null
  onClose: () => void
  onSubmit: (values: CategoryFormValues) => void
  /** Suggested order for a new category (usually highest existing order + 1). */
  defaultDisplayOrder?: number
  isSubmitting?: boolean
  submitError?: string | null
}

const emptyValues: CategoryFormValues = {
  name: '',
  iconName: '',
  description: '',
  displayOrder: 0,
}

// How many matching icon names to show in the suggestions dropdown.
const MAX_ICON_SUGGESTIONS = 50

export function CategoryFormModal({
  category,
  onClose,
  onSubmit,
  defaultDisplayOrder = 0,
  isSubmitting = false,
  submitError,
}: CategoryFormModalProps) {
  const [values, setValues] = useState<CategoryFormValues>(() =>
    category
      ? {
          name: category.name,
          iconName: category.iconName,
          description: category.description,
          displayOrder: category.displayOrder,
        }
      : { ...emptyValues, displayOrder: defaultDisplayOrder },
  )
  const [iconNameInput, setIconNameInput] = useState(category?.iconName ?? '')
  const [showSuggestions, setShowSuggestions] = useState(false)
  // Kept as a raw string (not a number) so the field can be cleared and
  // retyped freely — binding a number here makes React leave a stuck leading
  // "0" (e.g. typing 10 shows "010"). Parsed to a number only on submit.
  const [displayOrderInput, setDisplayOrderInput] = useState(
    String(category ? category.displayOrder : defaultDisplayOrder),
  )
  const [errors, setErrors] = useState<{ name?: string; iconName?: string }>({})

  // Full Flutter Material icon catalog (name -> codepoint), loaded lazily so
  // the large map isn't bundled into the main chunk. Until it loads we can't
  // confirm a name is a real icon, so the submit button stays disabled.
  const [iconCatalog, setIconCatalog] = useState<Readonly<Record<string, number>> | null>(null)

  useEffect(() => {
    let isCurrent = true
    import('../../constants/flutterMaterialIconCodepoints').then(({ flutterMaterialIconCodepoints }) => {
      if (isCurrent) setIconCatalog(flutterMaterialIconCodepoints)
    })
    return () => {
      isCurrent = false
    }
  }, [])

  const normalizedIcon = normalizeFlutterIconName(iconNameInput)
  const isKnownIcon = Boolean(iconCatalog && normalizedIcon in iconCatalog)

  // Ranked matches for the typed text: names starting with the query first,
  // then names that merely contain it. This is our own dropdown, so (unlike a
  // native <datalist>) the browser doesn't second-guess the filter.
  const iconSuggestions = useMemo(() => {
    if (!iconCatalog || !normalizedIcon) return []
    const startsWith: string[] = []
    const contains: string[] = []
    for (const key of Object.keys(iconCatalog)) {
      const idx = key.indexOf(normalizedIcon)
      if (idx === 0) startsWith.push(key)
      else if (idx > 0) contains.push(key)
    }
    return [...startsWith, ...contains].slice(0, MAX_ICON_SUGGESTIONS)
  }, [iconCatalog, normalizedIcon])

  const updateValue = <Key extends keyof CategoryFormValues>(key: Key, value: CategoryFormValues[Key]) => {
    setValues((current) => ({ ...current, [key]: value }))
    if (key === 'name') setErrors((current) => ({ ...current, name: undefined }))
  }

  const selectIcon = (name: string) => {
    setIconNameInput(name)
    setShowSuggestions(false)
    setErrors((current) => ({ ...current, iconName: undefined }))
  }

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = {
      name: values.name.trim() ? undefined : 'Category name is required.',
      iconName: !iconNameInput.trim()
        ? 'Icon name is required.'
        : !isKnownIcon
          ? 'Choose a valid Material icon, e.g. cleaning_services.'
          : undefined,
    }
    setErrors(nextErrors)
    if (nextErrors.name || nextErrors.iconName) return
    onSubmit({
      ...values,
      name: values.name.trim(),
      iconName: normalizedIcon,
      description: values.description.trim(),
      displayOrder: Math.max(0, Math.trunc(Number(displayOrderInput)) || 0),
    })
  }

  const fieldDescription = (field: 'name') => (errors[field] ? `${field}-error` : undefined)

  return (
    <AdminModal
      title={category ? 'Edit Category' : 'Add New Category'}
      onClose={onClose}
      footer={
        <>
          <button
            type="button"
            className="admin-button admin-button--secondary"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            form="category-form"
            className="admin-button admin-button--primary"
            disabled={isSubmitting || !iconCatalog}
          >
            {isSubmitting ? 'Saving…' : category ? 'Update Category' : 'Add Category'}
          </button>
        </>
      }
    >
      <form id="category-form" className="category-form" onSubmit={submitForm} noValidate>
        {submitError && (
          <p className="category-field-error" role="alert">
            {submitError}
          </p>
        )}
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
          <span>Icon Name <b aria-hidden="true">*</b></span>
          <span className="category-icon-input">
            <span className="category-icon-search">
              <input
                autoComplete="off"
                value={iconNameInput}
                onChange={(event) => {
                  setIconNameInput(event.target.value)
                  setShowSuggestions(true)
                  setErrors((current) => ({ ...current, iconName: undefined }))
                }}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setShowSuggestions(false)}
                placeholder="Search Material icons, e.g. cleaning_services"
                aria-invalid={Boolean(errors.iconName)}
                aria-describedby={errors.iconName ? 'iconName-error' : 'category-icon-help'}
              />
              {showSuggestions && iconSuggestions.length > 0 && iconCatalog && (
                <ul className="category-icon-suggestions" role="listbox">
                  {iconSuggestions.map((name) => (
                    <li key={name}>
                      <button
                        type="button"
                        className="category-icon-suggestion"
                        // onMouseDown fires before the input's blur, and
                        // preventDefault keeps focus so the click registers.
                        onMouseDown={(event) => {
                          event.preventDefault()
                          selectIcon(name)
                        }}
                      >
                        <span className="category-material-icon" aria-hidden="true">
                          {String.fromCodePoint(iconCatalog[name])}
                        </span>
                        <span>{name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </span>
            <span
              className="category-icon-preview"
              role="img"
              aria-label={isKnownIcon ? `${normalizedIcon} icon preview` : 'Icon preview unavailable'}
            >
              {isKnownIcon ? <CategoryIcon iconKey={normalizedIcon} /> : <MdCategory aria-hidden="true" />}
            </span>
          </span>
          {errors.iconName && <small id="iconName-error" className="category-field-error">{errors.iconName}</small>}
          <small id="category-icon-help">
            Type to search any Flutter Material icon name, then pick a suggestion. The preview confirms it renders.
          </small>
        </label>

        <div className="category-icon-note">
          <MdInfoOutline aria-hidden="true" />
          <p>
            <strong>Any Flutter Material icon works.</strong>
            <br />
            Start typing and choose from the matching icons below the field.
          </p>
        </div>

        <label>
          <span>Display Order</span>
          <input
            type="number"
            min={0}
            inputMode="numeric"
            autoComplete="off"
            value={displayOrderInput}
            onChange={(event) => setDisplayOrderInput(event.target.value)}
            placeholder="0"
          />
          <small>Lower numbers appear first in the app.</small>
        </label>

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
