/**
 * Client-side Meta Pixel helper with CAPI dedup.
 *
 * Every call:
 *  1. Fires fbq('track', ...) with a unique eventID so Meta can deduplicate
 *     against the server-side CAPI mirror.
 *  2. POSTs to /api/capi so the same event is recorded server-side.
 *
 * Must only be imported in 'use client' files.
 */

function getCookie(name: string): string | undefined {
  if (typeof document === 'undefined') return undefined
  const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))
  return m ? decodeURIComponent(m[1]) : undefined
}

export interface PixelEventOptions {
  email?: string
  phone?: string
  value?: number
  currency?: string
  contentName?: string
}

export function trackPixelEvent(eventName: string, options: PixelEventOptions = {}) {
  if (typeof window === 'undefined') return

  const eventId = crypto.randomUUID()
  const fbc = getCookie('_fbc')
  const fbp = getCookie('_fbp')

  // 1. Browser Pixel — pass eventID so Meta can deduplicate with CAPI
  if (typeof window.fbq === 'function') {
    const pixelData: Record<string, unknown> = {}
    if (options.value !== undefined) pixelData.value = options.value
    if (options.currency) pixelData.currency = options.currency
    if (options.contentName) pixelData.content_name = options.contentName
    window.fbq('track', eventName, pixelData, { eventID: eventId })
  }

  // 2. Server CAPI mirror — non-blocking, fire-and-forget
  const payload: Record<string, unknown> = {
    eventName,
    eventId,
    eventSourceUrl: window.location.href,
    fbc,
    fbp,
  }
  if (options.email) payload.email = options.email
  if (options.phone) payload.phone = options.phone
  if (options.value !== undefined) payload.value = options.value
  if (options.currency) payload.currency = options.currency
  if (options.contentName) payload.contentName = options.contentName

  fetch('/api/capi', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).catch((err) => console.warn('[CAPI relay]', err))
}

/**
 * Read browser Meta click-ID cookies — used by checkout to persist context
 * so the server-side Purchase CAPI can include fbc/fbp.
 */
export function getMetaBrowserContext(): { fbc?: string; fbp?: string } {
  return {
    fbc: getCookie('_fbc'),
    fbp: getCookie('_fbp'),
  }
}
