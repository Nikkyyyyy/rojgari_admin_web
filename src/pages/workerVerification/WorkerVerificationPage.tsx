import { useMemo, useRef, useState } from 'react'
import { FormMessage } from '../../components/auth/FormMessage'
import { AdminDataStatePanel } from '../../components/layout/AdminDataStatePanel'
import type { AdminDataState } from '../../components/layout/AdminDataStatePanel'
import { AdminPageHeader } from '../../components/layout/AdminPageHeader'
import { DocumentPreviewModal } from '../../components/verification/DocumentPreviewModal'
import { VerificationActionSection } from '../../components/verification/VerificationActionSection'
import { VerificationApplicationList } from '../../components/verification/VerificationApplicationList'
import { VerificationDecisionDialog } from '../../components/verification/VerificationDecisionDialog'
import { VerificationFilterPanel } from '../../components/verification/VerificationFilterPanel'
import { VerificationHistoryCard } from '../../components/verification/VerificationHistoryCard'
import { VerificationToolbar } from '../../components/verification/VerificationToolbar'
import { WorkerDocumentsCard } from '../../components/verification/WorkerDocumentsCard'
import { WorkerInformationCard } from '../../components/verification/WorkerInformationCard'
import { WorkerPhotoModal } from '../../components/verification/WorkerPhotoModal'
import { WorkerVerificationHeader } from '../../components/verification/WorkerVerificationHeader'
import {
  verificationInitialFilters,
  verificationPagination,
  verificationSkillOptions,
  verificationTabCounts,
  workerVerificationMockApplications,
} from '../../mocks/workerVerificationMockData'
import type { FormMessageState } from '../../types/auth'
import type {
  VerificationDecisionKind,
  VerificationDocument,
  VerificationFilters,
  VerificationHistoryAction,
  VerificationStatus,
  VerificationTab,
  VerificationTabCounts,
  WorkerVerificationApplication,
} from '../../types/verification'
import { matchesVerificationTab } from '../../utils/verificationStatus'

function cloneMockApplications() {
  return workerVerificationMockApplications.map((application) => ({
    ...application,
    skills: [...application.skills],
    documents: application.documents.map((document) => ({ ...document })),
    history: application.history.map((entry) => ({ ...entry })),
  }))
}

function countActiveFilters(filters: VerificationFilters) {
  return Number(filters.skill !== 'all') +
    Number(filters.sortOrder !== 'newest') +
    Number(filters.documentCompleteness !== 'all')
}

