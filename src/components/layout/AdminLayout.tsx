import { useCallback, useEffect, useRef, useState } from 'react'
import { MdClose, MdInfoOutline } from 'react-icons/md'
import { Outlet, useNavigate } from 'react-router-dom'
import { useAdminAuth } from '../../hooks/useAdminAuth'
import { mockAdminNotifications, mockAdminProfile } from '../../mocks/adminMockData'
import type { AdminProfileUpdateInput } from '../../types/admin'
import { AdminHeader } from './AdminHeader'
import { AdminPageContainer } from './AdminPageContainer'
import { AdminSidebar } from './AdminSidebar'
import { ChangePasswordModal } from './ChangePasswordModal'
import { LogoutConfirmationModal } from './LogoutConfirmationModal'
import { MobileSidebarOverlay } from './MobileSidebarOverlay'
import { ProfileEditModal } from './ProfileEditModal'
import { ProfileImageModal } from './ProfileImageModal'

interface LayoutNotice {
  text: string
}

type ActiveModal = 'profile' | 'profile-photo' | 'change-password' | 'logout' | null

export function AdminLayout() {
  const navigate = useNavigate()
  const { admin, changePassword, signOut, updateProfile } = useAdminAuth()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [notice, setNotice] = useState<LayoutNotice | null>(null)
  const [activeModal, setActiveModal] = useState<ActiveModal>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const closeMobileSidebar = useCallback(() => {
    if (!mobileSidebarOpen) return
    setMobileSidebarOpen(false)
    requestAnimationFrame(() => menuButtonRef.current?.focus())
  }, [mobileSidebarOpen])

  useEffect(() => {
    if (!mobileSidebarOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMobileSidebar()
    }
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleEscape)
    }
  }, [closeMobileSidebar, mobileSidebarOpen])

  useEffect(() => {
    if (!notice) return
    const timeoutId = window.setTimeout(() => setNotice(null), 6500)
    return () => window.clearTimeout(timeoutId)
  }, [notice])

  const handleMenuClick = () => {
    if (window.matchMedia('(max-width: 900px)').matches) {
      setMobileSidebarOpen(true)
      return
    }
    setSidebarCollapsed((current) => !current)
  }

  const handleHelp = () => {
    setNotice({ text: 'Help and support will be connected in a later phase.' })
  }

  const confirmLogout = () => {
    // BACKEND INTEGRATION TODO:
    // Replace this UI-only logout action after backend authentication is integrated.
    //
    // Future logout behaviour should:
    // 1. Call the approved backend logout or token-revocation flow if provided.
    // 2. Clear the approved frontend authentication state.
    // 3. Clear cached admin profile and permission data.
    // 4. Redirect to /login.
    // 5. Prevent access to protected pages after logout.
    // Frontend demo: clear only the current in-memory mock identity.
    setMobileSidebarOpen(false)
    setActiveModal(null)
    signOut()
    navigate('/login', { replace: true })
  }

  const saveProfile = async (input: AdminProfileUpdateInput) => {
    // Let a failure propagate to the modal so it can show an inline error and
    // stay open; only close + notify on success.
    await updateProfile(input)
    setActiveModal(null)
    setNotice({ text: 'Profile updated.' })
  }

  const savePassword = () => {
    setActiveModal(null)
    signOut()
    navigate('/login', { replace: true, state: { passwordChanged: true } })
  }

  const displayedAdmin = admin ?? mockAdminProfile

  return (
    <div className={`admin-shell${sidebarCollapsed ? ' admin-shell--collapsed' : ''}`}>
      <a className="skip-link" href="#admin-main-content">
        Skip to main content
      </a>
      <AdminSidebar
        collapsed={sidebarCollapsed}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={closeMobileSidebar}
        onLogout={() => setActiveModal('logout')}
      />
      <MobileSidebarOverlay open={mobileSidebarOpen} onClose={closeMobileSidebar} />

      <div className="admin-workspace">
        <AdminHeader
          admin={displayedAdmin}
          notifications={mockAdminNotifications}
          menuButtonRef={menuButtonRef}
          onMenuClick={handleMenuClick}
          onOpenProfile={() => setActiveModal('profile')}
          onOpenChangePassword={() => setActiveModal('change-password')}
          onViewProfilePhoto={() => {
            setActiveModal(displayedAdmin.avatarUrl ? 'profile-photo' : 'profile')
          }}
          onHelp={handleHelp}
          onLogout={() => setActiveModal('logout')}
        />

        <AdminPageContainer>
          {notice && (
            <div className="admin-layout-notice" role="status">
              <MdInfoOutline aria-hidden="true" />
              <span>{notice.text}</span>
              <button type="button" onClick={() => setNotice(null)} aria-label="Dismiss message">
                <MdClose aria-hidden="true" />
              </button>
            </div>
          )}
          <Outlet />
          <footer className="admin-footer">
            &copy; {new Date().getFullYear()} Rojgari. All rights reserved.
          </footer>
        </AdminPageContainer>
      </div>

      {activeModal === 'profile' && (
        <ProfileEditModal
          admin={displayedAdmin}
          onClose={() => setActiveModal(null)}
          onSave={saveProfile}
        />
      )}
      {activeModal === 'profile-photo' && displayedAdmin.avatarUrl && (
        <ProfileImageModal admin={displayedAdmin} onClose={() => setActiveModal(null)} />
      )}
      {activeModal === 'change-password' && (
        <ChangePasswordModal
          onClose={() => setActiveModal(null)}
          onSave={changePassword}
          onSaved={savePassword}
        />
      )}
      {activeModal === 'logout' && (
        <LogoutConfirmationModal
          onCancel={() => setActiveModal(null)}
          onConfirm={confirmLogout}
        />
      )}
    </div>
  )
}
