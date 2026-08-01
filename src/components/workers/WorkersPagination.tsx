import { MdChevronLeft, MdChevronRight } from 'react-icons/md'

interface WorkersPaginationProps {
  currentPage: number
  pageSize: number
  totalItems: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function WorkersPagination({
  currentPage,
  pageSize,
  totalItems,
  totalPages,
  onPageChange,
}: WorkersPaginationProps) {
  if (totalItems === 0) return null

  const start = (currentPage - 1) * pageSize + 1
  const end = Math.min(currentPage * pageSize, totalItems)
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <nav className="workers-pagination" aria-label="Workers pagination">
      <span>Showing {start} to {end} of {totalItems} workers</span>
      <div className="workers-pagination__controls">
        <button
          type="button"
          aria-label="Previous workers page"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          <MdChevronLeft aria-hidden="true" />
        </button>
        {pages.map((page) => (
          <button
            key={page}
            type="button"
            className={page === currentPage ? 'is-active' : undefined}
            aria-current={page === currentPage ? 'page' : undefined}
            aria-label={`Go to workers page ${page}`}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        ))}
        <button
          type="button"
          aria-label="Next workers page"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          <MdChevronRight aria-hidden="true" />
        </button>
      </div>
    </nav>
  )
}
