'use client'

import { useEffect, useRef } from 'react'

export default function Hero() {
  const glam = useRef<HTMLHeadingElement>(null)
  const classy = useRef<HTMLHeadingElement>(null)
  const eyebrow = useRef<HTMLParagraphElement>(null)
  const subtitle = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const elements = [glam.current, classy.current, eyebrow.current, subtitle.current].filter(
      Boolean
    )

    elements.forEach((el, index) => {
      el!.style.opacity = '0'
      el!.style.transform = 'translateY(20px)'
      setTimeout(() => {
        el!.style.transition = 'all 0.9s ease'
        el!.style.opacity = '1'
        el!.style.transform = 'translateY(0)'
      }, index * 200 + 100)
    })
  }, [])

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-noir grain">
      <div className="absolute inset-0 bg-gradient-to-b from-noir-light via-noir to-noir opacity-60" />

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <p
          ref={eyebrow}
          className="text-xs font-light tracking-widest text-text-mid mb-8 uppercase"
        >
          Est. Gbagada, Lagos · Worn Everywhere
        </p>

        <h1 className="text-7xl md:text-8xl lg:text-9xl font-light mb-2 text-creme leading-tight">
          <span ref={glam}>Glam</span>
        </h1>

        <h1 className="text-7xl md:text-8xl lg:text-9xl font-light mb-8 text-creme leading-tight">
          <span ref={classy} className="italic text-gold">et Classy</span>
        </h1>

        <p
          ref={subtitle}
          className="text-lg md:text-xl font-light text-text-light mb-12 tracking-wide max-w-2xl mx-auto"
        >
          Where Heritage Meets Haute Couture
        </p>

        <div className="flex justify-center mt-16">
          <div className="flex flex-col gap-4 items-center">
            <span className="text-xs font-light text-text-mid uppercase tracking-widest">
              Scroll to explore
            </span>
            <div className="w-0.5 h-8 bg-gold animate-pulse" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-noir to-transparent" />
    </section>
  )
}
