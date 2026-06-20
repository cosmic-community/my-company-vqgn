const points = [
  'Licensed and insured',
  'Experienced moving crew',
  'Affordable pricing',
  'Flexible scheduling',
  'Customer-first approach',
]

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="container-page grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-ink">About Lemon Team Moving</h2>
          <p className="mt-6 text-gray-600 leading-relaxed">
            Lemon Team Moving is a professional moving company with over 8 years of experience
            serving NYC, Westchester County, and New Rochelle.
          </p>
          <p className="mt-4 text-gray-600 leading-relaxed">
            We provide reliable and affordable moving and packing solutions tailored to your
            needs. Whether you are moving locally, across the city, or long distance, our
            experienced movers ensure a smooth and stress-free moving experience.
          </p>
          <ul className="mt-6 grid sm:grid-cols-2 gap-3">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-2 text-ink font-medium">
                <span className="text-lemon-500">✓</span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-lemon-50 rounded-2xl p-8 border border-lemon-100">
          <div className="grid grid-cols-2 gap-6 text-center">
            <div>
              <p className="text-4xl font-extrabold text-lemon-600">8+</p>
              <p className="text-sm text-gray-600 mt-1">Years Experience</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-lemon-600">100%</p>
              <p className="text-sm text-gray-600 mt-1">Licensed &amp; Insured</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-lemon-600">100s</p>
              <p className="text-sm text-gray-600 mt-1">Happy Customers</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-lemon-600">3</p>
              <p className="text-sm text-gray-600 mt-1">Service Areas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}