import { isAxiosError } from 'axios'
import { useCallback, useEffect, useState } from 'react'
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

  const loadTrend = useCallback(() => {
    if (!getCachedBookingsTrend()) {
      setTrendState('loading')
    }
    getBookingsTrend()
      .then((points) => {
        setTrend(points)
        setTrendState('ready')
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

  useEffect(() => {
    let cancelled = false
    let intervalId: number | undefined

    const poll = () => {
      getActiveUsers()
        .then((value) => {
          if (cancelled) return
          setActiveUsers(value)
          setActiveUsersHistory((prev) => [...prev, value].slice(-ACTIVE_USERS_HISTORY_LIMIT))
          setActiveUsersState('ready')
          setActiveUsersUpdatedAt(new Date())
        })
        .catch((error) => {
          if (cancelled) return
          if (isAxiosError(error) && error.response?.status === 403) {
            window.clearInterval(intervalId)
          }
          setActiveUsersState((current) => (current === 'ready' ? current : 'error'))
        })
    }

    poll()
    intervalId = window.setInterval(poll, ACTIVE_USERS_POLL_INTERVAL_MS)

    return () => {
      cancelled = true
      window.clearInterval(intervalId)
    }
  }, [])

  const insights = computeBookingsTrendInsights(trend)
  const updatedLabel = activeUsersUpdatedAt
    ? `Updated ${activeUsersUpdatedAt.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`
    : 'Updated —'

  return (
    <>
      <AdminPageHeader title="Reports" description="Review Rojgari platform reporting." />
      <div className="reports-content">
        <div className="reports-summary-row">
          {trendState === 'ready' ? (
            <ReportSummaryCard
              tone="blue"
              icon={MdCalendarMonth}
              title="Bookings Trend (Last 24 Hours)"
              value={insights.totalBookings}
              subtitle="Total bookings in last 24 hours"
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
              subtitle="Users active in the last 5 minutes"
              badge="Live"
              footerRight={
                <>
                  {updatedLabel} <MdRefresh aria-hidden="true" />
                </>
              }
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