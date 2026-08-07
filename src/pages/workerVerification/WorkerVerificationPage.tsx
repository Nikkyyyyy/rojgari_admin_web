import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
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
} from '../../mocks/workerVerificationMockData'
import { extractErrorMessage } from '../../api/extractErrorMessage'
import {
  approveVerificationApplication,
  getVerificationApplicationDetails,
  getVerificationApplications,
  rejectVerificationApplication,
  requestVerificationResubmission,
} from '../../services/verificationService'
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

function countActiveFilters(filters: VerificationFilters) {
  return Number(filters.skill !== 'all') +
    Number(filters.sortOrder !== 'newest') +
    Number(filters.documentCompleteness !== 'all')
}

export function WorkerVerificationPage() {
  const [applications, setApplications] = useState<WorkerVerificationApplication[]>([])
  const [dataState, setDataState] = useState<AdminDataState>('loading')
  const [activeTab, setActiveTab] = useState<VerificationTab>('pending')
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState<VerificationFilters>({
    ...verificationInitialFilters,
  })
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedApplicationId, setSelectedApplicationId] = useState('')
  const [selectedApplicationDetail, setSelectedApplicationDetail] =
    useState<WorkerVerificationApplication | null>(null)
  const [isDetailLoading, setIsDetailLoading] = useState(false)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [previewDocument, setPreviewDocument] = useState<VerificationDocument | null>(null)
  const [previewWorkerPhoto, setPreviewWorkerPhoto] = useState<WorkerVerificationApplication | null>(null)
  const [decision, setDecision] = useState<VerificationDecisionKind | null>(null)
  const [note, setNote] = useState('')
  const [noteError, setNoteError] = useState('')
  const [message, setMessage] = useState<FormMessageState | null>(null)
  const [isSubmittingDecision, setIsSubmittingDecision] = useState(false)
  const [decisionError, setDecisionError] = useState<string | null>(null)
  const detailPanelRef = useRef<HTMLElement>(null)

  const loadApplications = useCallback(() => {
    setDataState('loading')
    getVerificationApplications({})
      .then((results) => {
        setApplications(results)
        setDataState('ready')
      })
      .catch(() => {
        setDataState('error')
      })
  }, [])

  useEffect(() => {
    loadApplications()
  }, [loadApplications])

  // Sourced from GET /api/admin/workers/ (all_workers), which returns every
  // worker regardless of status - counts and "All" are now genuinely
  // accurate, not a pending+verified approximation.
  const tabCounts: VerificationTabCounts = useMemo(
    () => ({
      pending: applications.filter(
        (application) => application.status === 'pending' && !application.resubmissionRequested,
      ).length,
      verified: applications.filter((application) => application.status === 'verified').length,
      rejected: applications.filter((application) => application.status === 'rejected').length,
      resubmit: applications.filter((application) => application.resubmissionRequested).length,
      all: applications.length,
    }),
    [applications],
  )

  const skillOptions = useMemo(
    () =>
      Array.from(new Set(applications.map((application) => application.primarySkill))).sort(
        (left, right) => left.localeCompare(right),
      ),
    [applications],
  )

  const filteredApplications = useMemo(() => {
    const normalizedSearch = search.trim().replace(/\s+/g, ' ').toLowerCase()
    const matchingApplications = applications.filter((application) => {
      const matchesTab = matchesVerificationTab(application, activeTab)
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

  const loadDetail = useCallback((applicationId: string) => {
    setSelectedApplicationId(applicationId)
    setSelectedApplicationDetail(null)
    setIsDetailLoading(true)
    getVerificationApplicationDetails(applicationId)
      .then((detail) => {
        setSelectedApplicationDetail(detail)
      })
      .catch(() => {
        setSelectedApplicationDetail(null)
      })
      .finally(() => {
        setIsDetailLoading(false)
      })
  }, [])

  // Auto-select the first visible application once the list loads, same
  // as the previous mock-driven behavior, instead of starting with a
  // fixed mock ID that would never match real data.
  useEffect(() => {
    if (selectedApplicationId || visibleApplications.length === 0) return
    loadDetail(visibleApplications[0].id)
  }, [selectedApplicationId, visibleApplications, loadDetail])

  const resetListPosition = () => {
    setCurrentPage(1)
    setSelectedApplicationId('')
    setSelectedApplicationDetail(null)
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
    setMessage(null)
    if (nextApplication) {
      loadDetail(nextApplication.id)
    } else {
      setSelectedApplicationId('')
      setSelectedApplicationDetail(null)
    }
  }

  const handleSelect = (application: WorkerVerificationApplication) => {
    setNote('')
    setNoteError('')
    setMessage(null)
    loadDetail(application.id)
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
    setDecisionError(null)
    setDecision(nextDecision)
  }

  const applyLocalDecisionResult = (
    nextStatus: VerificationStatus,
    historyAction: VerificationHistoryAction,
    nextResubmissionRequested: boolean,
  ) => {
    if (!selectedApplicationDetail) return

    const historyEntry = {
      id: `frontend-history-${Date.now()}`,
      action: historyAction,
      note: note.trim() || undefined,
      actedBy: 'Admin',
      timeLabel: 'Just now',
    }

    const updatedDetail: WorkerVerificationApplication = {
      ...selectedApplicationDetail,
      status: nextStatus,
      resubmissionRequested: nextResubmissionRequested,
      history: [...selectedApplicationDetail.history, historyEntry],
    }

    setSelectedApplicationDetail(updatedDetail)
    setApplications((current) =>
      current.map((application) =>
        application.id === selectedApplicationDetail.id
          ? { ...application, status: nextStatus, resubmissionRequested: nextResubmissionRequested }
          : application,
      ),
    )
  }

  const confirmDecision = async () => {
    if (!decision || !selectedApplicationDetail) return

    if (decision === 'approve') {
      // BACKEND INTEGRATION TODO:
      // POST /api/admin/workers/{id}/approve/ currently has no return
      // statement on its success path in the Django view, so this will
      // throw a 500 even for a legitimately approvable worker until that's
      // fixed. Wired against the intended contract so it works the moment
      // the backend does.
      setIsSubmittingDecision(true)
      try {
        await approveVerificationApplication({
          applicationId: selectedApplicationDetail.id,
          decision: 'approve',
          note: note.trim() || undefined,
        })
        applyLocalDecisionResult('verified', 'approved', false)
        setDecision(null)
        setNote('')
        setNoteError('')
        setDecisionError(null)
        setMessage({
          kind: 'success',
          text: `${selectedApplicationDetail.name} has been approved and verified.`,
        })
      } catch (error) {
        setDecisionError(
          extractErrorMessage(
            error,
            `Could not approve ${selectedApplicationDetail.name}. Please try again.`,
          ),
        )
      } finally {
        setIsSubmittingDecision(false)
      }
      return
    }

    if (decision === 'resubmission') {
      setIsSubmittingDecision(true)
      try {
        await requestVerificationResubmission({
          applicationId: selectedApplicationDetail.id,
          decision: 'resubmission',
          note: note.trim() || undefined,
        })
        applyLocalDecisionResult('pending', 'resubmission_requested', true)
        setDecision(null)
        setNote('')
        setNoteError('')
        setDecisionError(null)
        setMessage({
          kind: 'success',
          text: `Resubmission requested from ${selectedApplicationDetail.name}.`,
        })
      } catch (error) {
        setDecisionError(
          extractErrorMessage(
            error,
            `Could not request resubmission from ${selectedApplicationDetail.name}. Please try again.`,
          ),
        )
      } finally {
        setIsSubmittingDecision(false)
      }
      return
    }

    setIsSubmittingDecision(true)
    try {
      await rejectVerificationApplication({
        applicationId: selectedApplicationDetail.id,
        decision: 'reject',
        note: note.trim() || undefined,
      })
      applyLocalDecisionResult('rejected', 'rejected', false)
      setDecision(null)
      setNote('')
      setNoteError('')
      setDecisionError(null)
      setMessage({ kind: 'success', text: 'Worker rejected.' })
    } catch (error) {
      setDecisionError(
        extractErrorMessage(
          error,
          `Could not reject ${selectedApplicationDetail.name}. Please try again.`,
        ),
      )
    } finally {
      setIsSubmittingDecision(false)
    }
  }

  if (dataState !== 'ready') {
    return (
      <>
        <AdminPageHeader title="Worker Verification" description="Review and verify workers who have submitted their documents." />
        <AdminDataStatePanel state={dataState} resourceName="verification applications" onRetry={loadApplications} />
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
            selectedApplicationId={selectedApplicationId}
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            totalFilteredResults={filteredApplications.length}
            onSelect={handleSelect}
            onPageChange={handlePageChange}
          />

          {isDetailLoading ? (
            <section className="verification-detail-panel" role="status">
              <strong>Loading worker details…</strong>
            </section>
          ) : selectedApplicationDetail ? (
            <section ref={detailPanelRef} className="verification-detail-panel" aria-live="polite">
              <WorkerVerificationHeader
                application={selectedApplicationDetail}
                onPreviewPhoto={() => setPreviewWorkerPhoto(selectedApplicationDetail)}
              />
              <div className="verification-detail-grid">
                <WorkerInformationCard application={selectedApplicationDetail} />
                <WorkerDocumentsCard
                  documents={selectedApplicationDetail.documents}
                  onView={setPreviewDocument}
                />
              </div>
              <VerificationHistoryCard entries={selectedApplicationDetail.history} />
              <VerificationActionSection
                note={note}
                noteError={noteError}
                status={selectedApplicationDetail.status}
                resubmissionRequested={selectedApplicationDetail.resubmissionRequested}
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
          skills={skillOptions}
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

      {previewDocument && selectedApplicationDetail && (
        <DocumentPreviewModal
          document={previewDocument}
          workerName={selectedApplicationDetail.name}
          onClose={() => setPreviewDocument(null)}
        />
      )}

      {previewWorkerPhoto && (
        <WorkerPhotoModal
          application={previewWorkerPhoto}
          onClose={() => setPreviewWorkerPhoto(null)}
        />
      )}

      {decision && selectedApplicationDetail && (
        <VerificationDecisionDialog
          decision={decision}
          workerName={selectedApplicationDetail.name}
          note={note}
          isProcessing={isSubmittingDecision}
          errorMessage={decisionError}
          onCancel={() => {
            setDecision(null)
            setDecisionError(null)
          }}
          onConfirm={confirmDecision}
        />
      )}
    </>
  )
}
