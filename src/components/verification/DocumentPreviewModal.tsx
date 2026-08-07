import { MdOpenInNew, MdPictureAsPdf } from 'react-icons/md'
import type { VerificationDocument } from '../../types/verification'
import { AdminModal } from '../layout/AdminModal'

interface DocumentPreviewModalProps {
  document: VerificationDocument
  workerName: string
  onClose: () => void
}

export function DocumentPreviewModal({
  document,
  workerName,
  onClose,
}: DocumentPreviewModalProps) {
  return (
    <AdminModal
      title={document.title}
      description={`${document.type === 'pdf' ? 'PDF' : 'Image'} document · ${document.filename}`}
      size="large"
      onClose={onClose}
      footer={
        <button type="button" className="admin-button admin-button--primary" onClick={onClose}>
          Close Preview
        </button>
      }
    >
      {document.url ? (
        document.type === 'image' ? (
          <img
            src={document.url}
            alt={`${document.title} for ${workerName}`}
            className="verification-image-preview"
          />
        ) : (
          <div className="verification-pdf-preview">
            <MdPictureAsPdf aria-hidden="true" />
            <strong>{document.title}</strong>
            <span>{document.filename}</span>
            <a
              className="admin-button admin-button--secondary"
              href={document.url}
              target="_blank"
              rel="noreferrer"
            >
              <MdOpenInNew aria-hidden="true" />
              Open PDF in new tab
            </a>
          </div>
        )
      ) : (
        <div className="verification-pdf-preview">
          <strong>{document.title}</strong>
          <span>{document.filename}</span>
          <p>No preview available for this document.</p>
        </div>
      )}
    </AdminModal>
  )
}
