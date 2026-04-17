'use client'

import { useEffect, useState, useCallback } from 'react'
import Button from '@/components/ui/Button'

interface ExitIntentPopupProps {
  heading?: string
  body?: string
  urgency?: string
  ctaText?: string
}

export default function ExitIntentPopup({
  heading = 'Tunggu dulu!',
  body = 'Kamu hampir kehilangan akses ke <strong>6 AI tools</strong> yang bisa menghemat waktu bikin konten setiap hari.',
  urgency = 'Harga spesial ini bisa naik kapan saja',
  ctaText = 'Lihat Penawaran Spesial',
}: ExitIntentPopupProps) {
  const [show, setShow] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  const handleMouseLeave = useCallback(
    (e: MouseEvent) => {
      if (e.clientY <= 0 && !dismissed && !show) {
        setShow(true)
      }
    },
    [dismissed, show]
  )

  useEffect(() => {
    // Only on desktop — mobile doesn't have mouse leave
    if (window.innerWidth < 640) return

    // Delay adding the listener so it doesn't trigger immediately
    const timeout = setTimeout(() => {
      document.addEventListener('mouseleave', handleMouseLeave)
    }, 5000)

    return () => {
      clearTimeout(timeout)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [handleMouseLeave])

  const handleDismiss = () => {
    setShow(false)
    setDismissed(true)
  }

  const scrollToPricing = () => {
    setShow(false)
    setDismissed(true)
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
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
        <Button size="lg" className="w-full" onClick={scrollToPricing}>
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
