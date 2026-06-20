// app/locations/[slug]/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getLocation, getMetafieldValue } from '@/lib/cosmic'
import CTASection from '@/components/CTASection'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const location = await getLocation(slug)
  if (!location) return { title: 'Location Not Found' }
  const name = getMetafieldValue(location.metadata?.location_name) || location.title
  const description = getMetafieldValue(location.metadata?.seo_description)
  return {
    title: `${name} | Lemon Team Moving`,
    description: description || `Professional moving services in ${name} by Lemon Team Moving.`,
  }
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const location = await getLocation(slug)

  if (!location) {
    notFound()
  }

  const name = getMetafieldValue(location.metadata?.location_name) || location.title
  const description = getMetafieldValue(location.metadata?.seo_description)
  const image = location.metadata?.image

  return (
    <>
      <section className="py-12 md:py-16 bg-gradient-to-b from-lemon-50 to-white">
        <div className="container-page max-w-4xl mx-auto">
          <Link href="/locations" className="text-sm font-semibold text-lemon-700 hover:text-lemon-600">
            ← Back to Locations
          </Link>
          <h1 className="mt-6 text-3xl md:text-4xl font-extrabold text-ink flex items-center gap-2">
            <span className="text-lemon-500">📍</span>
            {name}
          </h1>
        </div>
      </section>

      <section className="py-12">
        <div className="container-page max-w-4xl mx-auto">
          {image && (
            <img
              src={`${image.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
              alt={name}
              width={800}
              height={400}
              className="w-full h-auto rounded-2xl shadow-card mb-8 object-cover"
            />
          )}
          {description && <p className="text-lg text-gray-700 leading-relaxed">{description}</p>}
          <div className="mt-10">
            <Link href="/#contact" className="btn-primary">Get Free Quote</Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}