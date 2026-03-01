import Link from 'next/link'

export default function AtelierSection() {
  return (
    <section className="bg-noir-mid py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-5xl md:text-6xl font-light text-creme mb-6">Begin Your Story</h2>
        <p className="text-lg font-light text-text-light mb-8 leading-relaxed">
          The Glam et Classy atelier is a sacred space where your vision becomes reality. Whether
          you seek a bespoke creation or a consultation on the perfect piece, we invite you to
          begin your story with us.
        </p>
        <Link
          href="/atelier"
          className="inline-block px-8 py-3 border border-gold text-gold hover:bg-gold hover:text-noir transition-all duration-300 font-light tracking-widest text-sm"
        >
          ENTER THE ATELIER
        </Link>
      </div>
    </section>
  )
}
