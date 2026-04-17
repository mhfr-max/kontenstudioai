import crypto from 'crypto'
import { getAllConfig } from '@/lib/config'

function hashSha256(value: string): string {
  return crypto.createHash('sha256').update(value.trim().toLowerCase()).digest('hex')
}

export interface CAPIEventData {
  /** Standard event name (PageView, ViewContent, AddToCart, InitiateCheckout, Purchase, …) */
  eventName: string
  /**
   * Unique event ID for deduplication.
   * For browser-mirrored events (ViewContent, AddToCart, InitiateCheckout, PageView)
   * this MUST match the eventID passed to fbq('track', …, { eventID }).
   * For server-only events (Purchase from webhook) generate a fresh UUID.
   */
  eventId: string
  /** Full URL of the page where the event occurred */
  eventSourceUrl?: string
  /** Plain-text email — will be SHA-256 hashed before sending */
  email?: string
  /** Plain-text phone — will be SHA-256 hashed before sending */
  phone?: string
  /** Plain-text first name — will be SHA-256 hashed */
  firstName?: string
  /** Plain-text last name — will be SHA-256 hashed */
  lastName?: string
  /** Stable user identifier (e.g. DB UUID) — will be SHA-256 hashed */
  externalId?: string
  /** Raw _fbc cookie value (NOT hashed — sent as-is per Meta spec) */
  fbc?: string
  /** Raw _fbp cookie value (NOT hashed — sent as-is per Meta spec) */
  fbp?: string
  clientIp?: string
  clientUserAgent?: string
  value?: number
  currency?: string
  contentName?: string
  contentType?: string
  orderId?: string
}

export async function sendMetaCAPIEvent(data: CAPIEventData): Promise<void> {
  const cfg = await getAllConfig()
  const pixelId = cfg.meta_pixel_id || process.env.NEXT_PUBLIC_META_PIXEL_ID
  const accessToken = cfg.meta_capi_token || process.env.META_CAPI_ACCESS_TOKEN
  const testEventCode = cfg.meta_test_event_code || process.env.META_TEST_EVENT_CODE

  if (!pixelId || !accessToken) {
    console.warn('Meta CAPI not configured, skipping event')
    return
  }

  // Build user_data — only include fields that have values
  const userData: Record<string, unknown> = {}
  if (data.email) userData.em = [hashSha256(data.email)]
  if (data.phone) userData.ph = [hashSha256(data.phone)]
  if (data.firstName) userData.fn = [hashSha256(data.firstName)]
  if (data.lastName) userData.ln = [hashSha256(data.lastName)]
  if (data.externalId) userData.external_id = [hashSha256(data.externalId)]
  // fbc / fbp are NOT hashed — Meta expects raw cookie values
  if (data.fbc) userData.fbc = data.fbc
  if (data.fbp) userData.fbp = data.fbp
  if (data.clientIp) userData.client_ip_address = data.clientIp
  if (data.clientUserAgent) userData.client_user_agent = data.clientUserAgent

  // Build custom_data
  const customData: Record<string, unknown> = {}
  if (data.value !== undefined) customData.value = data.value
  if (data.currency) customData.currency = data.currency
  if (data.contentName) customData.content_name = data.contentName
  if (data.contentType) customData.content_type = data.contentType
  if (data.orderId) customData.order_id = data.orderId

  const eventPayload: Record<string, unknown> = {
    event_name: data.eventName,
    event_time: Math.floor(Date.now() / 1000),
    event_id: data.eventId,
    action_source: 'website',
    event_source_url: data.eventSourceUrl || process.env.NEXT_PUBLIC_APP_URL,
    user_data: userData,
  }
  if (Object.keys(customData).length > 0) {
    eventPayload.custom_data = customData
  }

  const body: Record<string, unknown> = {
    data: [eventPayload],
    access_token: accessToken,
  }
  if (testEventCode) {
    body.test_event_code = testEventCode
  }

  const response = await fetch(
    `https://graph.facebook.com/v19.0/${pixelId}/events`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }
  )

  if (!response.ok) {
    const errorBody = await response.text()
    throw new Error(`Meta CAPI error: ${response.status} — ${errorBody}`)
  }
}

export interface CAPITestResult {
  success: boolean
  events_received?: number
  fbtrace_id?: string
  error?: string
  raw?: unknown
}

/**
 * Send a test PageView event to Meta CAPI using provided credentials.
 * Returns the raw Meta API response so the admin can verify connectivity.
 */
export async function testMetaCAPIConnection(
  pixelId: string,
  accessToken: string,
  testEventCode?: string
): Promise<CAPITestResult> {
  if (!pixelId || !accessToken) {
    return { success: false, error: 'Pixel ID dan Access Token wajib diisi.' }
  }

  const eventPayload = {
    event_name: 'PageView',
    event_time: Math.floor(Date.now() / 1000),
    event_id: crypto.randomUUID(),
    action_source: 'website',
    event_source_url: process.env.NEXT_PUBLIC_APP_URL || 'https://example.com',
    user_data: {
      client_ip_address: '127.0.0.1',
      client_user_agent: 'Mozilla/5.0 (admin-test)',
    },
  }

  const body: Record<string, unknown> = {
    data: [eventPayload],
    access_token: accessToken,
  }
  if (testEventCode) {
    body.test_event_code = testEventCode
  }

  try {
    const response = await fetch(
      `https://graph.facebook.com/v19.0/${pixelId}/events`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      }
    )

    const json = await response.json()

    if (!response.ok) {
      return {
        success: false,
        error: json?.error?.message ?? `HTTP ${response.status}`,
        raw: json,
      }
    }

    return {
      success: true,
      events_received: json.events_received,
      fbtrace_id: json.fbtrace_id,
      raw: json,
    }
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Network error',
    }
  }
}
