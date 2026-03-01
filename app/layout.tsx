import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Glam et Classy | Luxury Fashion Designer',
  description: 'Premium luxury fashion brand from Lagos, Nigeria. Heritage meets haute couture.',
  metadataBase: new URL('https://glametclassy.com'),
  openGraph: {
    title: 'Glam et Classy | Luxury Fashion Designer',
    description: 'Premium luxury fashion brand from Lagos, Nigeria. Heritage meets haute couture.',
    url: 'https://glametclassy.com',
    siteName: 'Glam et Classy',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Glam et Classy | Luxury Fashion Designer',
    description: 'Premium luxury fashion brand from Lagos, Nigeria.',
    images: ['/twitter-image.png'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  )
}

