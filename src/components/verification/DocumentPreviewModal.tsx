import { MdBadge, MdPictureAsPdf } from 'react-icons/md'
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
      {document.type === 'image' ? (
        <div
          className={`verification-image-preview verification-image-preview--${document.previewVariant}`}
          role="img"
          aria-label={`Frontend mock preview of ${document.title} for ${workerName}`}
        >
          <div className="verification-image-preview__paper">
            <div className="verification-image-preview__heading">
              <MdBadge aria-hidden="true" />
              <div>
                <strong>Mock Citizenship Preview</strong>
                <span>Frontend demonstration only</span>
              </div>
            </div>
            <div className="verification-image-preview__content">
              <span className="verification-image-preview__portrait">{workerName.charAt(0)}</span>
              <div>
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
            <p>No real identity data or private media is displayed.</p>
          </div>
        </div>
      ) : (
        <div className="verification-pdf-preview">
          <MdPictureAsPdf aria-hidden="true" />
          <strong>{document.title}</strong>
          <span>{document.filename}</span>
          <p>PDF preview will use the protected backend document URL after integration.</p>
        </div>
      )}
    </AdminModal>
  )
}

