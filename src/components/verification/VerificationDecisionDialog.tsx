import { MdCheck, MdClose, MdRefresh } from 'react-icons/md'
import { FormMessage } from '../auth/FormMessage'
import type { VerificationDecisionKind } from '../../types/verification'
import { AdminModal } from '../layout/AdminModal'

interface VerificationDecisionDialogProps {
  decision: VerificationDecisionKind
  workerName: string
  note: string
  isProcessing?: boolean
  errorMessage?: string | null
  onCancel: () => void
  onConfirm: () => void
}

const decisionCopy: Record<
  VerificationDecisionKind,
  { title: string; message: string; confirmLabel: string }
> = {
  reject: {
    title: 'Reject Worker Verification?',
    message:
      'This will mark the selected verification application as rejected in the temporary frontend state.',
    confirmLabel: 'Reject Application',
  },
  resubmission: {
    title: 'Request Document Resubmission?',
    message:
      'The worker will be asked to submit corrected or missing verification documents after backend integration.',
    confirmLabel: 'Request Resubmission',
  },
  approve: {
    title: 'Approve and Verify Worker?',
    message: 'Confirm that the submitted information and documents have been reviewed.',
    confirmLabel: 'Approve & Verify',
  },
}

const decisionIcons = {
  reject: MdClose,
  resubmission: MdRefresh,
  approve: MdCheck,
}

export function VerificationDecisionDialog({
  decision,
  workerName,
  note,
  isProcessing = false,
  errorMessage,
  onCancel,
  onConfirm,
}: VerificationDecisionDialogProps) {
  const copy = decisionCopy[decision]
  const Icon = decisionIcons[decision]

  return (
    <AdminModal
      title={copy.title}
      description={`Selected worker: ${workerName}`}
      size="small"
      onClose={onCancel}
      footer={
        <>
          <button
            type="button"
            className="admin-button admin-button--secondary"
            onClick={onCancel}
            disabled={isProcessing}
          >
            Cancel
          </button>
          <button
            type="button"
            className={`admin-button verification-confirm-button verification-confirm-button--${decision}`}
            onClick={onConfirm}
            disabled={isProcessing}
            aria-busy={isProcessing}
          >
            <Icon aria-hidden="true" />
            {isProcessing ? 'Processing…' : copy.confirmLabel}
          </button>
        </>
      }
    >
      <div className="verification-decision-dialog">
        <p>{copy.message}</p>
        {note.trim() && (
          <div>
            <strong>Admin note</strong>
            <blockquote>{note.trim()}</blockquote>
          </div>
        )}
        {errorMessage && <FormMessage message={{ kind: 'error', text: errorMessage }} />}
        <small>This action is a frontend preview and will reset when the page is refreshed.</small>
      </div>
    </AdminModal>
  )
}
