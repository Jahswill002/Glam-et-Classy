'use client'

import { useState } from 'react'

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    brand_name: 'Glam et Classy',
    brand_tagline: 'Where Heritage Meets Haute Couture',
    address: '34 Ayodele Okeowo Street, Soluyi, Gbagada, Lagos',
    contact_email: 'hello@glametclassy.com',
    instagram_handle: '@glametclassy',
    pinterest_handle: '',
    tiktok_handle: '',
    whatsapp_number: '',
    hero_eyebrow: 'Est. Gbagada, Lagos · Worn Everywhere',
    atelier_heading: 'Begin Your Story',
    atelier_body: 'The Glam et Classy atelier is a sacred space...',
  })

  return (
    <div className="min-h-screen bg-noir text-creme p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-light text-creme mb-2">Settings</h1>
        <p className="text-text-mid mb-8">Configure brand and site settings</p>

        <form className="space-y-12">
          {/* Brand Details */}
          <section className="bg-noir-mid border border-noir-light p-8 rounded-sm">
            <h2 className="text-2xl font-light text-creme mb-6">Brand Details</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-light text-creme mb-2">Brand Name</label>
                <input
                  type="text"
                  value={settings.brand_name}
                  onChange={(e) => setSettings({ ...settings, brand_name: e.target.value })}
                  className="w-full px-4 py-3 bg-noir border border-noir-light text-creme focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="block text-sm font-light text-creme mb-2">Brand Tagline</label>
                <input
                  type="text"
                  value={settings.brand_tagline}
                  onChange={(e) => setSettings({ ...settings, brand_tagline: e.target.value })}
                  className="w-full px-4 py-3 bg-noir border border-noir-light text-creme focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="block text-sm font-light text-creme mb-2">Address</label>
                <textarea
                  value={settings.address}
                  onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 bg-noir border border-noir-light text-creme focus:outline-none focus:border-gold resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-light text-creme mb-2">Contact Email</label>
                <input
                  type="email"
                  value={settings.contact_email}
                  onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
                  className="w-full px-4 py-3 bg-noir border border-noir-light text-creme focus:outline-none focus:border-gold"
                />
              </div>
            </div>
          </section>

          {/* Social Links */}
          <section className="bg-noir-mid border border-noir-light p-8 rounded-sm">
            <h2 className="text-2xl font-light text-creme mb-6">Social Links</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-light text-creme mb-2">Instagram</label>
                <input
                  type="text"
                  value={settings.instagram_handle}
                  onChange={(e) => setSettings({ ...settings, instagram_handle: e.target.value })}
                  className="w-full px-4 py-3 bg-noir border border-noir-light text-creme focus:outline-none focus:border-gold"
                  placeholder="@username"
                />
              </div>

              <div>
                <label className="block text-sm font-light text-creme mb-2">Pinterest</label>
                <input
                  type="text"
                  value={settings.pinterest_handle}
                  onChange={(e) => setSettings({ ...settings, pinterest_handle: e.target.value })}
                  className="w-full px-4 py-3 bg-noir border border-noir-light text-creme focus:outline-none focus:border-gold"
                  placeholder="@username"
                />
              </div>

              <div>
                <label className="block text-sm font-light text-creme mb-2">TikTok</label>
                <input
                  type="text"
                  value={settings.tiktok_handle}
                  onChange={(e) => setSettings({ ...settings, tiktok_handle: e.target.value })}
                  className="w-full px-4 py-3 bg-noir border border-noir-light text-creme focus:outline-none focus:border-gold"
                  placeholder="@username"
                />
              </div>

              <div>
                <label className="block text-sm font-light text-creme mb-2">WhatsApp Business Number</label>
                <input
                  type="text"
                  value={settings.whatsapp_number}
                  onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value })}
                  className="w-full px-4 py-3 bg-noir border border-noir-light text-creme focus:outline-none focus:border-gold"
                  placeholder="+234..."
                />
              </div>
            </div>
          </section>

          {/* Save Button */}
          <button
            type="button"
            className="w-full px-6 py-3 bg-gold text-noir font-light hover:bg-gold-light transition-colors rounded-sm"
          >
            Save Settings
          </button>
        </form>
      </div>
    </div>
  )
}
