import type { Testimonial } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const name = getMetafieldValue(testimonial.metadata?.customer_name) || testimonial.title
  const quote = getMetafieldValue(testimonial.metadata?.quote)
  const location = getMetafieldValue(testimonial.metadata?.customer_location)
  const ratingRaw = testimonial.metadata?.rating
  const rating = typeof ratingRaw === 'number' ? ratingRaw : parseInt(getMetafieldValue(ratingRaw) || '5', 10)
  const safeRating = Number.isFinite(rating) ? Math.max(0, Math.min(5, rating)) : 5

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6 flex flex-col h-full">
      <div className="flex text-lemon-400 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className={i < safeRating ? 'text-lemon-400' : 'text-gray-200'}>
            ★
          </span>
        ))}
      </div>
      {quote && <p className="text-gray-700 leading-relaxed flex-1">&ldquo;{quote}&rdquo;</p>}
      <div className="mt-5">
        <p className="font-semibold text-ink">— {name}</p>
        {location && <p className="text-sm text-gray-500">{location}</p>}
      </div>
    </div>
  )
}