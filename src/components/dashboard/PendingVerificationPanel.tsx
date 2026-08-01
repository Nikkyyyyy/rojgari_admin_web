import { MdDescription } from 'react-icons/md'
import { Link } from 'react-router-dom'
import type { PendingVerificationSummary } from '../../types/dashboard'

interface PendingVerificationPanelProps {
  workers: PendingVerificationSummary[]
}

export function PendingVerificationPanel({ workers }: PendingVerificationPanelProps) {
  return (
    <section className="dashboard-panel verification-panel" aria-labelledby="pending-verification-title">
      <header className="dashboard-panel__header">
        <h2 id="pending-verification-title">Pending Worker Verification</h2>
        <Link to="/worker-verification" className="dashboard-text-action">
          View All
        </Link>
      </header>

      <div
        className="dashboard-table-scroll"
        role="region"
        aria-label="Pending worker verification table"
        tabIndex={0}
      >
        <table className="dashboard-table verification-table">
          <thead>
            <tr>
              <th scope="col">Worker</th>
              <th scope="col">Skill</th>
              <th scope="col">Submitted On</th>
              <th scope="col">Documents</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {workers.map((worker, index) => (
              <tr key={`${worker.name}-${worker.submittedOn}`}>
                <td>
                  <div className="dashboard-worker">
                    <span className={`dashboard-worker__avatar dashboard-worker__avatar--${(index % 5) + 1}`} aria-hidden="true">
                      {worker.initials}
                    </span>
                    <strong>{worker.name}</strong>
                  </div>
                </td>
                <td>{worker.skill}</td>
                <td>{worker.submittedOn}</td>
                <td>
                  <span className="dashboard-document-count">
                    <MdDescription aria-hidden="true" />
                    {worker.documentCount}
                  </span>
                </td>
                <td>
                  <Link
                    to="/worker-verification"
                    className="dashboard-outline-action"
                    aria-label={`Verify ${worker.name}`}
                  >
                    Verify
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

