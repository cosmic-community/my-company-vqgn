import Link from 'next/link'
import type { Location } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function LocationCard({ location }: { location: Location }) {
  const name = getMetafieldValue(location.metadata?.location_name) || location.title
  const description = getMetafieldValue(location.metadata?.seo_description)
  const image = location.metadata?.image

  return (
    <Link
      href={`/locations/${location.slug}`}
      className="group bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden flex flex-col hover:-translate-y-1 transition-transform duration-200"
    >
      {image && (
        <img
          src={`${image.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
          alt={name}
          width={400}
          height={200}
          className="w-full h-40 object-cover"
        />
      )}
      <div className="p-6">
        <h3 className="text-lg font-bold text-ink flex items-center gap-2">
          <span className="text-lemon-500">📍</span>
          {name}
        </h3>
        {description && <p className="mt-2 text-gray-600 text-sm line-clamp-3">{description}</p>}
        <span className="mt-4 inline-block text-sm font-semibold text-lemon-700 group-hover:text-lemon-600">
          View Details →
        </span>
      </div>
    </Link>
  )
}