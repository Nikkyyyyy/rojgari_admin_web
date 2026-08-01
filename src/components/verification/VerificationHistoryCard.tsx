import { MdHistory } from 'react-icons/md'
import type { VerificationHistoryEntry } from '../../types/verification'
import { getVerificationHistoryLabel } from '../../utils/verificationStatus'

interface VerificationHistoryCardProps {
  entries: VerificationHistoryEntry[]
}

export function VerificationHistoryCard({ entries }: VerificationHistoryCardProps) {
  // BACKEND INTEGRATION TODO:
  // Load authoritative verification history from the backend. Every decision
  // must be recorded server-side with the application, admin, status change,
  // reason and timestamp. Frontend history is never an authoritative audit log.
  return (
    <section className="verification-detail-card verification-history" aria-labelledby="verification-history-title">
      <h3 id="verification-history-title">Verification History</h3>
      {entries.length === 0 ? (
        <div className="verification-history__empty">
          <span aria-hidden="true"><MdHistory /></span>
          <p>No verification actions yet.</p>
        </div>
      ) : (
        <ol className="verification-history__list">
          {entries.map((entry) => (
            <li key={entry.id}>
              <span aria-hidden="true"><MdHistory /></span>
              <div>
                <p>
                  <strong>{getVerificationHistoryLabel(entry.action)} by {entry.actedBy}</strong>
                  <time>{entry.timeLabel}</time>
                </p>
                {entry.note && <blockquote>{entry.note}</blockquote>}
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

