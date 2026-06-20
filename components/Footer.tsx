import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="contact" className="bg-ink text-gray-300 mt-20">
      <div className="container-page py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 font-extrabold text-xl text-white mb-4">
            <span className="text-2xl">🍋</span>
            <span>Lemon Team Moving</span>
          </div>
          <p className="text-sm leading-relaxed max-w-md">
            A trusted NYC moving company with 8+ years of experience providing reliable
            residential, commercial, local, and long-distance moving services across New York
            City, Westchester County, and New Rochelle.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/services" className="hover:text-lemon-300">Services</Link></li>
            <li><Link href="/locations" className="hover:text-lemon-300">Locations</Link></li>
            <li><Link href="/testimonials" className="hover:text-lemon-300">Testimonials</Link></li>
            <li><Link href="/case-studies" className="hover:text-lemon-300">Case Studies</Link></li>
            <li><Link href="/team" className="hover:text-lemon-300">Our Team</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Get In Touch</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="tel:+10000000000" className="hover:text-lemon-300">Call Now</a>
            </li>
            <li>Serving NYC, Westchester &amp; New Rochelle</li>
            <li>Licensed &amp; Insured</li>
          </ul>
          <Link href="/#contact" className="btn-primary text-sm mt-5">
            Get Free Quote
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page py-5 text-xs text-gray-400 flex flex-col sm:flex-row justify-between gap-2">
          <p>© {year} Lemon Team Moving. All rights reserved.</p>
          <p>Movers NYC • Westchester County • New Rochelle</p>
        </div>
      </div>
    </footer>
  )
}