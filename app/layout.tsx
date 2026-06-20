import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FloatingQuote from '@/components/FloatingQuote'
import CosmicBadge from '@/components/CosmicBadge'

export const metadata: Metadata = {
  title: 'Movers NYC You Can Trust | Lemon Team Moving',
  description:
    'Lemon Team Moving is a trusted NYC moving company with 8+ years of experience providing residential, commercial, local, long-distance, and packing services throughout New York City, Westchester County, and New Rochelle.',
  keywords: [
    'movers nyc',
    'nyc movers',
    'nyc moving company',
    'moving company nyc',
    'best moving companies nyc',
    'moving companies in westchester county',
    'moving company in new rochelle',
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🍋</text></svg>" />
        <script src="/dashboard-console-capture.js" />
              <script defer src="https://insights.cosmicinsights.dev/script.js" data-project="6a365d845b2ac5cef3df9431"></script>
      </head>
      <body className="font-sans antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingQuote />
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}