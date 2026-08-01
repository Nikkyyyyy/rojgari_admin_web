import { Link } from 'react-router-dom'

interface AuthFooterLinkProps {
  text: string
  linkText: string
  to: string
}

export function AuthFooterLink({ text, linkText, to }: AuthFooterLinkProps) {
  return (
    <p className="auth-footer-link">
      {text}{' '}
      <Link to={to}>{linkText}</Link>
    </p>
  )
}
