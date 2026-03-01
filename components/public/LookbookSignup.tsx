'use client'

import { useState } from 'react'

export default function LookbookSignup() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      if (response.ok) {
        setSubmitted(true)
        setEmail('')
        setTimeout(() => setSubmitted(false), 3000)
      }
    } catch (error) {
      console.error('Error subscribing:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="bg-creme-mid py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-light text-noir mb-4">
          The Lookbook Letter
        </h2>
        <p className="text-lg font-light text-text-dim mb-8">
          Exclusive stories, new collections, and insider access — delivered to your inbox
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 px-4 py-3 bg-creme border border-text-dim text-noir placeholder-text-dim focus:outline-none focus:border-gold"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3 bg-noir text-gold hover:text-noir hover:bg-gold transition-colors font-light tracking-widest text-sm disabled:opacity-50"
          >
            {loading ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>

        {submitted && (
          <p className="mt-4 text-sm font-light text-gold animate-fade-in">
            Thank you for subscribing ✨
          </p>
        )}
      </div>
    </section>
  )
}
