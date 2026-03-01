'use client'

import { useState } from 'react'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'

export default function AtelierPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    city: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitted(true)
        setFormData({
          name: '',
          email: '',
          city: '',
          subject: '',
          message: '',
        })
        setTimeout(() => setSubmitted(false), 3000)
      }
    } catch (error) {
      console.error('Error submitting inquiry:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-noir pt-24 px-6 pb-16">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-6xl font-light text-creme mb-4 text-center">Begin Your Story</h1>
          <p className="text-center text-text-light mb-12">
            The Glam et Classy atelier is a sacred space where your vision becomes reality.
            Whether you seek a bespoke creation or a consultation on the perfect piece, we
            invite you to begin your story with us.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6 bg-noir-mid p-8 rounded-sm">
            <div>
              <label className="block text-sm font-light text-creme mb-2">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-noir border border-noir-light text-creme placeholder-text-dim focus:outline-none focus:border-gold transition-colors"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block text-sm font-light text-creme mb-2">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-noir border border-noir-light text-creme placeholder-text-dim focus:outline-none focus:border-gold transition-colors"
                placeholder="Your email"
              />
            </div>

            <div>
              <label className="block text-sm font-light text-creme mb-2">City</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-noir border border-noir-light text-creme placeholder-text-dim focus:outline-none focus:border-gold transition-colors"
                placeholder="Your city"
              />
            </div>

            <div>
              <label className="block text-sm font-light text-creme mb-2">Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-noir border border-noir-light text-creme placeholder-text-dim focus:outline-none focus:border-gold transition-colors"
                placeholder="Inquiry subject"
              />
            </div>

            <div>
              <label className="block text-sm font-light text-creme mb-2">Message *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-noir border border-noir-light text-creme placeholder-text-dim focus:outline-none focus:border-gold transition-colors resize-none"
                placeholder="Tell us about your vision..."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-8 py-3 border border-gold text-gold hover:bg-gold hover:text-noir transition-all duration-300 font-light tracking-widest text-sm disabled:opacity-50"
            >
              {loading ? 'Submitting...' : 'Submit Inquiry'}
            </button>

            {submitted && (
              <p className="text-center text-gold text-sm animate-fade-in">
                Thank you for your inquiry. We'll be in touch soon. ✨
              </p>
            )}
          </form>
        </div>
      </main>
      <Footer />
    </>
  )
}
