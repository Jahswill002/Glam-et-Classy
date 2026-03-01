'use client'

import Image from 'next/image'
import Link from 'next/link'

interface CollectionCardProps {
  id: string
  name: string
  season?: string
  coverImageUrl?: string
  isLarge?: boolean
}

export default function CollectionCard({
  id,
  name,
  season,
  coverImageUrl,
  isLarge = false,
}: CollectionCardProps) {
  return (
    <Link href={`/collections/${id}`}>
      <div
        className={`relative overflow-hidden bg-noir-mid rounded-sm group h-full min-h-80 md:min-h-96 ${
          isLarge ? 'lg:col-span-2 lg:row-span-2' : ''
        }`}
      >
        {coverImageUrl && (
          <Image
            src={coverImageUrl}
            alt={name}
            fill
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
          />
        )}

        {!coverImageUrl && (
          <div className="w-full h-full bg-gradient-to-br from-noir-light to-noir-mid" />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-noir via-transparent to-transparent opacity-100" />

        <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-10">
          <p className="text-xs font-light tracking-widest text-gold mb-2 uppercase">
            {season || 'Featured'}
          </p>
          <h3 className="text-2xl md:text-3xl font-light text-creme mb-4">{name}</h3>
          <p className="text-xs font-light tracking-widest text-text-light uppercase group-hover:text-gold transition-colors">
            Explore Collection →
          </p>
        </div>
      </div>
    </Link>
  )
}
