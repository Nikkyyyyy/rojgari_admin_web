import { MdFilterList, MdSearch } from 'react-icons/md'
import type { BookingFiltersState, BookingStatus } from '../../types/booking'
import type { ServiceCategory } from '../../types/category'
import { getBookingStatusLabel } from '../../utils/bookingStatus'

interface BookingFiltersProps {
  filters: BookingFiltersState
  categories: ServiceCategory[]
  onChange: (filters: BookingFiltersState) => void
  onApply: () => void
  onClear: () => void
}

const statuses: BookingStatus[] = ['active', 'assigned', 'working', 'completed', 'cancelled']

export function BookingFilters({ filters, categories, onChange, onApply, onClear }: BookingFiltersProps) {
  const update = <Key extends keyof BookingFiltersState>(key: Key, value: BookingFiltersState[Key]) => {
    onChange({ ...filters, [key]: value })
  }

  return (
    <form
      className="booking-filters"
      onSubmit={(event) => {
        event.preventDefault()
        onApply()
      }}
    >
      <label className="booking-filter-search">
        <span>Search bookings</span>
        <span className="booking-filter-control">
          <MdSearch aria-hidden="true" />
          <input
            value={filters.search}
            onChange={(event) => update('search', event.target.value)}
            placeholder="Search booking ID, customer or worker..."
          />
        </span>
      </label>

      <label>
        <span>Status</span>
        <select value={filters.status} onChange={(event) => update('status', event.target.value as BookingFiltersState['status'])}>
          <option value="all">All Status</option>
          {statuses.map((status) => <option key={status} value={status}>{getBookingStatusLabel(status)}</option>)}
        </select>
      </label>

      <label>
        <span>Category</span>
        <select value={filters.categoryId} onChange={(event) => update('categoryId', event.target.value)}>
          <option value="all">All Categories</option>
          {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
        </select>
      </label>

      <fieldset className="booking-date-range">
        <legend>Date Range</legend>
        <div>
          <label><span className="sr-only">Start date</span><input type="date" value={filters.dateFrom} onChange={(event) => update('dateFrom', event.target.value)} /></label>
          <span aria-hidden="true">to</span>
          <label><span className="sr-only">End date</span><input type="date" value={filters.dateTo} onChange={(event) => update('dateTo', event.target.value)} /></label>
        </div>
      </fieldset>

      <div className="booking-filter-actions">
        <button type="button" className="booking-clear-button" onClick={onClear}>Clear</button>
        <button type="submit" className="booking-filter-button"><MdFilterList aria-hidden="true" /> Filter</button>
      </div>
    </form>
  )
}
