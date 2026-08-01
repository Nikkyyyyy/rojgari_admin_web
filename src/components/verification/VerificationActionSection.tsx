import { MdCheck, MdClose, MdRefresh } from 'react-icons/md'
import type { VerificationDecisionKind, VerificationStatus } from '../../types/verification'

interface VerificationActionSectionProps {
  note: string
  noteError: string
  status: VerificationStatus
  resubmissionRequested: boolean
  onNoteChange: (note: string) => void
  onDecisionIntent: (decision: VerificationDecisionKind) => void
}

const noteLimit = 500

export function VerificationActionSection({
  note,
  noteError,
  status,
  resubmissionRequested,
  onNoteChange,
  onDecisionIntent,
}: VerificationActionSectionProps) {
  const canDecide = status === 'pending'
  const noteErrorId = 'verification-note-error'

  return (
    <section className="verification-action-section" aria-labelledby="verification-actions-title">
      <div className="verification-note-field">
        <div className="verification-note-field__label-row">
          <label id="verification-actions-title" htmlFor="verification-admin-note">
            Add Note (Optional)
          </label>
          <span>{note.length}/{noteLimit}</span>
        </div>
        <textarea
          id="verification-admin-note"
          value={note}
          maxLength={noteLimit}
          rows={4}
          placeholder="Write a note..."
          aria-invalid={Boolean(noteError)}
          aria-describedby={noteError ? noteErrorId : undefined}
          onChange={(event) => onNoteChange(event.target.value)}
        />
        <div className="verification-note-field__support" aria-live="polite">
          {noteError && <span id={noteErrorId}>{noteError}</span>}
        </div>
      </div>

      <div className="verification-action-section__buttons">
        {canDecide ? (
          <>
            <button
              type="button"
              className="verification-decision-button verification-decision-button--reject"
              onClick={() => onDecisionIntent('reject')}
            >
              <MdClose aria-hidden="true" />
              Reject
            </button>
            <button
              type="button"
              className="verification-decision-button verification-decision-button--resubmit"
              onClick={() => onDecisionIntent('resubmission')}
            >
              <MdRefresh aria-hidden="true" />
              {resubmissionRequested ? 'Request Again' : 'Request Resubmission'}
            </button>
            <button
              type="button"
              className="verification-decision-button verification-decision-button--approve"
              onClick={() => onDecisionIntent('approve')}
            >
              <MdCheck aria-hidden="true" />
              Approve &amp; Verify
            </button>
          </>
        ) : (
          <p className="verification-action-section__resolved">
            This application is already {status}. Actions shown here are available only for pending applications.
          </p>
        )}
      </div>
    </section>
  )
}

