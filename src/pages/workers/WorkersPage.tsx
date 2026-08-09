import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FormMessage } from '../../components/auth/FormMessage'
import { AdminDataStatePanel } from '../../components/layout/AdminDataStatePanel'
import type { AdminDataState } from '../../components/layout/AdminDataStatePanel'
import { AdminPageHeader } from '../../components/layout/AdminPageHeader'
import { WorkerDetailDrawer } from '../../components/workers/WorkerDetailDrawer'
import { WorkerStatusDialog } from '../../components/workers/WorkerStatusDialog'
import { WorkerSummaryGrid } from '../../components/workers/WorkerSummaryGrid'
import { WorkersPagination } from '../../components/workers/WorkersPagination'
import { WorkersTable } from '../../components/workers/WorkersTable'
import { WorkersToolbar } from '../../components/workers/WorkersToolbar'
import { defaultWorkerFilters } from '../../mocks/workersMockData'
import { getAllWorkers, getWorkerDetails, getWorkerStatistics } from '../../services/workerService'
import type { FormMessageState } from '../../types/auth'
import type { WorkerListFilters, WorkerListItem, WorkerSummary } from '../../types/worker'

const pageSize = 6

export function WorkersPage() {
  const navigate = useNavigate()
  const panelRef = useRef<HTMLElement>(null)
  const [workers, setWorkers] = useState<WorkerListItem[]>([])
  const [filters, setFilters] = useState<WorkerListFilters>(defaultWorkerFilters)
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedWorkerId, setSelectedWorkerId] = useState<string | null>(null)
  const [statusWorkerId, setStatusWorkerId] = useState<string | null>(null)
  const [openMenuWorkerId, setOpenMenuWorkerId] = useState<string | null>(null)
  const [message, setMessage] = useState<FormMessageState | null>(null)
  const [dataState, setDataState] = useState<AdminDataState>('loading')

  // Also used directly as part of the header's refresh handler - blanks the
  // page and shows the loading state the same way the initial load does,
  // rather than quietly swapping data in behind a spinner.
  const loadWorkers = useCallback(() => {
    setDataState('loading')
    getAllWorkers()
      .then((results) => {
        setWorkers(results)
        setDataState('ready')
      })
      .catch(() => {
        setDataState('error')
      })
  }, [])

  useEffect(() => {
    loadWorkers()
  }, [loadWorkers])

  // The summary cards load independently from the worker list above, so a
  // statistics failure doesn't blank the whole page.
  const [summaryStats, setSummaryStats] = useState<WorkerSummary | null>(null)
  const [summaryError, setSummaryError] = useState<string | null>(null)

  const loadStats = useCallback((forceReload = false) => {
    if (forceReload) {
      setSummaryStats(null)
      setSummaryError(null)
    }
    getWorkerStatistics()
      .then((stats) => {
        setSummaryStats(stats)
        setSummaryError(null)
      })
      .catch((error: unknown) => {
        setSummaryError(error instanceof Error ? error.message : 'Unable to load worker statistics.')
      })
  }, [])

  useEffect(() => {
    loadStats()
  }, [loadStats])

  const handleRefresh = () => {
    loadWorkers()
    loadStats(true)
  }

  const filteredWorkers = useMemo(() => {
    const search = filters.search.trim().toLowerCase()
    const result = workers.filter((worker) => {
      const matchesSearch = !search || [
        worker.name,
        worker.phone,
        worker.email,
        ...worker.skills.map((skill) => skill.name),
      ].some((value) => value.toLowerCase().includes(search))
      const matchesSkill = filters.skill === 'all'
        || worker.skills.some((skill) => skill.iconKey === filters.skill)
      const matchesVerification = filters.verification === 'all'
        || worker.verificationStatus === filters.verification
      const matchesAvailability = filters.availability === 'all'
        || worker.availabilityStatus === filters.availability

      return matchesSearch && matchesSkill && matchesVerification && matchesAvailability
    })

    return result.sort((first, second) => {
      switch (filters.sort) {
        case 'oldest':
          return first.registeredTimestamp - second.registeredTimestamp
        case 'name_asc':
          return first.name.localeCompare(second.name)
        case 'name_desc':
          return second.name.localeCompare(first.name)
        case 'highest_rating':
          return (second.averageRating ?? -1) - (first.averageRating ?? -1)
        case 'most_completed_jobs':
          return second.completedJobs - first.completedJobs
        case 'newest':
        default:
          return second.registeredTimestamp - first.registeredTimestamp
      }
    })
  }, [filters, workers])

  const totalPages = Math.max(1, Math.ceil(filteredWorkers.length / pageSize))
  const visibleWorkers = filteredWorkers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )
  const statusWorker = workers.find((worker) => worker.id === statusWorkerId) ?? null

  // The list row only carries summary fields, so the drawer fetches the full
  // detail (about, service areas, documents, genuine online status, latest
  // admin note) for whichever worker is selected, rather than reusing the
  // already-loaded list item.
  const [workerDetail, setWorkerDetail] = useState<WorkerListItem | null>(null)
  const [workerDetailLoading, setWorkerDetailLoading] = useState(false)
  const [workerDetailError, setWorkerDetailError] = useState<string | null>(null)

  const loadWorkerDetail = useCallback(() => {
    if (!selectedWorkerId) return
    let active = true
    setWorkerDetailLoading(true)
    setWorkerDetailError(null)
    getWorkerDetails(selectedWorkerId)
      .then((detail) => {
        if (active) setWorkerDetail(detail)
      })
      .catch((error: unknown) => {
        if (active) {
          setWorkerDetailError(error instanceof Error ? error.message : 'Unable to load worker details.')
        }
      })
      .finally(() => {
        if (active) setWorkerDetailLoading(false)
      })
    return () => {
      active = false
    }
  }, [selectedWorkerId])

  useEffect(() => {
    return loadWorkerDetail()
  }, [loadWorkerDetail])

  const updateFilters = (nextFilters: WorkerListFilters) => {
    setFilters(nextFilters)
    setCurrentPage(1)
    setOpenMenuWorkerId(null)
    setMessage(null)
  }

  const clearFilters = () => {
    setFilters(defaultWorkerFilters)
    setCurrentPage(1)
    setOpenMenuWorkerId(null)
    setMessage(null)
  }

  const changePage = (page: number) => {
    setCurrentPage(Math.min(Math.max(page, 1), totalPages))
    setOpenMenuWorkerId(null)
    requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  const openVerification = (worker: WorkerListItem) => {
    // BACKEND INTEGRATION TODO:
    // After backend integration, pass the confirmed verification
    // application identifier rather than a frontend mock worker ID.
    navigate('/worker-verification', { state: { workerMockId: worker.id } })
  }

  const copyContact = async (label: 'Phone number' | 'Email address', value: string) => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard is unavailable')
      await new Promise<void>((resolve, reject) => {
        const timeoutId = window.setTimeout(
          () => reject(new Error('Clipboard request timed out')),
          800,
        )

        navigator.clipboard.writeText(value).then(
          () => {
            window.clearTimeout(timeoutId)
            resolve()
          },
          (error: unknown) => {
            window.clearTimeout(timeoutId)
            reject(error)
          },
        )
      })
      setMessage({ kind: 'success', text: `${label} copied.` })
    } catch {
      setMessage({
        kind: 'info',
        text: `Copy is unavailable in this browser. ${label}: ${value}`,
      })
    }
  }

  const confirmAccountStatus = () => {
    if (!statusWorker) return
    const nextStatus = statusWorker.accountStatus === 'active' ? 'inactive' : 'active'
    setWorkers((currentWorkers) => currentWorkers.map((worker) => (
      worker.id === statusWorker.id ? { ...worker, accountStatus: nextStatus } : worker
    )))
    setStatusWorkerId(null)
    setOpenMenuWorkerId(null)
    setMessage({
      kind: 'success',
      text: 'Worker status updated in frontend preview only.',
    })
  }

  if (dataState !== 'ready') {
    return (
      <>
        <AdminPageHeader title="Workers" description="View and manage workers registered on the platform." />
        <AdminDataStatePanel state={dataState} resourceName="workers" onRetry={loadWorkers} />
      </>
    )
  }

  return (
    <div className="workers-content">
      <AdminPageHeader
        title="Workers"
        description="View and manage workers registered on the platform."
        onRefresh={handleRefresh}
      />

      {summaryStats ? (
        <WorkerSummaryGrid stats={summaryStats} />
      ) : summaryError ? (
        <p className="workers-summary-error" role="alert">{summaryError}</p>
      ) : (
        <p className="workers-summary-loading" role="status">Loading worker statistics…</p>
      )}

      <WorkersToolbar
        filters={filters}
        resultCount={filteredWorkers.length}
        onChange={updateFilters}
        onClear={clearFilters}
      />

      <FormMessage message={message} />

      <section ref={panelRef} className="workers-panel" aria-labelledby="registered-workers-heading">
        <header className="workers-panel__header">
          <div>
            <h2 id="registered-workers-heading">Registered Workers</h2>
            <p>Review worker profiles, verification and work summaries.</p>
          </div>
          <span>{filteredWorkers.length} results</span>
        </header>

        <WorkersTable
          workers={visibleWorkers}
          openMenuWorkerId={openMenuWorkerId}
          onToggleMenu={(workerId) => setOpenMenuWorkerId((current) => (
            current === workerId ? null : workerId
          ))}
          onCloseMenu={() => setOpenMenuWorkerId(null)}
          onView={(worker) => setSelectedWorkerId(worker.id)}
          onOpenVerification={openVerification}
          onToggleAccount={(worker) => setStatusWorkerId(worker.id)}
          onCopy={copyContact}
        />

        <WorkersPagination
          currentPage={currentPage}
          pageSize={pageSize}
          totalItems={filteredWorkers.length}
          totalPages={totalPages}
          onPageChange={changePage}
        />
      </section>

      {selectedWorkerId && (
        <WorkerDetailDrawer
          worker={workerDetail}
          isLoading={workerDetailLoading}
          errorMessage={workerDetailError}
          onClose={() => setSelectedWorkerId(null)}
          onRefresh={loadWorkerDetail}
        />
      )}

      {statusWorker && (
        <WorkerStatusDialog
          worker={statusWorker}
          onClose={() => setStatusWorkerId(null)}
          onConfirm={confirmAccountStatus}
        />
      )}
    </div>
  )
}
