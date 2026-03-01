import { notFound } from 'next/navigation'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'
import Link from 'next/link'

// Placeholder product details page
export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-noir pt-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            {/* Images */}
            <div>
              <div className="aspect-[3/4] bg-noir-mid rounded-sm mb-4 flex items-center justify-center">
                <span className="text-text-dim">[ Product Image Gallery ]</span>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="aspect-square bg-noir-mid rounded-sm flex items-center justify-center"
                  >
                    <span className="text-text-dim text-xs">[ Img {i} ]</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Details */}
            <div className="space-y-6">
              <div>
                <p className="text-xs font-light text-gold mb-2 uppercase tracking-widest">
                  Featured Collection
                </p>
                <h1 className="text-5xl font-light text-creme mb-2">Product Name</h1>
                <p className="text-lg font-light text-gold">₦850,000</p>
              </div>

              <div className="border-t border-noir-light pt-6">
                <h3 className="text-sm font-light text-creme mb-2 uppercase tracking-widest">
                  Fabric Details
                </h3>
                <p className="text-text-light">Italian Silk Charmeuse</p>
              </div>

              <div className="border-t border-noir-light pt-6">
                <h3 className="text-sm font-light text-creme mb-2 uppercase tracking-widest">
                  About This Piece
                </h3>
                <p className="text-text-light leading-relaxed">
                  A description of the product will appear here once data is connected to the
                  database.
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-noir-light">
                <Link
                  href="/atelier"
                  className="block text-center px-8 py-3 border border-gold text-gold hover:bg-gold hover:text-noir transition-all duration-300 font-light tracking-widest text-sm"
                >
                  INQUIRE ABOUT THIS PIECE
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
