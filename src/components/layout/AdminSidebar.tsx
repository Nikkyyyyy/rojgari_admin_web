import { useEffect, useRef } from 'react'
import { MdClose, MdLogout } from 'react-icons/md'
import { adminNavigation } from '../../constants/adminNavigation'
import { SidebarNavItem } from './SidebarNavItem'

interface AdminSidebarProps {
  collapsed: boolean
  mobileOpen: boolean
  onCloseMobile: () => void
  onLogout: () => void
}

export function AdminSidebar({
  collapsed,
  mobileOpen,
  onCloseMobile,
  onLogout,
}: AdminSidebarProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (mobileOpen) closeButtonRef.current?.focus()
  }, [mobileOpen])

  return (
    <aside
      className="admin-sidebar"
      data-mobile-open={mobileOpen}
      aria-label="Admin sidebar"
    >
      <div className="admin-sidebar__brand">
        <img
          className="admin-sidebar__logo admin-sidebar__logo--full"
          src="/assets/images/logo_text.png"
          alt="Rojgari"
        />
        <img
          className="admin-sidebar__logo admin-sidebar__logo--mark"
          src="/assets/images/logo_r.png"
          alt="Rojgari"
        />
        <span className="admin-sidebar__portal">Admin Panel</span>
        <button
          ref={closeButtonRef}
          type="button"
          className="admin-sidebar__close"
          onClick={onCloseMobile}
          aria-label="Close admin navigation"
        >
          <MdClose aria-hidden="true" />
        </button>
      </div>

      <nav className="admin-sidebar__nav" aria-label="Primary admin navigation">
        {adminNavigation.map((item) => (
          <SidebarNavItem
            key={item.path}
            item={item}
            collapsed={collapsed}
            onNavigate={onCloseMobile}
          />
        ))}
      </nav>

      <button type="button" className="admin-sidebar__logout" onClick={onLogout}>
        <MdLogout aria-hidden="true" />
        <span>Logout</span>
      </button>
    </aside>
  )
}
