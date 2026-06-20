import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-lemon-50 to-white">
      <div className="container-page py-16 md:py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block bg-lemon-200 text-lemon-700 text-xs font-semibold px-3 py-1 rounded-full mb-5">
            8+ Years of Professional Experience
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-ink leading-tight">
            Reliable Movers NYC You Can Trust
          </h1>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-xl">
            Lemon Team Moving is a trusted NYC moving company with 8+ years of experience
            providing residential, commercial, local, long-distance, packing, and specialty
            moving services throughout New York City, Westchester County, and New Rochelle.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/#contact" className="btn-primary">Get Free Quote</Link>
            <a href="tel:+10000000000" className="btn-secondary">Call Now</a>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://imgix.cosmicjs.com/d35ba000-6c8a-11f1-a7b1-a329933c1eaf-autopilot-photo-1600518464441-9154a4dea21b-1781947893239.jpeg?w=1200&h=900&fit=crop&auto=format,compress"
            alt="Professional movers carrying boxes in a modern NYC apartment"
            width={600}
            height={450}
            className="rounded-2xl shadow-card w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  )
}