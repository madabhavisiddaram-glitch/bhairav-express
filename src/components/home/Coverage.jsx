import Button from '../Button'
import IndiaMap from '../IndiaMap'
import Reveal from '../Reveal'
import SectionHeading from '../SectionHeading'
import { SITE } from '../../config/site'

export default function Coverage() {
  return (
    <section className="section-y overflow-hidden" aria-labelledby="coverage-heading">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <div>
          <SectionHeading
            id="coverage-heading"
            eyebrow="Service Coverage"
            title="Connecting Businesses and Destinations Across India"
            text={SITE.coverageStatement}
          />
          <Reveal as="ul" delay={0.1} className="mt-8 space-y-4">
            {[
              ['bg-orange', 'Operating base', 'Mission Road, Bengaluru, Karnataka'],
              ['bg-orange', 'Kerala cargo', 'A route customers specifically mention'],
              ['bg-navy/40', 'Other domestic routes', 'Confirmed with our team on enquiry'],
            ].map(([dot, t, s]) => (
              <li key={t} className="flex items-start gap-4">
                <span className={`mt-2 h-3 w-3 shrink-0 ${dot}`} aria-hidden="true" />
                <span>
                  <span className="block font-extrabold text-navy">{t}</span>
                  <span className="text-ink/70">{s}</span>
                </span>
              </li>
            ))}
          </Reveal>
          <Reveal delay={0.2} className="mt-10">
            <Button to="/quote" variant="navy">
              Check Your Route
            </Button>
          </Reveal>
        </div>

        <Reveal className="relative bg-navy p-5 shadow-lift sm:p-10" delay={0.1}>
          <IndiaMap className="mx-auto h-auto w-full max-w-[34rem]" />
          <p className="mt-4 text-center text-xs text-white/60">
            Illustrative animation only. Not live shipment tracking, and routes are not a statement of coverage.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
