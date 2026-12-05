import SEO from '../components/SEO'
import Hero from '../components/home/Hero'
import Highlights from '../components/home/Highlights'
import ServicesSection from '../components/home/ServicesSection'
import AboutPreview from '../components/home/AboutPreview'
import WhyChoose from '../components/home/WhyChoose'
import Coverage from '../components/home/Coverage'
import CTASection from '../components/CTASection'

export default function Home() {
  return (
    <>
      <SEO
        path="/"
        title="Bhairav Express Bengaluru | Courier & Cargo Services, Mission Road"
        description="Bhairav Express is a courier, parcel delivery and cargo transportation service on Mission Road, Bengaluru. Careful goods handling, responsive support and domestic shipping."
      />
      <Hero />
      <Highlights />
      <ServicesSection />
      <AboutPreview />
      <WhyChoose />
      <Coverage />
      <CTASection />
    </>
  )
}
