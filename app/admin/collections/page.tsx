'use client'

export default function AdminCollectionsPage() {
  return (
    <div className="min-h-screen bg-noir text-creme p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-light text-creme mb-2">Collections</h1>
        <p className="text-text-mid mb-8">Manage your collections</p>

        <button className="px-6 py-3 bg-gold text-noir font-light mb-8 hover:bg-gold-light transition-colors">
          + New Collection
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-noir-mid border border-noir-light p-6 rounded-sm hover:border-gold transition-colors"
            >
              <div className="aspect-[4/3] bg-noir rounded-sm mb-4 flex items-center justify-center">
                <span className="text-text-dim text-sm">[ Collection Image ]</span>
              </div>
              <h3 className="text-lg font-light text-creme mb-2">Collection Name</h3>
              <p className="text-sm text-text-mid mb-4">Spring 2024</p>
              <div className="flex gap-2">
                <button className="flex-1 px-4 py-2 border border-gold text-gold hover:bg-gold hover:text-noir transition-colors text-sm font-light">
                  Edit
                </button>
                <button className="flex-1 px-4 py-2 border border-dust text-dust hover:bg-dust hover:text-noir transition-colors text-sm font-light">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
