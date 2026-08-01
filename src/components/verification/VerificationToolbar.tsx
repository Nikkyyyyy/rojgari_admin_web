import { MdFilterList, MdSearch } from 'react-icons/md'
import type { VerificationTab, VerificationTabCounts } from '../../types/verification'
import { VerificationTabs } from './VerificationTabs'

interface VerificationToolbarProps {
  activeTab: VerificationTab
  counts: VerificationTabCounts
  search: string
  activeFilterCount: number
  onTabChange: (tab: VerificationTab) => void
  onSearchChange: (search: string) => void
  onOpenFilters: () => void
}

export function VerificationToolbar({
  activeTab,
  counts,
  search,
  activeFilterCount,
  onTabChange,
  onSearchChange,
  onOpenFilters,
}: VerificationToolbarProps) {
  return (
    <section className="verification-toolbar" aria-label="Verification list controls">
      <VerificationTabs activeTab={activeTab} counts={counts} onChange={onTabChange} />
      <div className="verification-toolbar__actions">
        <label className="verification-search">
          <span className="sr-only">Search workers</span>
          <MdSearch aria-hidden="true" />
          <input
            type="search"
            value={search}
            placeholder="Search worker..."
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </label>
        <button
          type="button"
          className="verification-filter-button"
          onClick={onOpenFilters}
          aria-label={
            activeFilterCount > 0
              ? `Open filters, ${activeFilterCount} active`
              : 'Open verification filters'
          }
        >
          <MdFilterList aria-hidden="true" />
          <span>Filter</span>
          {activeFilterCount > 0 && (
            <span className="verification-filter-button__count">{activeFilterCount}</span>
          )}
        </button>
      </div>
    </section>
  )
}

