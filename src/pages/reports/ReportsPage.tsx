import { isAxiosError } from 'axios'
import { useCallback, useEffect, useRef, useState } from 'react'
import { MdCalendarMonth, MdPeopleAlt, MdRefresh } from 'react-icons/md'
import { AdminDataStatePanel } from '../../components/layout/AdminDataStatePanel'
import type { AdminDataState } from '../../components/layout/AdminDataStatePanel'
import { AdminPageHeader } from '../../components/layout/AdminPageHeader'
import { ActiveUsersPanel } from '../../components/reports/ActiveUsersPanel'
import { BookingsTrendChart } from '../../components/reports/BookingsTrendChart'
import { QuickInsightsPanel } from '../../components/reports/QuickInsightsPanel'
import { ReportSummaryCard } from '../../components/reports/ReportSummaryCard'
import { getActiveUsers, getBookingsTrend, getCachedBookingsTrend } from '../../services/reportsService'
import { computeBookingsTrendInsights } from '../../utils/reportsInsights'
import type { BookingsTrendPoint } from '../../types/reports'

const ACTIVE_USERS_POLL_INTERVAL_MS = 45_000
const ACTIVE_USERS_HISTORY_LIMIT = 20

export function ReportsPage() {
  const [trend, setTrend] = useState<BookingsTrendPoint[]>(() => getCachedBookingsTrend() ?? [])
  const [trendState, setTrendState] = useState<AdminDataState>(() =>
    getCachedBookingsTrend() ? 'ready' : 'loading',
  )

  // Also used directly as part of the header's refresh handler - `forceLoading`
  // lets a manual refresh blank the page and show the loading state even
  // when a cached value already exists, the same way the initial load does
  // when there's no cache yet. Navigating back to this page (cache present,
  // forceLoading false) still shows the cached data instantly with no blank.
  const loadTrend = useCallback((forceLoading = false) => {
    if (forceLoading || !getCachedBookingsTrend()) {
      setTrendState('loading')
    }
    getBookingsTrend()
      .then((points) => {
        setTrend(points)
        setTrendState('ready')
        setTrendUpdatedAt(new Date())
      })
      .catch(() => {
        if (!getCachedBookingsTrend()) {
          setTrendState('error')
        }
      })
  }, [])

  useEffect(() => {
    loadTrend()
  }, [loadTrend])

  const [activeUsers, setActiveUsers] = useState(0)
  const [activeUsersHistory, setActiveUsersHistory] = useState<number[]>([])
  const [activeUsersState, setActiveUsersState] = useState<AdminDataState>('loading')
  const [activeUsersUpdatedAt, setActiveUsersUpdatedAt] = useState<Date | null>(null)
  const [trendUpdatedAt, setTrendUpdatedAt] = useState<Date | null>(null)
  const mountedRef = useRef(true)
  const activeUsersIntervalRef = useRef<number | undefined>(undefined)

  // Extracted so the header's refresh button can trigger an immediate poll
  // on top of the regular interval, not just the interval itself.
  // `forceLoading` blanks the active-users panel back to its loading state
  // first - only passed true by the manual refresh, never by the recurring
  // interval poll (which should update the live gauge smoothly, not blank
  // it every 45 seconds).
  const pollActiveUsers = useCallback((forceLoading = false) => {
    if (forceLoading) setActiveUsersState('loading')
    getActiveUsers()
      .then((value) => {
        if (!mountedRef.current) return
        setActiveUsers(value)
        setActiveUsersHistory((prev) => [...prev, value].slice(-ACTIVE_USERS_HISTORY_LIMIT))
        setActiveUsersState('ready')
        setActiveUsersUpdatedAt(new Date())
      })
      .catch((error) => {
        if (!mountedRef.current) return
        if (isAxiosError(error) && error.response?.status === 403) {
          window.clearInterval(activeUsersIntervalRef.current)
        }
        setActiveUsersState((current) => (current === 'ready' ? current : 'error'))
      })
  }, [])

  useEffect(() => {
    mountedRef.current = true
    pollActiveUsers()
    activeUsersIntervalRef.current = window.setInterval(pollActiveUsers, ACTIVE_USERS_POLL_INTERVAL_MS)

    return () => {
      mountedRef.current = false
      window.clearInterval(activeUsersIntervalRef.current)
    }
  }, [pollActiveUsers])

  const handleRefresh = () => {
    loadTrend(true)
    pollActiveUsers(true)
  }

  const insights = computeBookingsTrendInsights(trend)
  const updatedLabel = activeUsersUpdatedAt
    ? `Updated ${activeUsersUpdatedAt.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`
    : 'Updated —'
  
  const trendUpdatedLabel = trendUpdatedAt
  ? `Updated ${trendUpdatedAt.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`
  : 'Updated —'

  return (
    <>
      <AdminPageHeader
        title="Reports"
        description="Review Rojgari platform reporting."
        onRefresh={handleRefresh}
        isRefreshing={trendState === 'loading' || activeUsersState === 'loading'}
      />
      <div className="reports-content">
        <div className="reports-summary-row">
          {trendState === 'ready' ? (
            <ReportSummaryCard
              tone="blue"
              icon={MdCalendarMonth}
              title="Bookings Trend (Last 24 Hours)"
              value={insights.totalBookings}
              subtitle="Total bookings in last 24 hours"
              footerRight={trendUpdatedLabel}
            />
          ) : (
            <AdminDataStatePanel state={trendState} resourceName="booking trend summary" onRetry={loadTrend} />
          )}

          {activeUsersState === 'ready' ? (
            <ReportSummaryCard
              tone="green"
              icon={MdPeopleAlt}
              title="Active Users (Right Now)"
              value={activeUsers}
              subtitle="Users active Right now"
              footerRight={updatedLabel}
            />
          ) : (
            <AdminDataStatePanel state={activeUsersState} resourceName="active users summary" />
          )}
        </div>

        <div className="reports-main-row">
          {trendState === 'ready' ? (
            <BookingsTrendChart data={trend} />
          ) : (
            <AdminDataStatePanel state={trendState} resourceName="booking trend chart" onRetry={loadTrend} />
          )}

          {activeUsersState === 'ready' ? (
            <ActiveUsersPanel
              value={activeUsers}
              history={activeUsersHistory}
              refreshIntervalSeconds={45}
              updatedLabel={updatedLabel}
            />
          ) : (
            <AdminDataStatePanel state={activeUsersState} resourceName="active users panel" />
          )}
        </div>

        {trendState === 'ready' && <QuickInsightsPanel insights={insights} />}
      </div>
    </>
  )
}