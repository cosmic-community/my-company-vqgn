import type { Metadata } from 'next'
import { getServices } from '@/lib/cosmic'
import ServiceCard from '@/components/ServiceCard'
import CTASection from '@/components/CTASection'

export const metadata: Metadata = {
  title: 'Moving Services NYC | Lemon Team Moving',
  description:
    'Professional moving and packing services in NYC including local, long-distance, residential, commercial, furniture, piano moving, and storage solutions.',
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <>
      <section className="py-16 md:py-20 bg-gradient-to-b from-lemon-50 to-white">
        <div className="container-page text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-ink">
            Professional Moving &amp; Packing Services
          </h1>
          <p className="mt-5 text-gray-600">
            Reliable movers NYC for every type of move — local, long-distance, residential,
            commercial, and specialty services.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container-page">
          {services.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No services available at this time.</p>
          )}
        </div>
      </section>

      <CTASection />
    </>
  )
}