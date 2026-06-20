import Link from 'next/link'

export default function CTASection() {
  return (
    <section className="relative py-20 bg-ink overflow-hidden">
      <div className="container-page text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white">
          Ready For A Stress-Free Move?
        </h2>
        <p className="mt-5 text-gray-300 max-w-2xl mx-auto">
          Get your free moving quote today and let Lemon Team Moving handle everything with care
          and professionalism.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/#contact" className="btn-primary">Get Free Quote</Link>
          <a href="tel:+10000000000" className="btn-secondary border border-white/20">Call Now</a>
        </div>
      </div>
    </section>
  )
}