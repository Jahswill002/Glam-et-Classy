'use client'

export default function AdminInquiriesPage() {
  return (
    <div className="min-h-screen bg-noir text-creme p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-light text-creme mb-2">Inquiries</h1>
        <p className="text-text-mid mb-8">View and manage client inquiries</p>

        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-noir-mid border border-noir-light p-6 rounded-sm">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <h3 className="text-lg font-light text-creme">Inquiry Name</h3>
                    <span className="px-3 py-1 bg-noir text-xs text-gold rounded">Unread</span>
                  </div>
                  <p className="text-sm text-text-mid">Lagos, Nigeria · 2 days ago</p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm font-light text-gold uppercase tracking-widest mb-2">
                  Bespoke Inquiry
                </p>
                <p className="text-text-light leading-relaxed">
                  This is a sample inquiry from a client. The full message appears here with all
                  the client's details and specific requests.
                </p>
              </div>

              <div className="flex gap-3 pt-4 border-t border-noir-light">
                <button className="px-4 py-2 border border-gold text-gold hover:bg-gold hover:text-noir transition-colors text-sm font-light">
                  Mark Handled
                </button>
                <button className="px-4 py-2 border border-gold text-gold hover:bg-gold hover:text-noir transition-colors text-sm font-light">
                  Reply
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
