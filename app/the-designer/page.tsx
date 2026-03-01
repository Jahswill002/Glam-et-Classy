import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'

export default function DesignerPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-noir pt-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl font-light text-creme mb-12 text-center">The Designer</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            {/* Portrait */}
            <div className="aspect-[3/4] bg-noir-mid rounded-sm flex items-center justify-center">
              <span className="text-text-dim">[ Designer Portrait ]</span>
            </div>

            {/* Story */}
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-light text-gold mb-2 italic">Her story lives here.</h2>
                <p className="text-text-mid text-sm">
                  The designer's portrait and story are coming soon. Check back for updates.
                </p>
              </div>

              <div className="space-y-4 text-text-light font-light leading-relaxed">
                <p>
                  Connect with Glam et Classy to learn more about the vision, values, and
                  creative journey behind every piece.
                </p>
              </div>

              <div className="pt-6 border-t border-noir-light">
                <p className="text-xs font-light text-text-mid uppercase tracking-widest mb-2">
                  Contact
                </p>
                <a href="https://www.instagram.com/glametclassy/" className="text-gold hover:text-gold-light transition-colors">
                  @glametclassy on Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
