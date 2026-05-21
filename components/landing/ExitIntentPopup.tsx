'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import Button from '@/components/ui/Button'

interface ExitIntentPopupProps {
  heading?: string
  body?: string
  urgency?: string
  ctaText?: string
  /** Override the CTA action (e.g. open checkout modal). Defaults to scrolling to #pricing. */
  onCta?: () => void
}

export default function ExitIntentPopup({
  heading = 'Tunggu dulu!',
  body = 'Kamu hampir kehilangan akses ke <strong>6 AI tools</strong> yang bisa menghemat waktu bikin konten setiap hari.',
  urgency = 'Harga spesial ini bisa naik kapan saja',
  ctaText = 'Lihat Penawaran Spesial',
  onCta,
}: ExitIntentPopupProps) {
  const [show, setShow] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const maxScrollRef = useRef(0)
  const lastScrollYRef = useRef(0)

  const trigger = useCallback(() => {
    if (!dismissed) setShow(true)
  }, [dismissed])

  // Desktop: mouse leaves viewport through the top
  const handleMouseLeave = useCallback(
    (e: MouseEvent) => {
      if (e.clientY <= 0 && !dismissed && !show) trigger()
    },
    [dismissed, show, trigger]
  )

  // Mobile: user scrolls back up after reaching 60%+ of page depth
  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    const pct = docHeight > 0 ? scrollY / docHeight : 0

    if (pct > maxScrollRef.current) maxScrollRef.current = pct

    const scrolledUp = scrollY < lastScrollYRef.current - 80
    if (maxScrollRef.current > 0.6 && scrolledUp && !dismissed && !show) trigger()

    lastScrollYRef.current = scrollY
  }, [dismissed, show, trigger])

  useEffect(() => {
    const isMobile = window.innerWidth < 640

    const timeout = setTimeout(() => {
      if (!isMobile) {
        document.addEventListener('mouseleave', handleMouseLeave)
      } else {
        window.addEventListener('scroll', handleScroll, { passive: true })
      }
    }, 5000)

    return () => {
      clearTimeout(timeout)
      document.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [handleMouseLeave, handleScroll])

  const handleDismiss = () => {
    setShow(false)
    setDismissed(true)
  }

  const handleCta = () => {
    setShow(false)
    setDismissed(true)
    if (onCta) {
      onCta()
    } else {
      document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  if (!show) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onClick={handleDismiss}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 text-center animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-14 h-14 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
          <svg className="w-7 h-7 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-zinc-900 mb-2">
          {heading}
        </h3>
        <p className="text-zinc-600 mb-2" dangerouslySetInnerHTML={{ __html: body }} />
        <p className="text-sm text-red-600 font-semibold mb-6">
          {urgency}
        </p>
        <Button size="lg" className="w-full" onClick={handleCta}>
          {ctaText}
        </Button>
        <button
          type="button"
          onClick={handleDismiss}
          className="w-full mt-3 text-sm text-zinc-400 hover:text-zinc-600 cursor-pointer"
        >
          Tidak, terima kasih
        </button>
      </div>
    </div>
  )
}
