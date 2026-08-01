import { MdFilterAltOff, MdSearch } from 'react-icons/md'
import { workerSkillOptions, workerSortOptions } from '../../mocks/workersMockData'
import type { WorkerListFilters } from '../../types/worker'
import { getWorkerSortLabel } from '../../utils/workerStatus'

interface WorkersToolbarProps {
  filters: WorkerListFilters
  resultCount: number
  onChange: (nextFilters: WorkerListFilters) => void
  onClear: () => void
}

export function WorkersToolbar({ filters, resultCount, onChange, onClear }: WorkersToolbarProps) {
  const updateFilter = <Key extends keyof WorkerListFilters>(
    key: Key,
    value: WorkerListFilters[Key],
  ) => onChange({ ...filters, [key]: value })

  return (
    <section className="workers-toolbar" aria-label="Worker search and filters">
      <div className="workers-toolbar__search">
        <label htmlFor="worker-search">Search workers</label>
        <div className="workers-toolbar__search-control">
          <MdSearch aria-hidden="true" />
          <input
            id="worker-search"
            type="search"
            value={filters.search}
            placeholder="Search worker by name, phone or email..."
            onChange={(event) => updateFilter('search', event.target.value)}
          />
        </div>
      </div>

      <label className="workers-toolbar__field">
        <span>Skill</span>
        <select
          value={filters.skill}
          onChange={(event) =>
            updateFilter('skill', event.target.value as WorkerListFilters['skill'])
          }
        >
          <option value="all">All Skills</option>
          {workerSkillOptions.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </label>

      <label className="workers-toolbar__field">
        <span>Verification</span>
        <select
          value={filters.verification}
          onChange={(event) =>
            updateFilter(
              'verification',
              event.target.value as WorkerListFilters['verification'],
            )
          }
        >
          <option value="all">All Verification</option>
          <option value="verified">Verified</option>
          <option value="pending">Pending</option>
          <option value="rejected">Rejected</option>
        </select>
      </label>

      <label className="workers-toolbar__field">
        <span>Availability</span>
        <select
          value={filters.availability}
          onChange={(event) =>
            updateFilter(
              'availability',
              event.target.value as WorkerListFilters['availability'],
            )
          }
        >
          <option value="all">All Availability</option>
          <option value="online">Online</option>
          <option value="offline">Offline</option>
        </select>
      </label>

      <label className="workers-toolbar__field">
        <span>Sort By</span>
        <select
          value={filters.sort}
          onChange={(event) =>
            updateFilter('sort', event.target.value as WorkerListFilters['sort'])
          }
        >
          {workerSortOptions.map((option) => (
            <option key={option} value={option}>{getWorkerSortLabel(option)}</option>
          ))}
        </select>
      </label>

      <div className="workers-toolbar__footer">
        <span aria-live="polite">{resultCount} workers match the current view</span>
        <button type="button" className="workers-clear-button" onClick={onClear}>
          <MdFilterAltOff aria-hidden="true" />
          Clear Filters
        </button>
      </div>
    </section>
  )
}
