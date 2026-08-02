import { MdErrorOutline, MdHourglassEmpty } from 'react-icons/md'

export type AdminDataState = 'ready' | 'loading' | 'error'

interface AdminDataStatePanelProps {
  state: Exclude<AdminDataState, 'ready'>
  resourceName: string
  onRetry?: () => void
}

// BACKEND INTEGRATION TODO:
// Drive this state from the service request lifecycle. Set loading before a
// request, clear it in success and failure paths, and prevent stale requests
// from overwriting newer filter results where applicable.
//
// Map network, authentication, authorization, validation and server errors
// into safe user-facing messages. Never display raw backend exceptions,
// stack traces or sensitive response contents in the UI.
export function AdminDataStatePanel({ state, resourceName, onRetry }: AdminDataStatePanelProps) {
  if (state === 'loading') {
    return (
      <section className="admin-data-state" role="status" aria-live="polite" aria-busy="true">
        <span className="admin-data-state__icon admin-data-state__icon--loading" aria-hidden="true">
          <MdHourglassEmpty />
        </span>
        <h2>Loading {resourceName}</h2>
        <p>Please wait while the latest information is prepared.</p>
      </section>
    )
  }

  return (
    <section className="admin-data-state" role="alert">
      <span className="admin-data-state__icon admin-data-state__icon--error" aria-hidden="true">
        <MdErrorOutline />
      </span>
      <h2>{resourceName} could not be loaded</h2>
      <p>Try again. If the problem continues, contact the system administrator.</p>
      {onRetry && (
        <button type="button" className="admin-button admin-button--secondary" onClick={onRetry}>
          Retry mock view
        </button>
      )}
    </section>
  )
}
