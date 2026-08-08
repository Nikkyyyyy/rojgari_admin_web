import type { ReactNode } from 'react'
import { MdRefresh } from 'react-icons/md'

interface AdminPageHeaderProps {
  title: string
  description: string
  actions?: ReactNode
  secondaryContent?: ReactNode
  onRefresh?: () => void
  isRefreshing?: boolean
}

export function AdminPageHeader({
  title,
  description,
  actions,
  secondaryContent,
  onRefresh,
  isRefreshing = false,
}: AdminPageHeaderProps) {
  return (
    <header className="admin-page-header">
      <div className="admin-page-header__main">
        <div>
          <div className="admin-page-header__title-row">
            <h1>{title}</h1>
            {onRefresh && (
              <button
                type="button"
                className={`admin-page-header__refresh-button${isRefreshing ? ' admin-page-header__refresh-button--spinning' : ''}`}
                onClick={onRefresh}
                disabled={isRefreshing}
                aria-label={isRefreshing ? 'Refreshing' : 'Refresh'}
              >
                <MdRefresh aria-hidden="true" />
              </button>
            )}
          </div>
          <p>{description}</p>
        </div>
        {actions && <div className="admin-page-header__actions">{actions}</div>}
      </div>
      {secondaryContent && (
        <div className="admin-page-header__secondary">{secondaryContent}</div>
      )}
    </header>
  )
}
