'use client'

export default function AdminProductsPage() {
  return (
    <div className="min-h-screen bg-noir text-creme p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-light text-creme mb-2">Products</h1>
        <p className="text-text-mid mb-8">Manage your product catalog</p>

        <div className="flex gap-4 mb-8">
          <button className="px-6 py-3 bg-gold text-noir font-light hover:bg-gold-light transition-colors">
            + New Product
          </button>

          <select className="px-4 py-2 bg-noir-mid border border-noir-light text-creme focus:outline-none focus:border-gold" aria-label="Filter by collection">
            <option>All Collections</option>
            <option>Collection 1</option>
            <option>Collection 2</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-noir-light">
                <th className="text-left px-4 py-3 font-light text-text-mid">Image</th>
                <th className="text-left px-4 py-3 font-light text-text-mid">Name</th>
                <th className="text-left px-4 py-3 font-light text-text-mid">Collection</th>
                <th className="text-left px-4 py-3 font-light text-text-mid">Price</th>
                <th className="text-left px-4 py-3 font-light text-text-mid">Status</th>
                <th className="text-left px-4 py-3 font-light text-text-mid">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3].map((i) => (
                <tr key={i} className="border-b border-noir-light hover:bg-noir-light transition-colors">
                  <td className="px-4 py-4">
                    <div className="w-12 h-16 bg-noir-mid rounded-sm" />
                  </td>
                  <td className="px-4 py-4">Product {i}</td>
                  <td className="px-4 py-4 text-text-mid">Collection Name</td>
                  <td className="px-4 py-4">₦850,000</td>
                  <td className="px-4 py-4">
                    <span className="px-2 py-1 bg-noir-light text-xs text-gold rounded">Live</span>
                  </td>
                  <td className="px-4 py-4 text-sm space-x-2">
                    <button className="text-gold hover:text-gold-light">Edit</button>
                    <button className="text-dust hover:text-dust">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
