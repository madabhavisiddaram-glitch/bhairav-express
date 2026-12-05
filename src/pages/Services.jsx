import { Check, Info, Phone } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import Photo from '../components/Photo'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import CTASection from '../components/CTASection'
import { SERVICES } from '../config/services'
import { SITE } from '../config/site'

function ServiceDetail({ service, index }) {
  const Icon = service.icon
  const flip = index % 2 === 1
  return (
    <section
      id={service.slug}
      aria-labelledby={`${service.slug}-title`}
      className={`py-16 sm:py-20 ${flip ? 'bg-mist' : 'bg-white'}`}
    >
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className={flip ? 'lg:order-2' : ''}>
          <div className="relative">
            <span className={`absolute -bottom-4 ${flip ? '-right-4' : '-left-4'} h-32 w-32 bg-orange`} aria-hidden="true" />
            <Photo name={service.image} aspect="aspect-[4/3]" sizes="(min-width:1024px) 45vw, 100vw" className="relative shadow-lift" />
          </div>
        </div>

        <Reveal className={flip ? 'lg:order-1' : ''}>
          <div className="flex items-center gap-4">
            <span className="text-5xl font-extrabold leading-none text-navy/15">{String(index + 1).padStart(2, '0')}</span>
            <span className="flex h-11 w-11 items-center justify-center bg-navy text-orange">
              <Icon size={22} aria-hidden="true" />
            </span>
          </div>
          <h2 id={`${service.slug}-title`} className="mt-5 text-3xl font-extrabold sm:text-4xl">
            {service.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/80">{service.description}</p>

          <h3 className="mt-8 text-sm font-extrabold uppercase tracking-[0.18em] text-orange-700">Benefits</h3>
          <ul className="mt-4 space-y-3">
            {service.benefits.map((b) => (
              <li key={b} className="flex gap-3">
                <Check size={20} className="mt-0.5 shrink-0 text-orange-700" aria-hidden="true" />
                <span className="text-ink/85">{b}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-8 text-sm font-extrabold uppercase tracking-[0.18em] text-orange-700">Suitable shipments</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {service.examples.map((e) => (
              <li key={e} className="border border-navy/20 bg-white px-3.5 py-2 text-sm font-bold text-navy">
                {e}
              </li>
            ))}
          </ul>

          {service.note && (
            <p className="mt-6 flex gap-2 border-l-4 border-orange bg-orange-100 p-4 text-sm font-semibold text-navy">
              <Info size={18} className="mt-0.5 shrink-0" aria-hidden="true" /> {service.note}
            </p>
          )}

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button to={`/quote?service=${service.slug}`} variant="navy">
              Enquire About This Service
            </Button>
            <Button href={`tel:${SITE.phoneTel}`} variant="outlineNavy" icon={Phone} arrow={false}>
              {SITE.phoneDisplay}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Services() {
  return (
    <>
      <SEO
        path="/services"
        title="Courier, Cargo & Parcel Delivery Services in Bengaluru | Bhairav Express"
        description="Domestic courier services, cargo transportation, parcel delivery, intercity logistics, business shipping and Kerala cargo from Bhairav Express, Mission Road, Bengaluru."
      />
      <PageHero
        crumb="Services"
        eyebrow="Our Services"
        title="Courier, cargo and logistics, handled with care"
        intro="Six ways Bhairav Express helps individuals and businesses move parcels and goods."
        image="cargo"
      >
        <nav aria-label="Jump to a service" className="mt-9 flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="border border-white/30 px-4 py-2 text-sm font-bold text-white transition-colors hover:border-orange hover:bg-orange hover:text-navy"
            >
              {s.title}
            </a>
          ))}
        </nav>
      </PageHero>

      {SERVICES.map((s, i) => (
        <ServiceDetail key={s.slug} service={s} index={i} />
      ))}

      <div className="bg-white pb-4 pt-2">
        <p className="container-x text-sm text-ink/60">
          Prohibited and restricted items, pricing and delivery arrangements are confirmed by our team at the time of enquiry.
        </p>
      </div>

      <CTASection title="Not sure which service fits?" text="Describe your shipment and our team will point you in the right direction." />
    </>
  )
}
