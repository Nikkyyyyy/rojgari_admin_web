import { useEffect, useRef } from 'react'
import {
  MdContentCopy,
  MdMoreVert,
  MdOutlineAccountCircle,
  MdOutlineManageAccounts,
  MdVerifiedUser,
} from 'react-icons/md'
import type { WorkerListItem } from '../../types/worker'

interface WorkerActionsMenuProps {
  worker: WorkerListItem
  isOpen: boolean
  onToggle: () => void
  onClose: () => void
  onView: () => void
  onOpenVerification: () => void
  onToggleAccount: () => void
  onCopy: (label: 'Phone number' | 'Email address', value: string) => void
}

export function WorkerActionsMenu({
  worker,
  isOpen,
  onToggle,
  onClose,
  onView,
  onOpenVerification,
  onToggleAccount,
  onCopy,
}: WorkerActionsMenuProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const container = containerRef.current
    if (!container || container.offsetParent === null) return

    const handlePointerDown = (event: MouseEvent) => {
      if (!container.contains(event.target as Node)) onClose()
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  const choose = (action: () => void) => {
    onClose()
    action()
  }

  const canOpenVerification = worker.verificationStatus !== 'verified'

  return (
    <div className="worker-actions-menu" ref={containerRef}>
      <button
        type="button"
        className="worker-icon-button"
        aria-label={`More actions for ${worker.name}`}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <MdMoreVert aria-hidden="true" />
      </button>

      {isOpen && (
        <div className="worker-actions-menu__popup" role="menu">
          <button type="button" role="menuitem" onClick={() => choose(onView)}>
            <MdOutlineAccountCircle aria-hidden="true" />
            View Details
          </button>
          {canOpenVerification && (
            <button type="button" role="menuitem" onClick={() => choose(onOpenVerification)}>
              <MdVerifiedUser aria-hidden="true" />
              Open Verification
            </button>
          )}
          <button
            type="button"
            role="menuitem"
            onClick={() => choose(() => onCopy('Phone number', worker.phone))}
          >
            <MdContentCopy aria-hidden="true" />
            Copy Phone Number
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => choose(() => onCopy('Email address', worker.email))}
          >
            <MdContentCopy aria-hidden="true" />
            Copy Email Address
          </button>
          <span className="worker-actions-menu__divider" role="separator" />
          <button type="button" role="menuitem" onClick={() => choose(onToggleAccount)}>
            <MdOutlineManageAccounts aria-hidden="true" />
            {worker.accountStatus === 'active' ? 'Mark Inactive' : 'Reactivate'}
          </button>
        </div>
      )}
    </div>
  )
}
