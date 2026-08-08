import { MdCalendarMonth, MdTrendingDown, MdTrendingUp } from 'react-icons/md'
import type { BookingsTrendInsights } from '../../types/reports'

interface QuickInsightsPanelProps {
  insights: BookingsTrendInsights
}

export function QuickInsightsPanel({ insights }: QuickInsightsPanelProps) {
  const { totalBookings, peakHour, lowestHour } = insights

  return (
    <section className="dashboard-panel reports-insights" aria-label="Quick insights">
      <div className="dashboard-panel__header">
        <h2>Quick Insights</h2>
      </div>
      <div className="reports-insights__row">
        <div className="reports-insights__item">
          <span className="reports-insights__icon reports-insights__icon--blue">
            <MdTrendingUp aria-hidden="true" />
          </span>
          <div>
            <span className="reports-insights__label">Peak Hour</span>
            <strong className="reports-insights__value">{peakHour?.label ?? '—'}</strong>
            <span className="reports-insights__caption">Most bookings created</span>
          </div>
        </div>

        <div className="reports-insights__item">
          <span className="reports-insights__icon reports-insights__icon--purple">
            <MdTrendingDown aria-hidden="true" />
          </span>
          <div>
            <span className="reports-insights__label">Lowest Hour</span>
            <strong className="reports-insights__value">{lowestHour?.label ?? '—'}</strong>
            <span className="reports-insights__caption">Lowest bookings created</span>
          </div>
        </div>

        <div className="reports-insights__item">
          <span className="reports-insights__icon reports-insights__icon--orange">
            <MdCalendarMonth aria-hidden="true" />
          </span>
          <div>
            <span className="reports-insights__label">Total Bookings</span>
            <strong className="reports-insights__value">{totalBookings}</strong>
            <span className="reports-insights__caption">In the last 24 hours</span>
          </div>
        </div>
      </div>
    </section>
  )
}