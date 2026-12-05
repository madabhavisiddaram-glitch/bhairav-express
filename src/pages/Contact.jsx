import { MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import ContactForm from '../components/forms/ContactForm'
import { SITE, mapsDirectionsUrl, mapsEmbedUrl, whatsappUrl } from '../config/site'

export default function Contact() {
  const a = SITE.address
  return (
    <>
      <SEO
        path="/contact"
        title="Contact Bhairav Express | Mission Road, Bengaluru Courier & Cargo"
        description="Call, WhatsApp or visit Bhairav Express at 4, 1st Cross, Mission Road, Electronic Corner, Bengaluru 560027 for courier, parcel and cargo transportation enquiries."
      />
      <PageHero
        crumb="Contact"
        eyebrow="Contact Us"
        title="Let's talk about your shipment"
        intro="Call us, message us on WhatsApp, or send an enquiry. Our team will be happy to help."
        image="domestic"
      />

      <section className="section-y" aria-labelledby="contact-heading">
        <div className="container-x grid gap-14 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <Reveal>
            <h2 id="contact-heading" className="text-3xl font-extrabold">
              Bhairav Express
            </h2>
            <p className="mt-2 text-ink/70">Courier, cargo and logistics</p>

            <dl className="mt-10 space-y-8">
              <div className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-navy text-orange">
                  <MapPin size={22} aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-sm font-extrabold uppercase tracking-[0.16em] text-orange-700">Address</dt>
                  <dd className="mt-1.5 leading-relaxed text-ink/85">
                    {a.line1}, {a.line2},<br />
                    {a.city}, {a.state} {a.pin}, {a.country}.
                    <a href={mapsDirectionsUrl()} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center gap-1.5 text-sm font-extrabold text-navy underline-offset-4 hover:text-orange-700 hover:underline">
                      <Navigation size={15} aria-hidden="true" /> Get directions
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-navy text-orange">
                  <Phone size={22} aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-sm font-extrabold uppercase tracking-[0.16em] text-orange-700">Phone</dt>
                  <dd className="mt-1.5">
                    <a href={`tel:${SITE.phoneTel}`} className="text-xl font-extrabold text-navy hover:text-orange-700">
                      {SITE.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row lg:flex-col xl:flex-row">
              <Button href={`tel:${SITE.phoneTel}`} icon={Phone} arrow={false}>
                Call Now
              </Button>
              <Button href={whatsappUrl()} target="_blank" rel="noopener noreferrer" variant="navy" icon={MessageCircle} arrow={false}>
                WhatsApp Enquiry
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="border-t-4 border-orange bg-white p-6 shadow-lift ring-1 ring-navy/5 sm:p-10">
            <h2 className="text-2xl font-extrabold">Send us an enquiry</h2>
            <p className="mb-8 mt-2 text-ink/70">Share your shipment details and our team will respond.</p>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section aria-label="Map showing Bhairav Express location" className="bg-mist">
        <iframe
          title="Map of Bhairav Express, Mission Road, Bengaluru"
          src={mapsEmbedUrl()}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="block h-[26rem] w-full border-0 sm:h-[32rem]"
        />
      </section>
    </>
  )
}
