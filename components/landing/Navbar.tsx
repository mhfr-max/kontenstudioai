'use client'

import { useEffect, useState } from 'react'
import Button from '@/components/ui/Button'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToPricing = () => {
    const formEl = document.getElementById('checkout-form')
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' })
      setTimeout(() => document.getElementById('checkout-name')?.focus(), 600)
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <span className="text-xl font-bold text-zinc-900">
          Konten<span className="text-purple-600">StudioAI</span>
        </span>
        <Button size="sm" onClick={scrollToPricing}>
          Beli Sekarang
        </Button>
      </div>
    </nav>
  )
}
