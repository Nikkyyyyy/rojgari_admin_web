import { NavLink } from 'react-router-dom'
import type { AdminNavigationItem } from '../../types/admin'

interface SidebarNavItemProps {
  item: AdminNavigationItem
  collapsed: boolean
  onNavigate: () => void
}

export function SidebarNavItem({ item, collapsed, onNavigate }: SidebarNavItemProps) {
  const Icon = item.icon

  return (
    <NavLink
      to={item.path}
      end
      title={collapsed ? item.label : undefined}
      onClick={onNavigate}
      className={({ isActive }) =>
        `sidebar-nav-item${isActive ? ' sidebar-nav-item--active' : ''}`
      }
    >
      <span className="sidebar-nav-item__active-marker" aria-hidden="true" />
      <Icon className="sidebar-nav-item__icon" aria-hidden="true" />
      <span className="sidebar-nav-item__label">{item.label}</span>
    </NavLink>
  )
}
