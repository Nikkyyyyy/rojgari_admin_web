import type { WorkerVerificationApplication } from '../../types/verification'

interface WorkerInformationCardProps {
  application: WorkerVerificationApplication
}

export function WorkerInformationCard({ application }: WorkerInformationCardProps) {
  const fields = [
    ['Full Name', application.name],
    ['Date of Birth', application.dateOfBirth],
    ['Address', application.address],
    ['Skills', application.skills.join(', ')],
    ['Experience', application.experience],
    ['About Me', application.about],
  ]

  return (
    <section className="verification-detail-card" aria-labelledby="worker-information-title">
      <h3 id="worker-information-title">Worker Information</h3>
      <dl className="verification-information-list">
        {fields.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

