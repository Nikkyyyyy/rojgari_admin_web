import { useState } from 'react'
import type { FormEvent } from 'react'
import { AdminModal } from '../layout/AdminModal'
import type { VerificationFilters } from '../../types/verification'

interface VerificationFilterPanelProps {
  filters: VerificationFilters
  skills: string[]
  onApply: (filters: VerificationFilters) => void
  onClear: () => void
  onClose: () => void
}

export function VerificationFilterPanel({
  filters,
  skills,
  onApply,
  onClear,
  onClose,
}: VerificationFilterPanelProps) {
  const [draft, setDraft] = useState(filters)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    // BACKEND INTEGRATION TODO:
    // Send search, status, skill, document-completeness,
    // sorting and pagination parameters through the verification service.
    // The backend should perform authoritative filtering and pagination.
    onApply(draft)
  }

  return (
    <AdminModal
      title="Filter Verification Applications"
      description="These filters affect only the temporary frontend mock list."
      size="small"
      onClose={onClose}
      footer={
        <>
          <button type="button" className="admin-button admin-button--secondary" onClick={onClear}>
            Clear Filters
          </button>
          <button
            type="submit"
            form="verification-filter-form"
            className="admin-button admin-button--primary"
          >
            Apply Filters
          </button>
        </>
      }
    >
      <form id="verification-filter-form" className="verification-filter-form" onSubmit={handleSubmit}>
        <label>
          <span>Skill or category</span>
          <select
            value={draft.skill}
            onChange={(event) => setDraft((current) => ({ ...current, skill: event.target.value }))}
          >
            <option value="all">All skills</option>
            {skills.map((skill) => (
              <option key={skill} value={skill}>
                {skill}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>Submission date order</span>
          <select
            value={draft.sortOrder}
            onChange={(event) =>
              setDraft((current) => ({
                ...current,
                sortOrder: event.target.value as VerificationFilters['sortOrder'],
              }))
            }
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </label>

        <label>
          <span>Document completeness</span>
          <select
            value={draft.documentCompleteness}
            onChange={(event) =>
              setDraft((current) => ({
                ...current,
                documentCompleteness: event.target
                  .value as VerificationFilters['documentCompleteness'],
              }))
            }
          >
            <option value="all">All documents</option>
            <option value="complete">Complete documents</option>
            <option value="missing_optional">Missing optional document</option>
          </select>
        </label>
      </form>
    </AdminModal>
  )
}

