import type { VerificationDocument } from '../../types/verification'
import { WorkerDocumentItem } from './WorkerDocumentItem'

interface WorkerDocumentsCardProps {
  documents: VerificationDocument[]
  onView: (document: VerificationDocument) => void
}

export function WorkerDocumentsCard({ documents, onView }: WorkerDocumentsCardProps) {
  // BACKEND INTEGRATION TODO:
  // Load document metadata from the approved worker-verification API.
  // Document access must use protected backend-authorized or signed URLs.
  // Never construct private media URLs from filenames in the browser.
  return (
    <section className="verification-detail-card" aria-labelledby="worker-documents-title">
      <h3 id="worker-documents-title">Documents ({documents.length})</h3>
      <ul className="verification-document-list">
        {documents.map((document) => (
          <WorkerDocumentItem key={document.id} document={document} onView={onView} />
        ))}
      </ul>
    </section>
  )
}
