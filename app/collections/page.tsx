import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'

export default function CollectionsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-noir pt-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-6xl font-light text-creme mb-4">Collections</h1>
          <p className="text-text-light mb-12">
            Explore all of our curated collections
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="aspect-[3/4] bg-noir-mid rounded-sm" />
            <div className="aspect-[3/4] bg-noir-mid rounded-sm" />
            <div className="aspect-[3/4] bg-noir-mid rounded-sm" />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
