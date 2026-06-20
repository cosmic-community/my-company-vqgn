import type { Location } from '@/types'
import LocationCard from '@/components/LocationCard'

export default function LocationsSection({ locations }: { locations: Location[] }) {
  if (!locations || locations.length === 0) {
    return null
  }

  return (
    <section id="locations" className="py-16 md:py-24">
      <div className="container-page">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-ink">Areas We Serve</h2>
          <p className="mt-4 text-gray-600">
            Professional movers across NYC, Westchester County, and New Rochelle.
          </p>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {locations.map((location) => (
            <LocationCard key={location.id} location={location} />
          ))}
        </div>
      </div>
    </section>
  )
}