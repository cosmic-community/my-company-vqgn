const badges = [
  '8+ Years Experience',
  'Licensed & Insured',
  'Trained Moving Professionals',
  'Transparent Pricing',
  'Hundreds of Happy Customers',
  'Safe Packing & Transportation',
]

export default function Credibility() {
  return (
    <section className="bg-ink py-8">
      <div className="container-page grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {badges.map((badge) => (
          <div key={badge} className="flex items-center gap-2 text-sm text-white">
            <span className="text-lemon-400 font-bold">✓</span>
            <span className="font-medium">{badge}</span>
          </div>
        ))}
      </div>
    </section>
  )
}