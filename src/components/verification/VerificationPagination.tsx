import { MdChevronLeft, MdChevronRight } from 'react-icons/md'

interface VerificationPaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

function getPaginationItems(currentPage: number, totalPages: number): Array<number | string> {
  if (totalPages <= 5) return Array.from({ length: totalPages }, (_, index) => index + 1)
  if (currentPage <= 3) return [1, 2, 3, 'ellipsis-end', totalPages]
  if (currentPage >= totalPages - 2) {
    return [1, 'ellipsis-start', totalPages - 2, totalPages - 1, totalPages]
  }
  return [1, 'ellipsis-start', currentPage, 'ellipsis-end', totalPages]
}

export function VerificationPagination({
  currentPage,
  totalPages,
  onPageChange,
}: VerificationPaginationProps) {
  return (
    <nav className="verification-pagination" aria-label="Verification application pages">
      <button
        type="button"
        aria-label="Previous page"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <MdChevronLeft aria-hidden="true" />
      </button>
      {getPaginationItems(currentPage, totalPages).map((item) =>
        typeof item === 'number' ? (
          <button
            key={item}
            type="button"
            className={currentPage === item ? 'is-active' : ''}
            aria-current={currentPage === item ? 'page' : undefined}
            aria-label={`Page ${item}`}
            onClick={() => onPageChange(item)}
          >
            {item}
          </button>
        ) : (
          <span key={item} aria-hidden="true">
            …
          </span>
        ),
      )}
      <button
        type="button"
        aria-label="Next page"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <MdChevronRight aria-hidden="true" />
      </button>
    </nav>
  )
}
