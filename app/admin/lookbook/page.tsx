'use client'

import { useState } from 'react'

export default function AdminLookbookPage() {
  const [composeMode, setComposeMode] = useState(false)
  const [compose, setCompose] = useState({
    subject: '',
    message: '',
    featured_collection: '',
  })

  return (
    <div className="min-h-screen bg-noir text-creme p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-light text-creme mb-2">Lookbook Letter</h1>
        <p className="text-text-mid mb-8">Manage subscribers and send emails</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Subscribers List */}
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-light text-creme">Subscribers (0)</h3>
              <button className="px-4 py-2 border border-gold text-gold hover:bg-gold hover:text-noir transition-colors text-sm font-light">
                Export CSV
              </button>
            </div>

            <div className="bg-noir-mid border border-noir-light rounded-sm overflow-hidden">
              <div className="max-h-96 overflow-y-auto">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="border-b border-noir-light p-4 flex justify-between items-center hover:bg-noir transition-colors">
                    <div>
                      <p className="text-creme text-sm">subscriber@email.com</p>
                      <p className="text-text-mid text-xs">Joined 3 days ago</p>
                    </div>
                    <button className="text-dust hover:text-dust text-sm font-light">Remove</button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Compose Letter */}
          <div>
            <h3 className="text-2xl font-light text-creme mb-6">Compose Letter</h3>

            <form className="space-y-6">
              <div>
                <label className="block text-sm font-light text-creme mb-2">Subject</label>
                <input
                  type="text"
                  value={compose.subject}
                  onChange={(e) => setCompose({ ...compose, subject: e.target.value })}
                  className="w-full px-4 py-3 bg-noir border border-noir-light text-creme placeholder-text-dim focus:outline-none focus:border-gold"
                  placeholder="Letter subject"
                />
              </div>

              <div>
                <label className="block text-sm font-light text-creme mb-2">Message</label>
                <textarea
                  value={compose.message}
                  onChange={(e) => setCompose({ ...compose, message: e.target.value })}
                  rows={8}
                  className="w-full px-4 py-3 bg-noir border border-noir-light text-creme placeholder-text-dim focus:outline-none focus:border-gold resize-none"
                  placeholder="Write your letter..."
                />
              </div>

              <div>
                <label htmlFor="featured-collection" className="block text-sm font-light text-creme mb-2">Featured Collection (Optional)</label>
                <select id="featured-collection" className="w-full px-4 py-3 bg-noir border border-noir-light text-creme focus:outline-none focus:border-gold">
                  <option>None</option>
                  <option>Collection 1</option>
                  <option>Collection 2</option>
                </select>
              </div>

              <button
                type="button"
                className="w-full px-6 py-3 bg-gold text-noir font-light hover:bg-gold-light transition-colors"
              >
                Send to All (0)
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
