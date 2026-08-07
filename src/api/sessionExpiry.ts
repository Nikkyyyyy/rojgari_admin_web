// A single-listener bridge between axiosClient (plain JS, outside React)
// and the React tree, so a failed token refresh can trigger a UI popup.
type SessionExpiredHandler = () => void

let handler: SessionExpiredHandler | null = null

export function setSessionExpiredHandler(nextHandler: SessionExpiredHandler | null): void {
  handler = nextHandler
}

export function notifySessionExpired(): void {
  handler?.()
}
