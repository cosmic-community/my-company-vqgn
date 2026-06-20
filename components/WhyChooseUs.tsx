const reasons = [
  { icon: '⭐', title: '8+ Years Experience' },
  { icon: '🛡️', title: 'Fully Licensed & Insured' },
  { icon: '💰', title: 'Affordable Rates' },
  { icon: '✅', title: 'No Hidden Charges' },
  { icon: '👷', title: 'Trained Movers' },
  { icon: '🚚', title: 'Modern Equipment' },
  { icon: '📦', title: 'Packing Experts' },
  { icon: '😊', title: 'Excellent Customer Service' },
]

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-lemon-50">
      <div className="container-page">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-ink">
            Why Choose Lemon Team Moving
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="bg-white rounded-xl p-6 text-center border border-lemon-100 shadow-sm"
            >
              <div className="text-3xl mb-3">{reason.icon}</div>
              <p className="font-semibold text-ink text-sm">{reason.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}