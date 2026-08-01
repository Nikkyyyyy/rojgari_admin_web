import type { ReactNode } from 'react'

interface AuthPageHeaderProps {
  icon: ReactNode
  title: string
  description: string
}

export function AuthPageHeader({
  icon,
  title,
  description,
}: AuthPageHeaderProps) {
  return (
    <header className="auth-page-header">
      <div className="auth-page-header__icon" aria-hidden="true">
        {icon}
      </div>
      <div>
        <p className="auth-page-header__portal">Rojgari Admin Portal</p>
        <h1>{title}</h1>
        <p className="auth-page-header__description">{description}</p>
      </div>
    </header>
  )
}
