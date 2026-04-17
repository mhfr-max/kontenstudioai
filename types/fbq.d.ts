interface FbqEventOptions {
  /** Unique event ID used by Meta to deduplicate browser Pixel vs server CAPI */
  eventID?: string
}

interface Fbq {
  (action: 'init', pixelId: string, params?: Record<string, unknown>): void
  (
    action: 'track',
    event: string,
    params?: Record<string, unknown>,
    options?: FbqEventOptions
  ): void
  (
    action: 'trackCustom',
    event: string,
    params?: Record<string, unknown>,
    options?: FbqEventOptions
  ): void
}

interface Window {
  fbq: Fbq
  _fbq?: Fbq
}
