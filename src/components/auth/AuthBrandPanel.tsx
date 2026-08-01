import {
  MdAdminPanelSettings,
  MdOutlineDashboardCustomize,
  MdOutlineSecurity,
  MdPeopleOutline,
} from 'react-icons/md'
import { AuthLogo } from './AuthLogo'

const portalHighlights = [
  { icon: MdPeopleOutline, label: 'People and access' },
  { icon: MdOutlineSecurity, label: 'Trust and verification' },
  { icon: MdOutlineDashboardCustomize, label: 'Platform oversight' },
]

export function AuthBrandPanel() {
  return (
    <aside className="auth-brand" aria-label="Rojgari Admin Portal">
      <div className="auth-brand__orb auth-brand__orb--one" aria-hidden="true" />
      <div className="auth-brand__orb auth-brand__orb--two" aria-hidden="true" />
      <div className="auth-brand__content">
        <AuthLogo />
        <div className="auth-brand__icon" aria-hidden="true">
          <MdAdminPanelSettings />
        </div>
        <p className="auth-brand__eyebrow">Secure administration</p>
        <h2>Manage Rojgari with clarity and confidence.</h2>
        <p className="auth-brand__description">
          A focused workspace for overseeing the people, services, and activity
          that keep the Rojgari platform moving.
        </p>
        <ul className="auth-brand__highlights" aria-label="Portal capabilities">
          {portalHighlights.map(({ icon: Icon, label }) => (
            <li key={label}>
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="auth-brand__footer">Rojgari administration workspace</p>
    </aside>
  )
}
