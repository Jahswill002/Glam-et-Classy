'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

interface ProductCardProps {
  id: string
  name: string
  fabricDetail?: string
  price?: string
  images?: string[]
  collectionName?: string
}

export default function ProductCard({
  id,
  name,
  fabricDetail,
  price,
  images = [],
  collectionName,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const mainImage = images?.[0] || ''
  const secondImage = images?.[1]

  return (
    <Link href={`/shop/${id}`}>
      <div
        className="group relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-noir-mid rounded-sm mb-4">
          {mainImage && (
            <Image
              src={mainImage}
              alt={name}
              fill
              className="object-cover w-full h-full"
            />
          )}

          {!mainImage && (
            <div className="w-full h-full bg-gradient-to-br from-noir-light to-noir-mid flex items-center justify-center">
              <span className="text-text-dim text-xs">No image</span>
            </div>
          )}

          {/* Second Image on Hover */}
          {secondImage && isHovered && (
            <div className="absolute inset-0">
              <Image
                src={secondImage}
                alt={name}
                fill
                className="object-cover w-full h-full animate-fade-in"
              />
            </div>
          )}

          {/* Reserve Overlay */}
          <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <button className="px-6 py-2 border border-gold text-gold text-sm font-light tracking-widest hover:bg-gold hover:text-noir transition-colors">
              RESERVE THIS PIECE
            </button>
          </div>

          {/* Collection Badge */}
          {collectionName && (
            <div className="absolute top-4 left-4 bg-noir/80 backdrop-blur-sm px-3 py-1 rounded-sm">
              <span className="text-xs font-light text-gold tracking-widest">{collectionName}</span>
            </div>
          )}
        </div>

        {/* Product Details */}
        <h3 className="text-base font-light text-creme mb-2 group-hover:text-gold transition-colors">
          {name}
        </h3>

        {fabricDetail && <p className="text-xs font-light text-text-mid mb-2">{fabricDetail}</p>}

        {price && <p className="text-sm font-light text-text-light">{price}</p>}
      </div>
    </Link>
  )
}
