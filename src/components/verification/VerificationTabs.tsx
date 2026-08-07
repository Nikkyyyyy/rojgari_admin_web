import type { KeyboardEvent } from 'react'
import type { VerificationTab, VerificationTabCounts } from '../../types/verification'

interface VerificationTabsProps {
  activeTab: VerificationTab
  counts: VerificationTabCounts
  onChange: (tab: VerificationTab) => void
}

const tabs: Array<{ id: VerificationTab; label: string }> = [
  { id: 'pending', label: 'Pending' },
  { id: 'verified', label: 'Verified' },
  { id: 'rejected', label: 'Rejected' },
  { id: 'resubmit', label: 'Resubmit' },
  { id: 'all', label: 'All' },
]

export function VerificationTabs({ activeTab, counts, onChange }: VerificationTabsProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const direction = event.key === 'ArrowRight' ? 1 : -1
    const nextIndex = (index + direction + tabs.length) % tabs.length
    const nextTab = tabs[nextIndex]
    onChange(nextTab.id)
    document.getElementById(`verification-tab-${nextTab.id}`)?.focus()
  }

  return (
    <div className="verification-tabs" role="tablist" aria-label="Verification status">
      {tabs.map((tab, index) => (
        <button
          key={tab.id}
          id={`verification-tab-${tab.id}`}
          type="button"
          role="tab"
          aria-selected={activeTab === tab.id}
          aria-controls="verification-application-panel"
          tabIndex={activeTab === tab.id ? 0 : -1}
          className={`verification-tab ${activeTab === tab.id ? 'verification-tab--active' : ''}`}
          onClick={() => onChange(tab.id)}
          onKeyDown={(event) => handleKeyDown(event, index)}
        >
          {tab.label} <span>({counts[tab.id]})</span>
        </button>
      ))}
    </div>
  )
}

