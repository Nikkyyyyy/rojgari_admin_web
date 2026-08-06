import { useEffect, useState } from 'react'

interface OtpResendControlProps {
  onResend: () => void
  durationSeconds?: number
  paused?: boolean
}

export function OtpResendControl({
  onResend,
  durationSeconds = 60,
  paused = false,
}: OtpResendControlProps) {
  const [remainingSeconds, setRemainingSeconds] = useState(durationSeconds)

  useEffect(() => {
    if (paused || remainingSeconds === 0) return

    const timeoutId = window.setTimeout(() => {
      setRemainingSeconds((current) => Math.max(0, current - 1))
    }, 1000)

    return () => window.clearTimeout(timeoutId)
  }, [paused, remainingSeconds])

  const minutes = Math.floor(remainingSeconds / 60)
  const seconds = remainingSeconds % 60
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  const isCoolingDown = remainingSeconds > 0

  const handleResend = () => {
    if (paused || isCoolingDown) return
    onResend()
    setRemainingSeconds(durationSeconds)
  }

  return (
    <button
      className="text-action otp-resend-control"
      type="button"
      onClick={handleResend}
      disabled={paused || isCoolingDown}
      data-paused={paused}
      aria-label={
        paused
          ? 'Resend Code unavailable after verification submission'
          : isCoolingDown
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
