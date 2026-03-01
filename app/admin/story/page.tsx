'use client'

import { useState } from 'react'

export default function AdminStoryPage() {
  const [story, setStory] = useState({
    designer_name: '',
    tagline: 'Her story lives here.',
    story_body: '',
    quote: '',
  })

  return (
    <div className="min-h-screen bg-noir text-creme p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-light text-creme mb-2">My Story</h1>
        <p className="text-text-mid mb-8">Edit your designer story</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Edit Form */}
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-light text-creme mb-2">Designer Name</label>
              <input
                type="text"
                value={story.designer_name}
                onChange={(e) => setStory({ ...story, designer_name: e.target.value })}
                className="w-full px-4 py-3 bg-noir-mid border border-noir-light text-creme placeholder-text-dim focus:outline-none focus:border-gold"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block text-sm font-light text-creme mb-2">Tagline</label>
              <input
                type="text"
                value={story.tagline}
                onChange={(e) => setStory({ ...story, tagline: e.target.value })}
                className="w-full px-4 py-3 bg-noir-mid border border-noir-light text-creme placeholder-text-dim focus:outline-none focus:border-gold"
                placeholder="Your tagline"
              />
            </div>

            <div>
              <label className="block text-sm font-light text-creme mb-2">Story Body</label>
              <textarea
                value={story.story_body}
                onChange={(e) => setStory({ ...story, story_body: e.target.value })}
                rows={6}
                className="w-full px-4 py-3 bg-noir-mid border border-noir-light text-creme placeholder-text-dim focus:outline-none focus:border-gold resize-none"
                placeholder="Tell your story..."
              />
            </div>

            <div>
              <label className="block text-sm font-light text-creme mb-2">Pull Quote</label>
              <input
                type="text"
                value={story.quote}
                onChange={(e) => setStory({ ...story, quote: e.target.value })}
                className="w-full px-4 py-3 bg-noir-mid border border-noir-light text-creme placeholder-text-dim focus:outline-none focus:border-gold"
                placeholder="A memorable quote"
              />
            </div>

            <div>
              <label className="block text-sm font-light text-creme mb-2">Portrait Image</label>
              <div className="border-2 border-dashed border-noir-light p-8 rounded-sm text-center">
                <p className="text-text-mid">Click to upload portrait</p>
              </div>
            </div>

            <button
              type="button"
              className="w-full px-6 py-3 bg-gold text-noir font-light hover:bg-gold-light transition-colors"
            >
              Save Story
            </button>
          </form>

          {/* Live Preview */}
          <div className="bg-noir-mid p-8 rounded-sm border border-noir-light">
            <div className="aspect-[3/4] bg-noir rounded-sm mb-6 flex items-center justify-center">
              <span className="text-text-dim">[ Portrait Preview ]</span>
            </div>

            <h2 className="text-3xl font-light text-creme mb-2">{story.designer_name || 'Name'}</h2>
            <p className="text-lg italic text-gold mb-6">{story.tagline}</p>

            {story.story_body && (
              <p className="text-text-light leading-relaxed mb-6">{story.story_body}</p>
            )}

            {story.quote && (
              <p className="text-lg italic text-creme border-l-2 border-gold pl-4">
                "{story.quote}"
              </p>
            )}

            {!story.story_body && !story.quote && (
              <p className="text-text-mid text-sm">Your story preview will appear here as you edit</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
