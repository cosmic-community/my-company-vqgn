// app/services/[slug]/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getService, getMetafieldValue } from '@/lib/cosmic'
import CTASection from '@/components/CTASection'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = await getService(slug)
  if (!service) return { title: 'Service Not Found' }
  const name = getMetafieldValue(service.metadata?.service_name) || service.title
  const description = getMetafieldValue(service.metadata?.short_description)
  return {
    title: `${name} | Lemon Team Moving`,
    description: description || `${name} services by Lemon Team Moving in NYC.`,
  }
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = await getService(slug)

  if (!service) {
    notFound()
  }

  const name = getMetafieldValue(service.metadata?.service_name) || service.title
  const icon = getMetafieldValue(service.metadata?.icon) || '📦'
  const description = getMetafieldValue(service.metadata?.short_description)
  const content = getMetafieldValue(service.metadata?.content)
  const image = service.metadata?.featured_image

  return (
    <>
      <section className="py-12 md:py-16 bg-gradient-to-b from-lemon-50 to-white">
        <div className="container-page max-w-4xl mx-auto">
          <Link href="/services" className="text-sm font-semibold text-lemon-700 hover:text-lemon-600">
            ← Back to Services
          </Link>
          <div className="mt-6 flex items-center gap-3">
            <span className="text-4xl">{icon}</span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-ink">{name}</h1>
          </div>
          {description && <p className="mt-4 text-lg text-gray-600">{description}</p>}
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
          {content ? (
            <div
              className="prose max-w-none text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          ) : (
            <p className="text-gray-600">
              Contact Lemon Team Moving for more information about our {name.toLowerCase()} services.
            </p>
          )}
          <div className="mt-10">
            <Link href="/#contact" className="btn-primary">Get Free Quote</Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}