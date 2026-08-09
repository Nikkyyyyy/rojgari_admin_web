import { MdCategory, MdEdit, MdToggleOff, MdToggleOn } from 'react-icons/md'
import type { ServiceCategory } from '../../types/category'
import { CategoryIcon } from '../../utils/categoryIconResolver'

interface CategoryListProps {
  categories: ServiceCategory[]
  startIndex: number
  onEdit: (category: ServiceCategory) => void
  onToggleActive: (category: ServiceCategory) => void
}

function CategoryActions({
  category,
  onEdit,
  onToggleActive,
}: Omit<CategoryListProps, 'categories' | 'startIndex'> & { category: ServiceCategory }) {
  return (
    <div className="category-actions">
      <button type="button" className="category-action category-action--edit" onClick={() => onEdit(category)} aria-label={`Edit ${category.name}`}>
        <MdEdit aria-hidden="true" />
      </button>
      <button
        type="button"
        className="category-action category-action--toggle"
        onClick={() => onToggleActive(category)}
        aria-label={category.isActive ? `Deactivate ${category.name}` : `Activate ${category.name}`}
      >
        {category.isActive ? <MdToggleOn aria-hidden="true" /> : <MdToggleOff aria-hidden="true" />}
      </button>
    </div>
  )
}

function StatusBadge({ isActive }: { isActive: boolean }) {
  return (
    <span className={`category-status-badge category-status-badge--${isActive ? 'active' : 'inactive'}`}>
      {isActive ? 'Active' : 'Inactive'}
    </span>
  )
}

export function CategoryList({ categories, startIndex, onEdit, onToggleActive }: CategoryListProps) {
  if (categories.length === 0) {
    return (
      <div className="categories-empty" role="status">
        <span><MdCategory aria-hidden="true" /></span>
        <strong>No categories found</strong>
        <p>Try changing your search.</p>
      </div>
    )
  }

  return (
    <>
      <div className="categories-table-scroll">
        <table className="categories-table">
          <caption className="sr-only">Service categories</caption>
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Category</th>
              <th scope="col">Icon</th>
              <th scope="col">Order</th>
              <th scope="col">Description</th>
              <th scope="col">Total Workers</th>
              <th scope="col">Status</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category, index) => (
              <tr key={category.id}>
                <td>{startIndex + index + 1}</td>
                <td><strong>{category.name}</strong></td>
                <td><span className={`category-icon category-icon--${(startIndex + index) % 10}`}><CategoryIcon iconKey={category.iconName} /></span></td>
                <td>{category.displayOrder}</td>
                <td>{category.description}</td>
                <td>{category.workerCount}</td>
                <td><StatusBadge isActive={category.isActive} /></td>
                <td><CategoryActions category={category} onEdit={onEdit} onToggleActive={onToggleActive} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="categories-mobile-list">
        {categories.map((category, index) => (
          <article className="category-mobile-card" key={category.id}>
            <header>
              <span className={`category-icon category-icon--${(startIndex + index) % 10}`}><CategoryIcon iconKey={category.iconName} /></span>
              <div>
                <strong>{category.name}</strong>
                <span>#{startIndex + index + 1}</span>
              </div>
              <StatusBadge isActive={category.isActive} />
            </header>
            <p>{category.description}</p>
            <dl>
              <div><dt>Total Workers</dt><dd>{category.workerCount}</dd></div>
              <div><dt>Order</dt><dd>{category.displayOrder}</dd></div>
              <div><dt>Icon Key</dt><dd>{category.iconName}</dd></div>
            </dl>
            <CategoryActions category={category} onEdit={onEdit} onToggleActive={onToggleActive} />
          </article>
        ))}
      </div>
    </>
  )
}