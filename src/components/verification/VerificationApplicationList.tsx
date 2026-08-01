import type { WorkerVerificationApplication } from '../../types/verification'
import { VerificationApplicationListItem } from './VerificationApplicationListItem'
import { VerificationPagination } from './VerificationPagination'

interface VerificationApplicationListProps {
  applications: WorkerVerificationApplication[]
  selectedApplicationId?: string
  currentPage: number
  totalPages: number
  totalFilteredResults: number
  onSelect: (application: WorkerVerificationApplication) => void
  onPageChange: (page: number) => void
}

export function VerificationApplicationList({
  applications,
  selectedApplicationId,
  currentPage,
  totalPages,
  totalFilteredResults,
  onSelect,
  onPageChange,
}: VerificationApplicationListProps) {
  return (
    <section
      id="verification-application-panel"
      className="verification-list-panel"
      role="tabpanel"
      aria-label="Worker verification applications"
    >
      {applications.length > 0 ? (
        <ul className="verification-application-list">
          {applications.map((application) => (
            <VerificationApplicationListItem
              key={application.id}
              application={application}
              selected={selectedApplicationId === application.id}
              onSelect={onSelect}
            />
          ))}
        </ul>
      ) : (
        <div className="verification-list-empty" role="status">
          <strong>No applications found</strong>
          <span>Try another status, search term or filter.</span>
        </div>
      )}

      <footer className="verification-list-panel__footer">
        <span>{totalFilteredResults} matching applications</span>
        <VerificationPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      </footer>
    </section>
  )
}

