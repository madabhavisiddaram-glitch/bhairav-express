import { Eye, Handshake, MessageCircle, PackageCheck, Target, Truck } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import Photo from '../components/Photo'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import Button from '../components/Button'

const PILLARS = [
  { icon: Handshake, title: 'Customer-focused', text: 'We listen first, so your shipment is handled the way you need it to be.' },
  { icon: PackageCheck, title: 'Careful handling', text: 'Every parcel and consignment is treated with care from start to finish.' },
  { icon: MessageCircle, title: 'Clear communication', text: 'Regular updates and a team that is easy to reach by phone or WhatsApp.' },
  { icon: Truck, title: 'Reliable transportation', text: 'Dependable movement of parcels and cargo, planned around your requirements.' },
]

export default function About() {
  return (
    <>
      <SEO
        path="/about"
        title="About Bhairav Express | Courier & Cargo Service in Bengaluru"
        description="Learn about Bhairav Express, a customer-focused courier and cargo transportation service on Mission Road, Bengaluru, committed to careful handling and reliable communication."
      />
      <PageHero
        crumb="About Us"
        eyebrow="About Bhairav Express"
        title="Reliable Logistics. Stronger Connections."
        intro="A Bengaluru courier and cargo service built around careful handling, responsive communication and dependable transportation."
        image="transport"
      />

      <section className="section-y" aria-labelledby="who-heading">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="eyebrow">Who We Are</p>
            <h2 id="who-heading" className="h-section mt-4">
              A courier and cargo partner on Mission Road
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/80">
              <p>
                Bhairav Express is a courier, cargo and logistics service provider based on Mission Road in Bengaluru. We help individuals and businesses move parcels and goods, from everyday packages to larger cargo consignments.
              </p>
              <p>
                Our approach is simple: understand what you are sending, handle it with care, keep you informed, and move it reliably. Customers consistently mention our friendly, professional support and the regular communication they receive on their shipments.
              </p>
              <p>
                We offer domestic courier services, cargo transportation, parcel delivery, intercity logistics, business shipping support and Kerala cargo services.
              </p>
            </div>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button to="/services" variant="navy">
                Explore Our Services
              </Button>
              <Button to="/contact" variant="outlineNavy">
                Talk to Our Team
              </Button>
            </div>
          </Reveal>
          <div className="relative mx-auto w-full max-w-xl lg:mx-0">
            <span className="absolute -bottom-5 -right-5 h-44 w-44 bg-orange" aria-hidden="true" />
            <Photo name="about" aspect="aspect-[4/3]" sizes="(min-width:1024px) 45vw, 100vw" className="relative shadow-lift" />
          </div>
        </div>
      </section>

      <section className="section-y bg-mist" aria-labelledby="approach-heading">
        <div className="container-x">
          <SectionHeading id="approach-heading" eyebrow="Our Approach" title="What guides every shipment" />
          <div className="mt-14 grid gap-px border border-navy/10 bg-navy/10 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.07} className="bg-white p-8">
                <span className="text-5xl font-extrabold text-navy/10">{String(i + 1).padStart(2, '0')}</span>
                <Icon size={28} className="mt-4 text-orange-700" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-extrabold">{title}</h3>
                <p className="mt-3 leading-relaxed text-ink/75">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Mission and vision" className="grid lg:grid-cols-2">
        <Reveal className="bg-navy px-6 py-16 text-white sm:px-12 lg:px-20 lg:py-24">
          <Target size={36} className="text-orange" aria-hidden="true" />
          <h2 className="mt-6 text-3xl font-extrabold !text-white">Our Mission</h2>
          <p className="mt-5 max-w-lg text-xl leading-relaxed text-white/85">
            To provide dependable courier and transportation services with a focus on customer satisfaction, careful handling and efficient service.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="bg-orange px-6 py-16 text-navy sm:px-12 lg:px-20 lg:py-24">
          <Eye size={36} aria-hidden="true" />
          <h2 className="mt-6 text-3xl font-extrabold">Our Vision</h2>
          <p className="mt-5 max-w-lg text-xl font-semibold leading-relaxed">
            To build lasting customer relationships through trustworthy logistics and seamless transportation experiences.
          </p>
        </Reveal>
      </section>

      <CTASection title="Let's Talk About Your Shipment" text="Tell us what you need to send and our team will be glad to help." />
    </>
  )
}
