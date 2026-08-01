import { MdCheckCircleOutline, MdErrorOutline, MdInfoOutline } from 'react-icons/md'
import type { FormMessageState } from '../../types/auth'

interface FormMessageProps {
  message: FormMessageState | null
}

const icons = {
  error: MdErrorOutline,
  success: MdCheckCircleOutline,
  info: MdInfoOutline,
}

export function FormMessage({ message }: FormMessageProps) {
  if (!message) return null

  const Icon = icons[message.kind]
  return (
    <div
      className={`form-message form-message--${message.kind}`}
      role={message.kind === 'error' ? 'alert' : 'status'}
    >
      <Icon aria-hidden="true" />
      <span>{message.text}</span>
    </div>
  )
}
