import { AdminPageHeader } from '../../components/layout/AdminPageHeader'
import { AdminPlaceholderPanel } from '../../components/layout/AdminPlaceholderPanel'

export function SettingsPage() {
  return (
    <>
      <AdminPageHeader title="Settings" description="Configure the administration portal." />
      <AdminPlaceholderPanel message="Admin settings UI will be implemented in a later phase." />
    </>
  )
}
