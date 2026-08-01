interface MobileSidebarOverlayProps {
  open: boolean
  onClose: () => void
}

export function MobileSidebarOverlay({ open, onClose }: MobileSidebarOverlayProps) {
  return (
    <button
      type="button"
      className="mobile-sidebar-overlay"
      data-open={open}
      onClick={onClose}
      aria-label="Close admin navigation"
      tabIndex={open ? 0 : -1}
    />
  )
}
