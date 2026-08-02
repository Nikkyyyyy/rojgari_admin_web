import { MdChevronLeft, MdChevronRight } from 'react-icons/md'

interface BookingPaginationProps {
  currentPage: number
  pageSize: number
  totalItems: number
  totalPages: number
  onChange: (page: number) => void
  ariaLabel?: string
  itemLabel?: string
}

export function BookingPagination({ currentPage, pageSize, totalItems, totalPages, onChange, ariaLabel = 'Bookings pagination', itemLabel = 'bookings' }: BookingPaginationProps) {
  if (totalItems === 0) return null
  const start = (currentPage - 1) * pageSize + 1
  const end = Math.min(currentPage * pageSize, totalItems)

  return (
    <nav className="booking-pagination" aria-label={ariaLabel}>
      <span>Showing {start} to {end} of {totalItems} {itemLabel}</span>
      <div>
        <button type="button" disabled={currentPage === 1} onClick={() => onChange(currentPage - 1)} aria-label={`Previous ${itemLabel} page`}><MdChevronLeft aria-hidden="true" /></button>
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
          <button key={page} type="button" className={page === currentPage ? 'is-active' : undefined} aria-current={page === currentPage ? 'page' : undefined} onClick={() => onChange(page)} aria-label={`Go to ${itemLabel} page ${page}`}>{page}</button>
        ))}
        <button type="button" disabled={currentPage === totalPages} onClick={() => onChange(currentPage + 1)} aria-label={`Next ${itemLabel} page`}><MdChevronRight aria-hidden="true" /></button>
      </div>
    </nav>
  )
}
