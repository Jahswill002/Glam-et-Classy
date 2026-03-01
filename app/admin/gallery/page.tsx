'use client'

export default function AdminGalleryPage() {
  return (
    <div className="min-h-screen bg-noir text-creme p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-light text-creme mb-2">Gallery</h1>
        <p className="text-text-mid mb-8">Manage your gallery images</p>

        {/* Upload Zone */}
        <div className="border-2 border-dashed border-noir-light p-12 rounded-sm text-center mb-12 hover:border-gold transition-colors cursor-pointer">
          <p className="text-text-light mb-2">Drag and drop images here</p>
          <p className="text-text-mid text-sm">or click to select files</p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="relative aspect-square bg-noir-mid rounded-sm overflow-hidden group"
            >
              <div className="w-full h-full bg-gradient-to-br from-noir-light to-noir-mid flex items-center justify-center">
                <span className="text-text-dim">[ Image {i} ]</span>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3">
                <button className="px-4 py-2 bg-gold text-noir text-sm font-light hover:bg-gold-light">
                  Set as Hero
                </button>
                <button className="px-4 py-2 bg-dust text-noir text-sm font-light hover:opacity-90">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
