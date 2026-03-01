import Navbar from '@/components/public/Navbar'
import Hero from '@/components/public/Hero'
import CollectionCard from '@/components/public/CollectionCard'
import ProductCard from '@/components/public/ProductCard'
import WhoWearsHer from '@/components/public/WhoWearsHer'
import FabricArchive from '@/components/public/FabricArchive'
import AtelierSection from '@/components/public/AtelierSection'
import LookbookSignup from '@/components/public/LookbookSignup'
import Footer from '@/components/public/Footer'
import CustomCursor from '@/components/public/CustomCursor'

// Placeholder collections data
const FEATURED_COLLECTIONS = [
  {
    id: '1',
    name: 'Ethereal Whispers',
    season: 'Spring 2024',
    coverImageUrl: '',
  },
  {
    id: '2',
    name: 'Golden Hour',
    season: 'Summer 2024',
    coverImageUrl: '',
  },
  {
    id: '3',
    name: 'Midnight Dreams',
    season: 'Fall 2024',
    coverImageUrl: '',
  },
  {
    id: '4',
    name: 'Velvet Treasures',
    season: 'Winter 2024',
    coverImageUrl: '',
  },
]

// Placeholder products data
const FEATURED_PRODUCTS = [
  {
    id: '1',
    name: 'Aria Evening Gown',
    fabricDetail: 'Italian Silk Charmeuse',
    price: '₦850,000',
    images: [],
    collectionName: 'Ethereal Whispers',
  },
  {
    id: '2',
    name: 'Empress Maxi Dress',
    fabricDetail: 'Egyptian Cotton Sateen',
    price: '₦720,000',
    images: [],
    collectionName: 'Golden Hour',
  },
  {
    id: '3',
    name: 'Onyx Jacket',
    fabricDetail: 'Japanese Wool Blend',
    price: 'Upon Request',
    images: [],
    collectionName: 'Midnight Dreams',
  },
  {
    id: '4',
    name: 'Opulent Wrap Dress',
    fabricDetail: 'Silk Blend',
    price: '₦580,000',
    images: [],
    collectionName: 'Velvet Treasures',
  },
]

// Brand statement section
function BrandStatement() {
  return (
    <section className="bg-creme py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="flex-1 h-px bg-gold" />
          <span className="text-xs font-light text-text-mid uppercase tracking-widest">
            Our Philosophy
          </span>
          <div className="flex-1 h-px bg-gold" />
        </div>

        <h2 className="text-4xl md:text-5xl font-light text-noir mb-8 leading-relaxed">
          <em>"Luxury has always had an address. Now it has an African one."</em>
        </h2>

        <div className="flex items-center justify-center gap-4">
          <div className="flex-1 h-px bg-gold" />
        </div>

        <p className="text-sm font-light text-text-mid mt-8 uppercase tracking-widest">
          Designed for the woman who arrived.
        </p>
      </div>
    </section>
  )
}

// Collections preview section
function CollectionsPreview() {
  return (
    <section className="bg-noir py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-light text-creme mb-16 text-center">
          Collections
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6 auto-rows-max">
          {/* Large card spanning 2x2 */}
          <div className="md:col-span-1 lg:col-span-2 lg:row-span-2">
            <CollectionCard
              id={FEATURED_COLLECTIONS[0].id}
              name={FEATURED_COLLECTIONS[0].name}
              season={FEATURED_COLLECTIONS[0].season}
              coverImageUrl={FEATURED_COLLECTIONS[0].coverImageUrl}
              isLarge
            />
          </div>

          {/* Four smaller cards */}
          <CollectionCard
            id={FEATURED_COLLECTIONS[1].id}
            name={FEATURED_COLLECTIONS[1].name}
            season={FEATURED_COLLECTIONS[1].season}
            coverImageUrl={FEATURED_COLLECTIONS[1].coverImageUrl}
          />
          <CollectionCard
            id={FEATURED_COLLECTIONS[2].id}
            name={FEATURED_COLLECTIONS[2].name}
            season={FEATURED_COLLECTIONS[2].season}
            coverImageUrl={FEATURED_COLLECTIONS[2].coverImageUrl}
          />
          <CollectionCard
            id={FEATURED_COLLECTIONS[3].id}
            name={FEATURED_COLLECTIONS[3].name}
            season={FEATURED_COLLECTIONS[3].season}
            coverImageUrl={FEATURED_COLLECTIONS[3].coverImageUrl}
          />
        </div>
      </div>
    </section>
  )
}

// Shop preview section
function ShopPreview() {
  return (
    <section className="bg-creme-mid py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-light text-noir mb-4 text-center">
          Featured Pieces
        </h2>
        <p className="text-center text-text-mid mb-16">
          Handcrafted for those who understand true elegance
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURED_PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              fabricDetail={product.fabricDetail}
              price={product.price}
              images={product.images}
              collectionName={product.collectionName}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        {/* Hero */}
        <Hero />

        {/* Brand Statement */}
        <BrandStatement />

        {/* Collections Preview */}
        <CollectionsPreview />

        {/* Shop Preview */}
        <ShopPreview />

        {/* Who Wears Her */}
        <WhoWearsHer />

        {/* Fabric Archive */}
        <FabricArchive />

        {/* Atelier CTA */}
        <AtelierSection />

        {/* Lookbook Signup */}
        <LookbookSignup />
      </main>
      <Footer />
    </>
  )
}
