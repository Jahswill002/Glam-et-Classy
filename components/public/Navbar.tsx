'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-noir-mid/95 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-light tracking-widest text-creme">
          GLAM <span className="text-gold italic">et</span> CLASSY
        </Link>

        <div className="hidden md:flex gap-8 items-center">
          <Link
            href="/collections"
            className="text-sm font-light text-text-light hover:text-gold transition-colors"
          >
            COLLECTIONS
          </Link>
          <Link
            href="/shop"
            className="text-sm font-light text-text-light hover:text-gold transition-colors"
          >
            SHOP
          </Link>
          <Link
            href="/the-designer"
            className="text-sm font-light text-text-light hover:text-gold transition-colors"
          >
            THE DESIGNER
          </Link>
          <Link
            href="/atelier"
            className="text-sm font-light text-text-light hover:text-gold transition-colors"
          >
            ATELIER
          </Link>
        </div>
      </div>
    </nav>
  )
}
