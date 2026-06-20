import { getServices, getLocations, getTestimonials } from '@/lib/cosmic'
import Hero from '@/components/Hero'
import Credibility from '@/components/Credibility'
import About from '@/components/About'
import ServicesSection from '@/components/ServicesSection'
import LocationsSection from '@/components/LocationsSection'
import WhyChooseUs from '@/components/WhyChooseUs'
import TestimonialsSection from '@/components/TestimonialsSection'
import FAQ from '@/components/FAQ'
import CTASection from '@/components/CTASection'

export default async function HomePage() {
  const [services, locations, testimonials] = await Promise.all([
    getServices(),
    getLocations(),
    getTestimonials(),
  ])

  return (
    <>
      <Hero />
      <Credibility />
      <About />
      <ServicesSection services={services} />
      <LocationsSection locations={locations} />
      <WhyChooseUs />
      <TestimonialsSection testimonials={testimonials} />
      <FAQ />
      <CTASection />
    </>
  )
}