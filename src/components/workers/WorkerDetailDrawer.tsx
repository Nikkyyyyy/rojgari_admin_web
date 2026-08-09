import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import {
  MdArticle,
  MdCheckCircleOutline,
  MdClose,
  MdEmail,
  MdOutlineWorkHistory,
  MdPhone,
  MdRefresh,
  MdStar,
} from 'react-icons/md'
import type { WorkerListItem } from '../../types/worker'
import { formatWorkerExperience, formatWorkerRating } from '../../utils/workerStatus'
import { VerificationStatusBadge } from '../verification/VerificationStatusBadge'
import { WorkerProfileHeader } from './WorkerProfileHeader'

interface WorkerDetailDrawerProps {
  // null while the detail fetch is in flight or has failed — see isLoading /
  // errorMessage below, which gate what's rendered in that case.
  worker: WorkerListItem | null
  isLoading?: boolean
  errorMessage?: string | null
  onClose: () => void
  onRefresh: () => void
}

const focusableSelector =
  'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function WorkerDetailDrawer({
  worker,
  isLoading = false,
  errorMessage = null,
  onClose,
  onRefresh,
}: WorkerDetailDrawerProps) {
  const titleId = useId()
  const drawerRef = useRef<HTMLElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const documentsSectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab' || !drawerRef.current) return

      const focusable = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(focusableSelector),
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      requestAnimationFrame(() => previouslyFocused?.focus())
    }
  }, [onClose])

  const frontDocument = worker?.documents.find((document) => document.kind === 'citizenship_front')
  const backDocument = worker?.documents.find((document) => document.kind === 'citizenship_back')
  const hasCitizenshipDocuments = Boolean(frontDocument?.available && backDocument?.available)

  const scrollToDocuments = () => {
    documentsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return createPortal(
    <div
      className="worker-drawer-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <aside
        ref={drawerRef}
        className="worker-detail-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <header className="worker-detail-drawer__topbar">
          <div>
            <span>Worker Profile</span>
            <strong id={titleId}>Worker Details</strong>
          </div>
          <span className="worker-detail-drawer__topbar-actions">
            <button
              type="button"
              className={`worker-drawer-refresh-button${isLoading ? ' worker-drawer-refresh-button--spinning' : ''}`}
              onClick={onRefresh}
              disabled={isLoading}
              aria-label={isLoading ? 'Refreshing' : 'Refresh'}
            >
              <MdRefresh aria-hidden="true" />
            </button>
            <button ref={closeButtonRef} type="button" onClick={onClose} aria-label="Close worker details">
              <MdClose aria-hidden="true" />
            </button>
          </span>
        </header>

        <div className="worker-detail-drawer__content">
          {isLoading ? (
            <p className="worker-detail-drawer__status" role="status">
              Loading worker details…
            </p>
          ) : errorMessage ? (
            <p className="worker-detail-drawer__status worker-detail-drawer__status--error" role="alert">
              {errorMessage}
            </p>
          ) : worker ? (
            <>
              <WorkerProfileHeader worker={worker} />

              <section className="worker-detail-section" aria-labelledby="worker-contact-heading">
                <h3 id="worker-contact-heading">Contact Information</h3>
                <dl className="worker-detail-list">
                  <div><dt><MdEmail aria-hidden="true" /> Email</dt><dd>{worker.email}</dd></div>
                  <div><dt><MdPhone aria-hidden="true" /> Phone</dt><dd>{worker.phone}</dd></div>
                </dl>
              </section>

              <section className="worker-detail-section" aria-labelledby="worker-professional-heading">
                <h3 id="worker-professional-heading">Professional Information</h3>
                <dl className="worker-detail-grid">
                  <div><dt>Experience</dt><dd>{formatWorkerExperience(worker.yearsOfExperience)}</dd></div>
                  <div className="worker-detail-grid__wide"><dt>About</dt><dd>{worker.about}</dd></div>
                  <div className="worker-detail-grid__wide">
                    <dt>Skills</dt>
                    <dd>
                      <div className="worker-skill-chips">
                        {worker.skills.map((skill) => <span key={skill.iconKey}>{skill.name}</span>)}
                      </div>
                    </dd>
                  </div>
                </dl>
              </section>

              <section className="worker-detail-section" aria-labelledby="worker-verification-heading">
                <h3 id="worker-verification-heading">Verification Summary</h3>
                <dl className="worker-detail-grid">
                  <div><dt>Status</dt><dd><VerificationStatusBadge status={worker.verificationStatus} /></dd></div>
                  <div>
                    <dt>Documents</dt>
                    <dd>
                      {hasCitizenshipDocuments ? (
                        <button type="button" className="text-action" onClick={scrollToDocuments}>
                          View
                        </button>
                      ) : (
                        'Not submitted'
                      )}
                    </dd>
                  </div>
                  <div className="worker-detail-grid__wide"><dt>Admin Note</dt><dd>{worker.verificationNote ?? 'No note recorded'}</dd></div>
                </dl>
              </section>

              <section className="worker-detail-section" aria-labelledby="worker-work-heading">
                <h3 id="worker-work-heading">Work Summary</h3>
                <div className="worker-work-summary">
                  <div><MdOutlineWorkHistory aria-hidden="true" /><strong>{worker.completedJobs}</strong><span>Jobs Completed</span></div>
                  <div><MdStar aria-hidden="true" /><strong>{formatWorkerRating(worker.averageRating)}</strong><span>Average Rating</span></div>
                  <div><MdArticle aria-hidden="true" /><strong>{worker.totalReviews}</strong><span>Reviews</span></div>
                </div>
              </section>

              <section
                ref={documentsSectionRef}
                className="worker-detail-section"
                aria-labelledby="worker-documents-heading"
              >
                <h3 id="worker-documents-heading">Profile Documents Summary</h3>
                <ul className="worker-document-summary">
                  {worker.documents.map((document) => (
                    <li key={document.id}>
                      {document.available ? <MdCheckCircleOutline aria-hidden="true" /> : <MdArticle aria-hidden="true" />}
                      <div>
                        <strong>{document.label}</strong>
                        <span>{document.available ? 'Provided' : document.optional ? 'Not provided (optional)' : 'Not provided'}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </>
          ) : null}
        </div>
      </aside>
    </div>,
    document.body,
  )
}
