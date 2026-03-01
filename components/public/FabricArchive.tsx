export default function FabricArchive() {
  const fabrics = [
    {
      name: 'Ethereal Silk Charmeuse',
      origin: 'Como, Italy',
      description: 'Liquid luxury that drapes like water, whispering stories of Italian craftsmanship.',
      color: '#c9a84c',
    },
    {
      name: 'Heavyweight Organic Linen',
      origin: 'Flanders, Belgium',
      description: 'Breathable, noble, refuses to wrinkle. For the woman who sees imperfection as character.',
      color: '#d4cfc6',
    },
    {
      name: 'Irish Linen Blend',
      origin: 'County Down, Ireland',
      description: 'A subtle dance between structure and fluidity. As strong as it is delicate.',
      color: '#c4896a',
    },
    {
      name: 'Japanese Wool Crepe',
      origin: 'Tokyo, Japan',
      description: 'Architectural elegance. Holds its shape like memory holds love.',
      color: '#7a6f62',
    },
    {
      name: 'Swiss Cotton Sateen',
      origin: 'Zurich, Switzerland',
      description: 'Crisp. Luxurious. A whisper that reads as a statement.',
      color: '#e8e0d0',
    },
    {
      name: 'Turkish Mohair Blend',
      origin: 'Ankara, Turkey',
      description: 'Luminous, warm, timeless. The fabric that remembers every touch.',
      color: '#b8952a',
    },
  ]

  return (
    <section className="bg-noir py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-light text-creme mb-4 text-center">
          The Fabric Archive
        </h2>
        <p className="text-center text-text-mid mb-16">
          Every piece tells a story woven into its fibers
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {fabrics.map((fabric, index) => (
            <div key={index} className="scroll-reveal">
              <div
                className="w-full h-24 rounded-sm mb-6"
                style={{ backgroundColor: fabric.color }}
              />
              <h3 className="text-lg font-light text-creme mb-2">{fabric.name}</h3>
              <p className="text-xs font-light text-gold mb-4 uppercase tracking-widest">
                {fabric.origin}
              </p>
              <p className="text-sm font-light text-text-light leading-relaxed">
                {fabric.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
