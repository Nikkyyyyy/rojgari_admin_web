import { AdminPageHeader } from '../../components/layout/AdminPageHeader'
import { AdminPlaceholderPanel } from '../../components/layout/AdminPlaceholderPanel'

export function CategoriesPage() {
  return (
    <>
      <AdminPageHeader
        title="Categories"
        description="Manage service categories available in Rojgari."
      />
      <AdminPlaceholderPanel message="Category management UI will be implemented in a later phase." />
    </>
  )
}
