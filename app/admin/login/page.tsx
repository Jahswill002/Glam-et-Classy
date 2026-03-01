'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function AdminLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Placeholder auth logic - to be connected with Supabase Auth
    try {
      // TODO: Connect to Supabase Auth
      console.log('Login attempt with:', email, password)
      // Simulating authentication delay
      await new Promise((resolve) => setTimeout(resolve, 1000))
      alert('Authentication coming soon - connect with Supabase Auth')
    } catch (err) {
      setError('Authentication failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-noir flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-light text-creme mb-2">
            <span>GLAM</span> <span className="text-gold italic">et</span> <span>CLASSY</span>
          </h1>
          <p className="text-text-mid text-sm">Admin Panel</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 bg-noir-mid p-8 rounded-sm">
          {error && (
            <div className="p-3 bg-dust/20 text-dust text-sm rounded">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-light text-creme mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 bg-noir border border-noir-light text-creme placeholder-text-dim focus:outline-none focus:border-gold transition-colors"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-light text-creme mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 bg-noir border border-noir-light text-creme placeholder-text-dim focus:outline-none focus:border-gold transition-colors"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-3 bg-gold text-noir font-light hover:bg-gold-light transition-colors disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

          <p className="text-center text-text-mid text-sm">
            Authentication configuration coming soon.
          </p>
        </form>
      </div>
    </div>
  )
}
