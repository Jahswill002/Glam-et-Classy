import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-noir-mid text-text-light py-16 border-t border-noir-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-xl mb-4 text-creme">Glam et Classy</h3>
            <p className="text-sm text-text-mid italic">
              Where Heritage Meets Haute Couture
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-light text-sm uppercase tracking-widest mb-4 text-creme">
              Explore
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/collections" className="text-sm hover:text-gold transition-colors">
                  Collections
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-sm hover:text-gold transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/the-designer" className="text-sm hover:text-gold transition-colors">
                  The Designer
                </Link>
              </li>
            </ul>
          </div>

          {/* The House */}
          <div>
            <h4 className="font-light text-sm uppercase tracking-widest mb-4 text-creme">
              The House
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/atelier" className="text-sm hover:text-gold transition-colors">
                  Atelier
                </Link>
              </li>
              <li>
                <a href="#lookbook" className="text-sm hover:text-gold transition-colors">
                  Lookbook Letter
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-light text-sm uppercase tracking-widest mb-4 text-creme">
              Contact
            </h4>
            <p className="text-sm mb-2">34 Ayodele Okeowo Street</p>
            <p className="text-sm mb-4">Soluyi, Gbagada, Lagos</p>
            <a
              href="https://www.instagram.com/glametclassy/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gold hover:text-gold-light transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="border-t border-noir-light pt-8">
          <p className="text-xs text-text-mid text-center">
            © {new Date().getFullYear()} Glam et Classy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
