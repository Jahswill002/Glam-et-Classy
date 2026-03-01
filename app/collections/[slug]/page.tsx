import { notFound } from 'next/navigation'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'
import ProductCard from '@/components/public/ProductCard'

// Placeholder collection details page
export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-noir pt-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Collection Hero */}
          <div className="mb-16">
            <div className="aspect-[16/9] bg-noir-mid rounded-sm mb-8 flex items-center justify-center">
              <span className="text-text-dim">[ Collection Header Image ]</span>
            </div>

            <div className="max-w-2xl">
              <h1 className="text-6xl font-light text-creme mb-4">Collection Name</h1>
              <p className="text-xs font-light text-gold mb-4 uppercase tracking-widest">
                Season Label
              </p>
              <p className="text-text-light leading-relaxed">
                The collection story and details will appear here once connected to the
                database.
              </p>
            </div>
          </div>

          {/* Products Grid */}
          <div className="mb-16">
            <h2 className="text-3xl font-light text-creme mb-8">Pieces in This Collection</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="space-y-4">
                  <div className="aspect-[3/4] bg-noir-mid rounded-sm flex items-center justify-center">
                    <span className="text-text-dim text-sm">[ Product {i} ]</span>
                  </div>
                  <div className="space-y-2">
                    <p className="text-creme">Product Name</p>
                    <p className="text-text-mid text-sm">Fabric Detail</p>
                    <p className="text-gold">₦000,000</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
