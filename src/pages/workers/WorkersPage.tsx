import { AdminPageHeader } from '../../components/layout/AdminPageHeader'
import { AdminPlaceholderPanel } from '../../components/layout/AdminPlaceholderPanel'

export function WorkersPage() {
  return (
    <>
      <AdminPageHeader title="Workers" description="View and manage Rojgari workers." />
      <AdminPlaceholderPanel message="Worker management UI will be implemented in a later phase." />
    </>
  )
}
