import { useMemo, useState } from 'react'
import { MdChevronRight } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { VerificationPagination } from '../verification/VerificationPagination'
import type { PendingVerificationSummary } from '../../types/dashboard'

interface PendingVerificationPanelProps {
  workers: PendingVerificationSummary[]
}

const pageSize = 5

export function PendingVerificationPanel({ workers }: PendingVerificationPanelProps) {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(workers.length / pageSize))
  const safeCurrentPage = Math.min(currentPage, totalPages)
  const visibleWorkers = useMemo(
    () => workers.slice((safeCurrentPage - 1) * pageSize, safeCurrentPage * pageSize),
    [workers, safeCurrentPage],
  )

  return (
    <section className="dashboard-panel verification-panel" aria-labelledby="pending-verification-title">
      <header className="dashboard-panel__header">
        <h2 id="pending-verification-title">Pending Worker Verification</h2>
        <Link to="/worker-verification" className="dashboard-text-action">
          View All
        </Link>
      </header>

      <section className="verification-list-panel" aria-label="Pending worker verification list">
        {visibleWorkers.length > 0 ? (
          <ul className="verification-application-list">
            {visibleWorkers.map((worker, index) => (
              <li key={`${worker.name}-${worker.submittedOn}`}>
                <Link
                  to="/worker-verification"
                  className="verification-list-item"
                  aria-label={`Review ${worker.name}'s verification application`}
                >
                  <span
                    className={`dashboard-worker__avatar dashboard-worker__avatar--${(index % 5) + 1}`}
                    aria-hidden="true"
                  >
                    {worker.initials}
                  </span>
                  <span className="verification-list-item__identity">
                    <strong>{worker.name}</strong>
                    <span>{worker.skill}</span>
                    <small>Submitted: {worker.submittedOn}</small>
                  </span>
                  <MdChevronRight className="verification-list-item__arrow" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="verification-list-empty" role="status">
            <strong>No pending applications</strong>
            <span>New worker submissions will appear here.</span>
          </div>
        )}

        <footer className="verification-list-panel__footer">
          <span>{workers.length} pending applications</span>
          <VerificationPagination
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </footer>
      </section>
    </section>
  )
}
