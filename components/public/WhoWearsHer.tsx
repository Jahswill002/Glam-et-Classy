export default function WhoWearsHer() {
  const testimonials = [
    {
      location: 'Lagos, Nigeria',
      quote: 'She understands that luxury is not just about what you wear, it\'s about how you feel.',
    },
    {
      location: 'Accra, Ghana',
      quote: 'Every piece carries the weight of history and the hope of a continent.',
    },
    {
      location: 'Johannesburg, South Africa',
      quote: 'Glam et Classy isn\'t a brand, it\'s a conversation between past and future.',
    },
  ]

  return (
    <section className="bg-noir-mid py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-light text-creme mb-4 text-center">
          Who Wears Her
        </h2>
        <p className="text-center text-text-mid mb-16">
          Stories from the women who live in Glam et Classy
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((item, index) => (
            <div key={index} className="scroll-reveal">
              <div className="relative aspect-[3/4] bg-noir rounded-sm mb-6 flex items-center justify-center">
                <span className="text-text-dim text-sm">[ Client Photo ]</span>
              </div>
              <p className="text-xs font-light text-gold mb-4 uppercase tracking-widest">
                {item.location}
              </p>
              <p className="text-lg font-light text-creme italic leading-relaxed">
                "{item.quote}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
