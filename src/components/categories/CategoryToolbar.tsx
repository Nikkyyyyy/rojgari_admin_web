import { MdSearch } from 'react-icons/md'

interface CategoryToolbarProps {
  search: string
  onSearchChange: (value: string) => void
}

export function CategoryToolbar({ search, onSearchChange }: CategoryToolbarProps) {
  return (
    <div className="category-toolbar" role="search" aria-label="Filter categories">
      <label className="category-search">
        <span className="sr-only">Search categories</span>
        <MdSearch aria-hidden="true" />
        <input
          type="search"
          value={search}
          placeholder="Search category..."
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>
    </div>
  )
}