export function WorkerVerificationPage() {
  const [applications, setApplications] = useState<WorkerVerificationApplication[]>(
    cloneMockApplications,
  )
  const [tabCounts, setTabCounts] = useState<VerificationTabCounts>({
    ...verificationTabCounts,
  })
  const [activeTab, setActiveTab] = useState<VerificationTab>('pending')
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState<VerificationFilters>({
    ...verificationInitialFilters,
  })
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedApplicationId, setSelectedApplicationId] = useState('verification-mock-001')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [previewDocument, setPreviewDocument] = useState<VerificationDocument | null>(null)
  const [previewWorkerPhoto, setPreviewWorkerPhoto] = useState<WorkerVerificationApplication | null>(null)
  const [decision, setDecision] = useState<VerificationDecisionKind | null>(null)
  const [note, setNote] = useState('')
  const [noteError, setNoteError] = useState('')
  const [message, setMessage] = useState<FormMessageState | null>(null)
  const [dataState, setDataState] = useState<AdminDataState>('ready')
  const detailPanelRef = useRef<HTMLElement>(null)

  const filteredApplications = useMemo(() => {
    const normalizedSearch = search.trim().replace(/\s+/g, ' ').toLowerCase()
    const matchingApplications = applications.filter((application) => {
      const matchesTab = matchesVerificationTab(application.status, activeTab)
      const searchableText = [
        application.name,
        application.primarySkill,
        application.email,
        application.phone,
      ]
        .join(' ')
        .toLowerCase()
      const matchesSearch = !normalizedSearch || searchableText.includes(normalizedSearch)
      const matchesSkill = filters.skill === 'all' || application.primarySkill === filters.skill
      const matchesDocuments =
        filters.documentCompleteness === 'all' ||
        application.documentCompleteness === filters.documentCompleteness

      return matchesTab && matchesSearch && matchesSkill && matchesDocuments
    })

    return matchingApplications.sort((left, right) =>
      filters.sortOrder === 'newest'
        ? right.submittedTimestamp - left.submittedTimestamp
        : left.submittedTimestamp - right.submittedTimestamp,
    )
  }, [activeTab, applications, filters, search])

  const totalPages = Math.max(
    1,
    Math.ceil(filteredApplications.length / verificationPagination.pageSize),
  )
  const safeCurrentPage = Math.min(currentPage, totalPages)
  const visibleApplications = filteredApplications.slice(
    (safeCurrentPage - 1) * verificationPagination.pageSize,
    safeCurrentPage * verificationPagination.pageSize,
  )
  const selectedApplication =
    visibleApplications.find((application) => application.id === selectedApplicationId) ??
    visibleApplications[0] ??
    null

  const resetListPosition = () => {
    setCurrentPage(1)
    setSelectedApplicationId('')
    setMessage(null)
  }

  const handleTabChange = (tab: VerificationTab) => {
    setActiveTab(tab)
    resetListPosition()
  }

  const handleSearchChange = (value: string) => {
    setSearch(value)
    resetListPosition()
  }

  const handlePageChange = (page: number) => {
    const nextPage = Math.min(Math.max(page, 1), totalPages)
    const nextApplication = filteredApplications[(nextPage - 1) * verificationPagination.pageSize]
    setCurrentPage(nextPage)
    setSelectedApplicationId(nextApplication?.id ?? '')
    setMessage(null)
  }

  const handleSelect = (application: WorkerVerificationApplication) => {
    setSelectedApplicationId(application.id)
    setNote('')
    setNoteError('')
    setMessage(null)
    if (window.matchMedia('(max-width: 900px)').matches) {
      requestAnimationFrame(() => detailPanelRef.current?.scrollIntoView({ behavior: 'smooth' }))
    }
  }

  const handleDecisionIntent = (nextDecision: VerificationDecisionKind) => {
    if ((nextDecision === 'reject' || nextDecision === 'resubmission') && note.trim().length < 3) {
      setNoteError(
        nextDecision === 'reject'
          ? 'Add a meaningful reason before rejecting this application.'
          : 'Explain which documents or information must be resubmitted.',
      )
      document.getElementById('verification-admin-note')?.focus()
      return
    }
    setNoteError('')
    setDecision(nextDecision)
  }

  const confirmDecision = () => {
    if (!decision || !selectedApplication) return

    let nextStatus: VerificationStatus
    let historyAction: VerificationHistoryAction
    let nextResubmissionRequested: boolean
    let successText: string

    if (decision === 'approve') {
      // BACKEND INTEGRATION TODO:
      // Submit approval through verificationService. The backend must validate
      // admin permission, required documents and current application state,
      // then update status transactionally and record the authoritative audit event.
      nextStatus = 'verified'
      historyAction = 'approved'
      nextResubmissionRequested = false
      successText = 'Worker approved in frontend preview only.'
    } else if (decision === 'reject') {
      // BACKEND INTEGRATION TODO:
      // Submit rejection through verificationService. The backend must validate
      // permission and eligibility, require the reason, update transactionally,
      // record the audit event and handle conflicts with another admin action.
      nextStatus = 'rejected'
      historyAction = 'rejected'
      nextResubmissionRequested = false
      successText = 'Worker verification marked as rejected in frontend preview only.'
    } else {
      // BACKEND INTEGRATION TODO:
      // Confirm the backend status contract for resubmission before integration.
      // Store the reason and document corrections server-side, record an audit
      // event and notify the worker using only an approved backend workflow.
      nextStatus = 'pending'
      historyAction = 'resubmission_requested'
      nextResubmissionRequested = true
      successText = 'Resubmission requested in frontend preview only.'
    }

    const historyEntry = {
      id: `frontend-history-${Date.now()}`,
      action: historyAction,
      note: note.trim() || undefined,
      actedBy: 'Admin',
      timeLabel: 'Just now',
    }

    setApplications((current) =>
      current.map((application) =>
        application.id === selectedApplication.id
          ? {
              ...application,
              status: nextStatus,
              resubmissionRequested: nextResubmissionRequested,
              history: [...application.history, historyEntry],
            }
          : application,
      ),
    )

    if (nextStatus !== selectedApplication.status) {
      setTabCounts((current) => ({
        ...current,
        [selectedApplication.status]: Math.max(0, current[selectedApplication.status] - 1),
        [nextStatus]: current[nextStatus] + 1,
      }))
      setCurrentPage(1)
      setSelectedApplicationId('')
    }

    setDecision(null)
    setNote('')
    setNoteError('')
    setMessage({ kind: 'success', text: successText })
  }

  if (dataState !== 'ready') {
    return (
      <>
        <AdminPageHeader title="Worker Verification" description="Review and verify workers who have submitted their documents." />
        <AdminDataStatePanel state={dataState} resourceName="verification applications" onRetry={() => setDataState('ready')} />
      </>
    )
  }

  return (
    <>
      <AdminPageHeader
        title="Worker Verification"
        description="Review and verify workers who have submitted their documents."
      />

      <div className="worker-verification-page">
        <VerificationToolbar
          activeTab={activeTab}
          counts={tabCounts}
          search={search}
          activeFilterCount={countActiveFilters(filters)}
          onTabChange={handleTabChange}
          onSearchChange={handleSearchChange}
          onOpenFilters={() => setFiltersOpen(true)}
        />

        <FormMessage message={message} />

        <div className="worker-verification-layout">
          <VerificationApplicationList
            applications={visibleApplications}
            selectedApplicationId={selectedApplication?.id}
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            totalFilteredResults={filteredApplications.length}
            onSelect={handleSelect}
            onPageChange={handlePageChange}
          />

          {selectedApplication ? (
            <section ref={detailPanelRef} className="verification-detail-panel" aria-live="polite">
              <WorkerVerificationHeader
                application={selectedApplication}
                onPreviewPhoto={() => setPreviewWorkerPhoto(selectedApplication)}
              />
              <div className="verification-detail-grid">
                <WorkerInformationCard application={selectedApplication} />
                <WorkerDocumentsCard
                  documents={selectedApplication.documents}
                  onView={setPreviewDocument}
                />
              </div>
              <VerificationHistoryCard entries={selectedApplication.history} />
              <VerificationActionSection
                note={note}
                noteError={noteError}
                status={selectedApplication.status}
                resubmissionRequested={selectedApplication.resubmissionRequested}
                onNoteChange={(value) => {
                  setNote(value)
                  setNoteError('')
                }}
                onDecisionIntent={handleDecisionIntent}
              />
            </section>
          ) : (
            <section className="verification-detail-panel verification-detail-panel--empty" role="status">
              <strong>No worker selected</strong>
              <span>Choose another status, search term or filter to view an application.</span>
            </section>
          )}
        </div>
      </div>

      {filtersOpen && (
        <VerificationFilterPanel
          filters={filters}
          skills={verificationSkillOptions}
          onApply={(nextFilters) => {
            setFilters(nextFilters)
            setFiltersOpen(false)
            resetListPosition()
          }}
          onClear={() => {
            setFilters({ ...verificationInitialFilters })
            setFiltersOpen(false)
            resetListPosition()
          }}
          onClose={() => setFiltersOpen(false)}
        />
      )}

      {previewDocument && selectedApplication && (
        <DocumentPreviewModal
          document={previewDocument}
          workerName={selectedApplication.name}
          onClose={() => setPreviewDocument(null)}
        />
      )}

      {previewWorkerPhoto && (
        <WorkerPhotoModal
          application={previewWorkerPhoto}
          onClose={() => setPreviewWorkerPhoto(null)}
        />
      )}

      {decision && selectedApplication && (
        <VerificationDecisionDialog
          decision={decision}
          workerName={selectedApplication.name}
          note={note}
          onCancel={() => setDecision(null)}
          onConfirm={confirmDecision}
        />
      )}
    </>
  )
}
