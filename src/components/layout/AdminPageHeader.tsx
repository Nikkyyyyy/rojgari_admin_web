import type { ReactNode } from 'react'

interface AdminPageHeaderProps {
  title: string
  description: string
  actions?: ReactNode
  secondaryContent?: ReactNode
}

export function AdminPageHeader({
  title,
  description,
  actions,
  secondaryContent,
}: AdminPageHeaderProps) {
  return (
    <header className="admin-page-header">
      <div className="admin-page-header__main">
        <div>
          <h1>{title}</h1>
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
