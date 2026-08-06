import { useEffect, useState } from 'react'

interface OtpResendControlProps {
  onResend: () => void
  durationSeconds?: number
}

export function OtpResendControl({
  onResend,
  durationSeconds = 60,
}: OtpResendControlProps) {
  const [remainingSeconds, setRemainingSeconds] = useState(durationSeconds)

  useEffect(() => {
    if (remainingSeconds === 0) return

    const timeoutId = window.setTimeout(() => {
      setRemainingSeconds((current) => Math.max(0, current - 1))
    }, 1000)

    return () => window.clearTimeout(timeoutId)
  }, [remainingSeconds])

  const minutes = Math.floor(remainingSeconds / 60)
  const seconds = remainingSeconds % 60
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  const isCoolingDown = remainingSeconds > 0

  const handleResend = () => {
    if (isCoolingDown) return
    onResend()
    setRemainingSeconds(durationSeconds)
  }

  return (
    <button
      className="text-action otp-resend-control"
      type="button"
      onClick={handleResend}
      disabled={isCoolingDown}
      aria-label={
        isCoolingDown
          ? `Resend Code available in ${remainingSeconds} seconds`
          : 'Resend Code'
      }
    >
      <span>Resend Code</span>
      <span className="otp-resend-control__timer" role="timer" aria-live="off">
        {formattedTime}
      </span>
    </button>
  )
}
