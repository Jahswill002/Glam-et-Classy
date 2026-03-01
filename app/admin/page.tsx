'use client'

import Link from 'next/link'

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-noir text-creme p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-light text-creme mb-2">Dashboard</h1>
            <p className="text-text-mid">Welcome back to your admin panel</p>
          </div>
          <button className="px-4 py-2 border border-gold text-gold hover:bg-gold hover:text-noir transition-colors text-sm font-light">
            Sign Out
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-noir-mid p-6 rounded-sm border border-noir-light">
            <p className="text-text-mid text-sm mb-2">Live Products</p>
            <p className="text-3xl font-light text-gold">0</p>
          </div>
          <div className="bg-noir-mid p-6 rounded-sm border border-noir-light">
            <p className="text-text-mid text-sm mb-2">Collections</p>
            <p className="text-3xl font-light text-gold">0</p>
          </div>
          <div className="bg-noir-mid p-6 rounded-sm border border-noir-light">
            <p className="text-text-mid text-sm mb-2">Unread Inquiries</p>
            <p className="text-3xl font-light text-gold">0</p>
          </div>
          <div className="bg-noir-mid p-6 rounded-sm border border-noir-light">
            <p className="text-text-mid text-sm mb-2">Subscribers</p>
            <p className="text-3xl font-light text-gold">0</p>
          </div>
        </div>

        {/* Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link
            href="/admin/collections"
            className="p-6 bg-noir-mid border border-noir-light hover:border-gold transition-colors group"
          >
            <h3 className="text-lg font-light text-creme mb-2 group-hover:text-gold transition-colors">
              Collections
            </h3>
            <p className="text-sm text-text-mid">Manage your collections</p>
          </Link>

          <Link
            href="/admin/products"
            className="p-6 bg-noir-mid border border-noir-light hover:border-gold transition-colors group"
          >
            <h3 className="text-lg font-light text-creme mb-2 group-hover:text-gold transition-colors">
              Products
            </h3>
            <p className="text-sm text-text-mid">Manage your products</p>
          </Link>

          <Link
            href="/admin/gallery"
            className="p-6 bg-noir-mid border border-noir-light hover:border-gold transition-colors group"
          >
            <h3 className="text-lg font-light text-creme mb-2 group-hover:text-gold transition-colors">
              Gallery
            </h3>
            <p className="text-sm text-text-mid">Manage gallery images</p>
          </Link>

          <Link
            href="/admin/story"
            className="p-6 bg-noir-mid border border-noir-light hover:border-gold transition-colors group"
          >
            <h3 className="text-lg font-light text-creme mb-2 group-hover:text-gold transition-colors">
              My Story
            </h3>
            <p className="text-sm text-text-mid">Edit your designer story</p>
          </Link>

          <Link
            href="/admin/inquiries"
            className="p-6 bg-noir-mid border border-noir-light hover:border-gold transition-colors group"
          >
            <h3 className="text-lg font-light text-creme mb-2 group-hover:text-gold transition-colors">
              Inquiries
            </h3>
            <p className="text-sm text-text-mid">View client inquiries</p>
          </Link>

          <Link
            href="/admin/lookbook"
            className="p-6 bg-noir-mid border border-noir-light hover:border-gold transition-colors group"
          >
            <h3 className="text-lg font-light text-creme mb-2 group-hover:text-gold transition-colors">
              Lookbook Letter
            </h3>
            <p className="text-sm text-text-mid">Manage subscribers & send emails</p>
          </Link>

          <Link
            href="/admin/settings"
            className="p-6 bg-noir-mid border border-noir-light hover:border-gold transition-colors group"
          >
            <h3 className="text-lg font-light text-creme mb-2 group-hover:text-gold transition-colors">
              Settings
            </h3>
            <p className="text-sm text-text-mid">Configure brand & site settings</p>
          </Link>
        </div>
      </div>
    </div>
  )
}
