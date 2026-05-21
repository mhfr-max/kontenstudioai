'use client'

import { useEffect, useState } from 'react'
import Button from '@/components/ui/Button'

interface StickyMobileCtaProps {
  ctaText?: string
  subText?: string
  buttonClassName?: string
}

export default function StickyMobileCta({
  ctaText = 'Dapatkan Akses Sekarang',
  subText = 'Harga bisa naik kapan saja',
  buttonClassName,
}: StickyMobileCtaProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show earlier after scrolling past 200px
      setVisible(window.scrollY > 200)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToCheckoutForm = () => {
    const formEl = document.getElementById('checkout-form')
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' })
      setTimeout(() => {
        document.getElementById('checkout-name')?.focus()
      }, 600)
    }
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-white/95 backdrop-blur-sm border-t border-zinc-200 px-4 py-3 safe-bottom">
      <Button size="md" className={`w-full ${buttonClassName ?? ''}`} onClick={scrollToCheckoutForm}>
        {ctaText}
      </Button>
      <p className="text-[10px] text-center text-red-500 font-medium mt-1">{subText}</p>
    </div>
  )
}
