interface AuthLogoProps {
  compact?: boolean
}

export function AuthLogo({ compact = false }: AuthLogoProps) {
  return (
    <div className={`auth-logo${compact ? ' auth-logo--compact' : ''}`}>
      <img
        src="/assets/images/logo_text.png"
        alt="Rojgari"
        className="auth-logo__image"
      />
      <span className="auth-logo__portal">Admin Portal</span>
    </div>
  )
}
