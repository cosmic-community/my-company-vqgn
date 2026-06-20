import Link from 'next/link'
import type { Service } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ServiceCard({ service }: { service: Service }) {
  const name = getMetafieldValue(service.metadata?.service_name) || service.title
  const icon = getMetafieldValue(service.metadata?.icon) || '📦'
  const description = getMetafieldValue(service.metadata?.short_description)
  const image = service.metadata?.featured_image

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden flex flex-col hover:-translate-y-1 transition-transform duration-200">
      {image && (
        <img
          src={`${image.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
          alt={name}
          width={400}
          height={200}
          className="w-full h-44 object-cover"
        />
      )}
      <div className="p-6 flex flex-col flex-1">
        <div className="text-3xl mb-3">{icon}</div>
        <h3 className="text-xl font-bold text-ink">{name}</h3>
        {description && <p className="mt-2 text-gray-600 text-sm flex-1">{description}</p>}
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href={`/services/${service.slug}`} className="text-sm font-semibold text-lemon-700 hover:text-lemon-600">
            Learn More →
          </Link>
          <Link href="/#contact" className="text-sm font-semibold text-ink hover:text-lemon-600">
            Get Free Quote
          </Link>
        </div>
      </div>
    </div>
  )
}