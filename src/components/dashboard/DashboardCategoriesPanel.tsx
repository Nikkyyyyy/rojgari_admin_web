import { Link } from 'react-router-dom'
import type { DashboardCategorySummary } from '../../types/dashboard'
import { CategoryIcon } from '../../utils/categoryIconResolver'

interface DashboardCategoriesPanelProps {
  categories: DashboardCategorySummary[]
  onEdit: (category: DashboardCategorySummary) => void
}

export function DashboardCategoriesPanel({ categories, onEdit }: DashboardCategoriesPanelProps) {
  return (
    <section className="dashboard-panel dashboard-categories-panel" aria-labelledby="dashboard-categories-title">
      <header className="dashboard-panel__header">
        <h2 id="dashboard-categories-title">Categories</h2>
        <Link to="/categories" className="dashboard-outline-action dashboard-outline-action--wide">
          Manage Categories
        </Link>
      </header>

      <div
        className="dashboard-table-scroll"
        role="region"
        aria-label="Category worker summary table"
        tabIndex={0}
      >
        <table className="dashboard-table categories-summary-table">
          <thead>
            <tr>
              <th scope="col">Category</th>
              <th scope="col">Icon</th>
              <th scope="col">Total Workers</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.iconKey}>
                <td><strong>{category.category}</strong></td>
                <td>
                  <span className={`dashboard-category-icon dashboard-category-icon--${category.iconKey}`}>
                    <CategoryIcon iconKey={category.iconKey} />
                  </span>
                </td>
                <td>{category.totalWorkers}</td>
                <td>
                  <button
                    type="button"
                    className="dashboard-outline-action"
                    aria-label={`Edit ${category.category} category`}
                    onClick={() => onEdit(category)}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
