import { useMemo, useRef, useState } from 'react'
import { MdAdd } from 'react-icons/md'
import { BookingPagination } from '../../components/bookings/BookingPagination'
import { CategoryFormModal } from '../../components/categories/CategoryFormModal'
import { CategoryList } from '../../components/categories/CategoryList'
import { CategoryToolbar } from '../../components/categories/CategoryToolbar'
import { DeleteCategoryDialog } from '../../components/categories/DeleteCategoryDialog'
import { AdminDataStatePanel } from '../../components/layout/AdminDataStatePanel'
import type { AdminDataState } from '../../components/layout/AdminDataStatePanel'
import { AdminPageHeader } from '../../components/layout/AdminPageHeader'
import { categoriesMockData } from '../../mocks/categoriesMockData'
import type { CategoryFormValues, ServiceCategory } from '../../types/category'
import '../../styles/categories.css'

const pageSize = 10

export function CategoriesPage() {
  const panelRef = useRef<HTMLElement>(null)
  const [categories, setCategories] = useState<ServiceCategory[]>(() => [...categoriesMockData])
  const [search, setSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<ServiceCategory | null>(null)
  const [deletingCategory, setDeletingCategory] = useState<ServiceCategory | null>(null)
  const [dataState, setDataState] = useState<AdminDataState>('ready')

  const filteredCategories = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()
    return categories.filter((category) => {
      const matchesSearch = !normalizedSearch || [category.name, category.description].some((value) => value.toLowerCase().includes(normalizedSearch))
      return matchesSearch
    })
  }, [categories, search])

  const totalPages = Math.max(1, Math.ceil(filteredCategories.length / pageSize))
  const visiblePage = Math.min(currentPage, totalPages)
  const startIndex = (visiblePage - 1) * pageSize
  const visibleCategories = filteredCategories.slice(startIndex, startIndex + pageSize)

  const openAddModal = () => {
    setEditingCategory(null)
    setIsFormOpen(true)
  }

  const openEditModal = (category: ServiceCategory) => {
    setEditingCategory(category)
    setIsFormOpen(true)
  }

  const saveCategory = (values: CategoryFormValues) => {
    if (editingCategory) {
      setCategories((current) => current.map((category) => category.id === editingCategory.id ? { ...category, ...values } : category))
    } else {
      setCategories((current) => [{ id: `cat-${Date.now()}`, workerCount: 0, ...values }, ...current])
      setCurrentPage(1)
    }
    setIsFormOpen(false)
    setEditingCategory(null)
  }

  const deleteCategory = () => {
    if (!deletingCategory) return
    setCategories((current) => current.filter((category) => category.id !== deletingCategory.id))
    setDeletingCategory(null)
  }

  const changePage = (page: number) => {
    setCurrentPage(Math.min(Math.max(page, 1), totalPages))
    requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  if (dataState !== 'ready') {
    return (
      <>
        <AdminPageHeader title="Categories" description="Manage all service categories available in the app." />
        <AdminDataStatePanel state={dataState} resourceName="categories" onRetry={() => setDataState('ready')} />
      </>
    )
  }

  return (
    <div className="categories-content">
      <AdminPageHeader
        title="Categories"
        description="Manage all service categories available in the app."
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
        <CategoryList categories={visibleCategories} startIndex={startIndex} onEdit={openEditModal} onDelete={setDeletingCategory} />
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
          onClose={() => { setIsFormOpen(false); setEditingCategory(null) }}
          onSubmit={saveCategory}
        />
      )}
      {deletingCategory && <DeleteCategoryDialog category={deletingCategory} onClose={() => setDeletingCategory(null)} onConfirm={deleteCategory} />}
    </div>
  )
}
