import type { Service } from '@/types'
import ServiceCard from '@/components/ServiceCard'

export default function ServicesSection({ services }: { services: Service[] }) {
  if (!services || services.length === 0) {
    return null
  }

  return (
    <section id="services" className="py-16 md:py-24 bg-gray-50">
      <div className="container-page">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-ink">
            Professional Moving &amp; Packing Services
          </h2>
          <p className="mt-4 text-gray-600">
            From local apartment moves to long-distance relocations, our trained movers handle
            every job with care.
          </p>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}