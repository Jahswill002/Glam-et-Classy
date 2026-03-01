'use client'

import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX - 12 + 'px'
        cursorRef.current.style.top = e.clientY - 12 + 'px'
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div
      ref={cursorRef}
      className="fixed w-6 h-6 border-2 border-gold rounded-full pointer-events-none z-50 hidden lg:block"
      style={{
        transform: 'translate(-50%, -50%)',
      }}
      aria-hidden="true"
    />
  )
}
