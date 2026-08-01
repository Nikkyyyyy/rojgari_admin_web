import { MdImage, MdPictureAsPdf, MdVisibility } from 'react-icons/md'
import type { VerificationDocument } from '../../types/verification'

interface WorkerDocumentItemProps {
  document: VerificationDocument
  onView: (document: VerificationDocument) => void
}

export function WorkerDocumentItem({ document, onView }: WorkerDocumentItemProps) {
  const DocumentIcon = document.type === 'pdf' ? MdPictureAsPdf : MdImage

  return (
    <li className="verification-document-item">
      <span
        className={`verification-document-item__thumbnail verification-document-item__thumbnail--${document.type}`}
        aria-hidden="true"
      >
        <DocumentIcon />
      </span>
      <span className="verification-document-item__identity">
        <strong>{document.title}</strong>
        <span>{document.filename}</span>
      </span>
      <button
        type="button"
        className="verification-document-item__view"
        aria-label={`View ${document.title}`}
        onClick={() => onView(document)}
      >
        <MdVisibility aria-hidden="true" />
      </button>
    </li>
  )
}

