'use client'

import { useEffect } from 'react'

// Fires once per page load — no cookies, no fingerprinting
export default function PageViewTracker() {
  useEffect(() => {
    navigator.sendBeacon('/api/pv')
  }, [])

  return null
}
