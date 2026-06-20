import type { Metadata } from 'next'
import { getLocations } from '@/lib/cosmic'
import LocationCard from '@/components/LocationCard'
import CTASection from '@/components/CTASection'

export const metadata: Metadata = {
  title: 'Areas We Serve | Movers NYC, Westchester & New Rochelle',
  description:
    'Lemon Team Moving serves NYC, Manhattan, Brooklyn, Queens, Bronx, Staten Island, Westchester County, and New Rochelle with professional moving services.',
}

export default async function LocationsPage() {
  const locations = await getLocations()

  return (
    <>
      <section className="py-16 md:py-20 bg-gradient-to-b from-lemon-50 to-white">
        <div className="container-page text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-ink">Areas We Serve</h1>
          <p className="mt-5 text-gray-600">
            Trusted movers across New York City, Westchester County, and New Rochelle.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container-page">
          {locations.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {locations.map((location) => (
                <LocationCard key={location.id} location={location} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No locations available at this time.</p>
          )}
        </div>
      </section>

      <CTASection />
    </>
  )
}