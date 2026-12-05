import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Phone } from 'lucide-react'
import Button from './Button'
import Reveal from './Reveal'
import FleetScene from './FleetScene'
import { SITE } from '../config/site'

export default function CTASection({
  title = 'Ready to Send Your Shipment?',
  text = 'Get in touch with our team for courier, cargo and transportation enquiries.',
}) {
  const ref = useRef(null)
  // Pause the fleet animation while the section is off-screen (saves CPU/battery).
  const visible = useInView(ref, { amount: 0.05 })

  return (
    <section
      ref={ref}
      className={`fx-section relative isolate overflow-hidden bg-navy text-white ${visible ? '' : 'fx-paused'}`}
      aria-labelledby="cta-heading"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy to-navy" aria-hidden="true" />
      <FleetScene />
      {/* readability overlay: darkens the left/text side and the area behind the copy */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950/70 via-navy-950/25 to-transparent"
        aria-hidden="true"
      />

      {/* Content lives above the road area; padding-bottom reserves the scene so vehicles never cross the copy. */}
      <div className="container-x relative pt-20 sm:pt-24" style={{ paddingBottom: 'calc(var(--fx-h) + 2.5rem)' }}>
        <Reveal className="max-w-2xl">
          <p className="eyebrow eyebrow-light">Let&rsquo;s get moving</p>
          <h2 id="cta-heading" className="h-section mt-4 !text-white">
            {title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/85">{text}</p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button href={`tel:${SITE.phoneTel}`} icon={Phone} arrow={false}>
              Call Now
            </Button>
            <Button to="/quote" variant="outline">
              Request a Quote
            </Button>
          </div>
          <p className="mt-6 text-sm text-white/65">{SITE.phoneDisplay} · Mission Road, Bengaluru</p>
        </Reveal>
      </div>
    </section>
  )
}
