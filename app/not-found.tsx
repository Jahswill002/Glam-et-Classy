import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-noir flex items-center justify-center px-6">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-8xl font-light text-gold mb-4">404</h1>
        <h2 className="text-4xl font-light text-creme mb-4">
          This page doesn't exist — but your perfect piece does.
        </h2>
        <p className="text-text-light mb-8">
          Let's get you back to discovering something extraordinary.
        </p>
        <Link
          href="/"
          className="inline-block px-8 py-3 border border-gold text-gold hover:bg-gold hover:text-noir transition-all duration-300 font-light tracking-widest text-sm"
        >
          RETURN HOME
        </Link>
      </div>
    </div>
  )
}
