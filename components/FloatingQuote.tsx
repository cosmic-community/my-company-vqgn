import Link from 'next/link'

export default function FloatingQuote() {
  return (
    <Link
      href="/#contact"
      className="fixed bottom-5 left-5 z-40 btn-primary shadow-lg text-sm sm:text-base"
      aria-label="Get a free moving quote"
    >
      💬 Get Free Quote
    </Link>
  )
}