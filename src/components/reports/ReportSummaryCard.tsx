import type { ReactNode } from 'react'
import type { IconType } from 'react-icons'

interface ReportSummaryCardProps {
  tone: 'blue' | 'green'
  icon: IconType
  title: string
  value: ReactNode
  subtitle: string
  badge?: ReactNode
  footerRight?: ReactNode
}

export function ReportSummaryCard({
  tone,
  icon: Icon,
  title,
  value,
  subtitle,
  badge,
  footerRight,
}: ReportSummaryCardProps) {
  return (
    <article className={`report-summary-card report-summary-card--${tone}`}>
      <div className="report-summary-card__header">
        <span className="report-summary-card__icon">
          <Icon aria-hidden="true" />
        </span>
        <span className="report-summary-card__title">{title}</span>
        {badge && <span className="report-summary-card__badge">{badge}</span>}
      </div>
      <strong className="report-summary-card__value">{value}</strong>
      <div className="report-summary-card__footer">
        <span>{subtitle}</span>
        {footerRight}
      </div>
    </article>
  )
}