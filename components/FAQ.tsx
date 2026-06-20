'use client'

import { useState } from 'react'

const faqs = [
  {
    q: 'How much do movers cost in NYC?',
    a: 'Moving costs in NYC vary based on the size of your move, distance, and services required. Lemon Team Moving offers transparent, affordable pricing with no hidden charges. Contact us for a free, no-obligation quote.',
  },
  {
    q: 'Why choose Lemon Team Moving?',
    a: 'With over 8 years of experience, fully licensed and insured movers, affordable rates, and a customer-first approach, Lemon Team Moving is one of the best moving companies in NYC.',
  },
  {
    q: 'Are you licensed and insured?',
    a: 'Yes. Lemon Team Moving is fully licensed and insured to protect your belongings throughout the entire moving process.',
  },
  {
    q: 'Do you offer packing services?',
    a: 'Absolutely. We provide professional packing and unpacking assistance using quality materials to keep your items safe.',
  },
  {
    q: 'Do you provide long distance moving?',
    a: 'Yes, we offer safe and reliable long-distance and interstate moving services from New York City.',
  },
  {
    q: 'Do you serve Westchester County?',
    a: 'Yes, we proudly serve Westchester County in addition to all of NYC and New Rochelle.',
  },
  {
    q: 'Do you provide moving services in New Rochelle?',
    a: 'Yes, Lemon Team Moving offers professional moving services in New Rochelle and the surrounding areas.',
  },
  {
    q: 'How do I get a free moving quote?',
    a: 'Simply click any "Get Free Quote" button on this page or call us directly. We will provide a fast, transparent estimate for your move.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <section id="faqs" className="py-16 md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container-page max-w-3xl">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-ink">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="mt-10 space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left font-semibold text-ink hover:bg-gray-50"
              >
                {faq.q}
                <span className="text-lemon-500 text-xl shrink-0">{open === i ? '−' : '+'}</span>
              </button>
              {open === i && <p className="px-5 pb-5 text-gray-600 leading-relaxed">{faq.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}