import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'

export default function ShopPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-noir pt-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-6xl font-light text-creme mb-4">Shop</h1>
          <p className="text-text-light mb-12">
            Discover our exquisite collection of pieces
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="aspect-[3/4] bg-noir-mid rounded-sm" />
              <div className="space-y-2">
                <p className="text-creme">Product Name</p>
                <p className="text-text-mid text-sm">Fabric Detail</p>
                <p className="text-gold">₦000,000</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="aspect-[3/4] bg-noir-mid rounded-sm" />
              <div className="space-y-2">
                <p className="text-creme">Product Name</p>
                <p className="text-text-mid text-sm">Fabric Detail</p>
                <p className="text-gold">₦000,000</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="aspect-[3/4] bg-noir-mid rounded-sm" />
              <div className="space-y-2">
                <p className="text-creme">Product Name</p>
                <p className="text-text-mid text-sm">Fabric Detail</p>
                <p className="text-gold">₦000,000</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="aspect-[3/4] bg-noir-mid rounded-sm" />
              <div className="space-y-2">
                <p className="text-creme">Product Name</p>
                <p className="text-text-mid text-sm">Fabric Detail</p>
                <p className="text-gold">₦000,000</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
