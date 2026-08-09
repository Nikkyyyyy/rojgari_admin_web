import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { MdAdd } from 'react-icons/md'
import { BookingPagination } from '../../components/bookings/BookingPagination'
import { CategoryFormModal } from '../../components/categories/CategoryFormModal'
import { CategoryList } from '../../components/categories/CategoryList'
import { CategoryToolbar } from '../../components/categories/CategoryToolbar'
import { AdminDataStatePanel } from '../../components/layout/AdminDataStatePanel'
import type { AdminDataState } from '../../components/layout/AdminDataStatePanel'
import { AdminPageHeader } from '../../components/layout/AdminPageHeader'
import { createCategory, getCategories, setCategoryActive, updateCategory } from '../../services/categoryService'
import { CategoryStatusDialog } from '../../components/categories/CategoryStatusDialog'
import type { CategoryFormValues, ServiceCategory } from '../../types/category'
import '../../styles/categories.css'

const pageSize = 10

export function CategoriesPage() {
  const panelRef = useRef<HTMLElement>(null)
  const [categories, setCategories] = useState<ServiceCategory[]>([])
  const [search, setSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<ServiceCategory | null>(null)
  const [dataState, setDataState] = useState<AdminDataState>('loading')
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [togglingCategory, setTogglingCategory] = useState<ServiceCategory | null>(null)
const [isTogglingStatus, setIsTogglingStatus] = useState(false)
const [toggleError, setToggleError] = useState<string | null>(null)

const closeStatusDialog = () => {
  if (isTogglingStatus) return
  setTogglingCategory(null)
  setToggleError(null)
}

const confirmToggleStatus = async () => {
  if (!togglingCategory) return
  setIsTogglingStatus(true)
  setToggleError(null)
  try {
    await setCategoryActive(togglingCategory.id, !togglingCategory.isActive)
    await loadCategories(true)
    setTogglingCategory(null)
  } catch (error) {
    setToggleError(error instanceof Error ? error.message : "Unable to update this category's status.")
  } finally {
    setIsTogglingStatus(false)
  }
}

  // `silent` reloads (after a create/update/delete) refresh the list without
  // flipping the whole panel back to the loading state. This deliberately does
  // not set 'loading' itself — the initial state is already 'loading', and the
  // retry/refresh handlers set it — so it never calls setState synchronously
  // inside the mount effect below.
  const loadCategories = useCallback(async (silent = false) => {
    try {
      const list = await getCategories()
      setCategories(list)
      if (!silent) setDataState('ready')
    } catch {
      if (!silent) setDataState('error')
    }
  }, [])

  // Also used directly as the header's refresh handler - blanks the page
  // and shows the loading state the same way the initial load does, rather
  // than quietly swapping data in behind a spinner.
  const retryLoad = () => {
    setDataState('loading')
    void loadCategories()
  }

  // Initial load. setState lives inside the promise callbacks (not the effect
  // body) so it doesn't fire synchronously on mount.
  useEffect(() => {
    let active = true
    getCategories()
      .then((list) => {
        if (!active) return
        setCategories(list)
        setDataState('ready')
      })
      .catch(() => {
        if (active) setDataState('error')
      })
    return () => {
      active = false
    }
  }, [])

  const filteredCategories = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()
    return categories.filter((category) => {
      const matchesSearch = !normalizedSearch || [category.name, category.description].some((value) => value.toLowerCase().includes(normalizedSearch))
      return matchesSearch
    })
  }, [categories, search])

  // New categories default to the end of the list.
  const nextDisplayOrder = useMemo(
    () => categories.reduce((max, category) => Math.max(max, category.displayOrder), -1) + 1,
    [categories],
  )

  const totalPages = Math.max(1, Math.ceil(filteredCategories.length / pageSize))
  const visiblePage = Math.min(currentPage, totalPages)
  const startIndex = (visiblePage - 1) * pageSize
  const visibleCategories = filteredCategories.slice(startIndex, startIndex + pageSize)

  const openAddModal = () => {
    setSaveError(null)
    setEditingCategory(null)
    setIsFormOpen(true)
  }

  const openEditModal = (category: ServiceCategory) => {
    setSaveError(null)
    setEditingCategory(category)
    setIsFormOpen(true)
  }

  const closeForm = () => {
    if (isSaving) return
    setIsFormOpen(false)
    setEditingCategory(null)
    setSaveError(null)
  }

  const saveCategory = async (values: CategoryFormValues) => {
    setIsSaving(true)
    setSaveError(null)
    try {
      if (editingCategory) {
        await updateCategory(editingCategory.id, values)
      } else {
        await createCategory(values)
        setCurrentPage(1)
      }
      await loadCategories(true)
      setIsFormOpen(false)
      setEditingCategory(null)
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'Something went wrong. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  const changePage = (page: number) => {
    setCurrentPage(Math.min(Math.max(page, 1), totalPages))
    requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  if (dataState !== 'ready') {
    return (
      <>
        <AdminPageHeader title="Categories" description="Manage all service categories available in the app." />
        <AdminDataStatePanel state={dataState} resourceName="categories" onRetry={retryLoad} />
      </>
    )
  }

  return (
    <div className="categories-content">
      <AdminPageHeader
        title="Categories"
        description="Manage all service categories available in the app."
        onRefresh={retryLoad}
        actions={
          <button type="button" className="category-add-button" onClick={openAddModal}>
            <MdAdd aria-hidden="true" /> Add Category
          </button>
        }
      />
      <section ref={panelRef} className="categories-panel" aria-label="Categories management">
        <CategoryToolbar
          search={search}
          onSearchChange={(value) => { setSearch(value); setCurrentPage(1) }}
        />
        <CategoryList categories={visibleCategories} startIndex={startIndex} onEdit={openEditModal} onToggleActive={setTogglingCategory} />
          <BookingPagination
            currentPage={visiblePage}
            pageSize={pageSize}
            totalItems={filteredCategories.length}
            totalPages={totalPages}
            onChange={changePage}
            ariaLabel="Categories pagination"
            itemLabel="categories"
        />
      </section>

      {isFormOpen && (
        <CategoryFormModal
          category={editingCategory}
          defaultDisplayOrder={nextDisplayOrder}
          isSubmitting={isSaving}
          submitError={saveError}
          onClose={closeForm}
          onSubmit={saveCategory}
        />
      )}

      {togglingCategory && (
        <CategoryStatusDialog
          category={togglingCategory}
          isSubmitting={isTogglingStatus}
          errorMessage={toggleError}
          onClose={closeStatusDialog}
          onConfirm={confirmToggleStatus}
        />
      )}
    </div>
  )
}
