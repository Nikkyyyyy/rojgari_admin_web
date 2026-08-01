import { MdConstruction } from 'react-icons/md'

interface AdminPlaceholderPanelProps {
  message: string
}

export function AdminPlaceholderPanel({ message }: AdminPlaceholderPanelProps) {
  return (
    <section className="admin-placeholder-panel" aria-label="Upcoming page implementation">
      <span className="admin-placeholder-panel__icon" aria-hidden="true">
        <MdConstruction />
      </span>
      <div>
        <h2>Page foundation ready</h2>
        <p>{message}</p>
      </div>
    </section>
  )
}
