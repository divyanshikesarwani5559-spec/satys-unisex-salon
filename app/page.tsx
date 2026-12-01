import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Services } from '@/components/services'
import { Amenities } from '@/components/amenities'
import { Gallery } from '@/components/gallery'
import { Testimonials } from '@/components/testimonials'
import { About } from '@/components/about'
import { Booking } from '@/components/booking'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <Amenities />
        <Gallery />
        <Testimonials />
        <About />
        <Booking />
      </main>
      <SiteFooter />
    </>
  )
}
