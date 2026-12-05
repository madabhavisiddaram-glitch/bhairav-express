import { useSearchParams } from 'react-router-dom'
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import QuoteForm from '../components/forms/QuoteForm'
import { SERVICES } from '../config/services'
import { SITE, whatsappUrl } from '../config/site'

export default function Quote() {
  const [params] = useSearchParams()
  const service = SERVICES.find((s) => s.slug === params.get('service'))

  return (
    <>
      <SEO
        path="/quote"
        title="Get a Quote | Courier & Cargo Enquiry – Bhairav Express Bengaluru"
        description="Request a courier, parcel or cargo transportation quote from Bhairav Express, Mission Road, Bengaluru. Share your pickup and destination cities and shipment details."
      />
      <PageHero
        crumb="Get a Quote"
        eyebrow="Quotation Enquiry"
        title="Tell us about your shipment"
        intro="Share a few details and our team will review your requirement and get back to you with the next steps."
        image="parcel"
      />

      <section className="section-y" aria-labelledby="quote-heading">
        <div className="container-x grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <Reveal className="border-t-4 border-orange bg-white p-6 shadow-lift ring-1 ring-navy/5 sm:p-10">
            <h2 id="quote-heading" className="text-2xl font-extrabold">
              Quotation enquiry
            </h2>
            {service && (
              <p className="mt-2 text-sm font-bold text-orange-700">Regarding: {service.title}</p>
            )}
            <p className="mb-8 mt-2 text-ink/70">This is an enquiry, not a booking. Pricing is confirmed by our team.</p>
            <QuoteForm key={service?.slug ?? 'none'} shipmentType={service?.shipmentType ?? ''} />
          </Reveal>

          <Reveal delay={0.1} className="space-y-8 self-start">
            <div className="bg-navy p-8 text-white">
              <h2 className="text-xl font-extrabold !text-white">Prefer to talk?</h2>
              <p className="mt-3 leading-relaxed text-white/75">Speak to our team directly about your shipment.</p>
              <div className="mt-6 grid gap-3">
                <Button href={`tel:${SITE.phoneTel}`} icon={Phone} arrow={false}>
                  {SITE.phoneDisplay}
                </Button>
                <Button href={whatsappUrl('Hello Bhairav Express, I would like a quote for a shipment.')} target="_blank" rel="noopener noreferrer" variant="outline" icon={MessageCircle} arrow={false}>
                  WhatsApp Us
                </Button>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-extrabold">Helpful details to include</h2>
              <ul className="mt-4 space-y-3">
                {[
                  'Pickup and destination cities',
                  'What you are sending and its approximate weight',
                  'Package size, and whether anything is fragile',
                  'Any special handling or timing requirements',
                ].map((t) => (
                  <li key={t} className="flex gap-3 text-ink/80">
                    <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-orange-700" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
