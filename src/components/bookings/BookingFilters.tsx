import { MdFilterList, MdSearch } from 'react-icons/md'
import { bookingCategoryOptions } from '../../mocks/bookingsMockData'
import type { BookingFiltersState } from '../../types/booking'
import { getBookingStatusLabel } from '../../utils/bookingStatus'

interface BookingFiltersProps {
  filters: BookingFiltersState
  onChange: (filters: BookingFiltersState) => void
  onApply: () => void
  onClear: () => void
}

const statuses = ['working', 'on_the_way', 'completed', 'cancelled', 'disputed'] as const

export function BookingFilters({ filters, onChange, onApply, onClear }: BookingFiltersProps) {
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
        <select value={filters.category} onChange={(event) => update('category', event.target.value as BookingFiltersState['category'])}>
          <option value="all">All Categories</option>
          {bookingCategoryOptions.map((category) => <option key={category.iconKey} value={category.iconKey}>{category.name}</option>)}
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

