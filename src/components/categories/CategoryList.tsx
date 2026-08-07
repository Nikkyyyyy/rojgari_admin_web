import { MdCategory, MdDeleteOutline, MdEdit } from 'react-icons/md'
import type { ServiceCategory } from '../../types/category'
import { CategoryIcon } from '../../utils/categoryIconResolver'

interface CategoryListProps {
  categories: ServiceCategory[]
  startIndex: number
  onEdit: (category: ServiceCategory) => void
  onDelete: (category: ServiceCategory) => void
}

function CategoryActions({ category, onEdit, onDelete }: Omit<CategoryListProps, 'categories' | 'startIndex'> & { category: ServiceCategory }) {
  return (
    <div className="category-actions">
      <button type="button" className="category-action category-action--edit" onClick={() => onEdit(category)} aria-label={`Edit ${category.name}`}>
        <MdEdit aria-hidden="true" />
      </button>
      <button type="button" className="category-action category-action--delete" onClick={() => onDelete(category)} aria-label={`Delete ${category.name}`}>
        <MdDeleteOutline aria-hidden="true" />
      </button>
    </div>
  )
}

export function CategoryList({ categories, startIndex, onEdit, onDelete }: CategoryListProps) {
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
                <td><CategoryActions category={category} onEdit={onEdit} onDelete={onDelete} /></td>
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
            </header>
            <p>{category.description}</p>
            <dl>
              <div><dt>Total Workers</dt><dd>{category.workerCount}</dd></div>
              <div><dt>Order</dt><dd>{category.displayOrder}</dd></div>
              <div><dt>Icon Key</dt><dd>{category.iconName}</dd></div>
            </dl>
            <CategoryActions category={category} onEdit={onEdit} onDelete={onDelete} />
          </article>
        ))}
      </div>
    </>
  )
}
