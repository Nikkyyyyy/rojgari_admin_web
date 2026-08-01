import type { ReactNode } from 'react'

interface AdminPageContainerProps {
  children: ReactNode
}

export function AdminPageContainer({ children }: AdminPageContainerProps) {
  return (
    <main id="admin-main-content" className="admin-page-container" tabIndex={-1}>
      {children}
    </main>
  )
}
