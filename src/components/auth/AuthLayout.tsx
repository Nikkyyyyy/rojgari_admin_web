import type { ReactNode } from 'react'
import { AuthBrandPanel } from './AuthBrandPanel'
import { AuthLogo } from './AuthLogo'

interface AuthLayoutProps {
  children: ReactNode
  pageClassName?: string
}

export function AuthLayout({ children, pageClassName = '' }: AuthLayoutProps) {
  return (
    <div className={`auth-layout ${pageClassName}`}>
      <AuthBrandPanel />
      <main className="auth-main">
        <div className="auth-main__mobile-brand">
          <AuthLogo compact />
        </div>
        <div className="auth-main__decoration" aria-hidden="true" />
        <div className="auth-main__content">{children}</div>
        <footer className="auth-main__footer">
          © {new Date().getFullYear()} Rojgari. Admin Portal.
        </footer>
      </main>
    </div>
  )
}
