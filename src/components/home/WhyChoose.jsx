import { Handshake, MessageCircle, PackageCheck, Route, Timer } from 'lucide-react'
import Photo from '../Photo'
import Reveal from '../Reveal'
import SectionHeading from '../SectionHeading'

const REASONS = [
  { icon: Handshake, title: 'Customer-focused service', text: 'Friendly, professional people who take the time to understand what you are sending.' },
  { icon: PackageCheck, title: 'Careful goods handling', text: 'Your goods are treated with care, whether it is a single parcel or a larger consignment.' },
  { icon: Timer, title: 'Timely transportation', text: 'We work to keep your shipment moving so it reaches its destination when it should.' },
  { icon: MessageCircle, title: 'Responsive communication', text: 'Regular updates and an easy way to reach our team by phone or WhatsApp.' },
  { icon: Route, title: 'Domestic shipping support', text: 'Courier and cargo support for domestic routes, including Kerala cargo.' },
]

export default function WhyChoose() {
  return (
    <section id="why-choose-us" className="section-y relative overflow-hidden bg-navy-900 text-white" aria-labelledby="why-heading">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[5fr_6fr] lg:gap-20">
        <div className="relative">
          <Photo name="warehouse" aspect="aspect-[4/5]" sizes="(min-width:1024px) 40vw, 100vw" />
          <span className="absolute -right-4 -top-4 hidden h-24 w-24 border-4 border-orange sm:block" aria-hidden="true" />
        </div>
        <div>
          <SectionHeading
            id="why-heading"
            light
            eyebrow="Why Choose Us"
            title="Why Customers Choose Bhairav Express"
            text="These are the qualities our customers mention most when they talk about working with us."
          />
          <ul className="mt-10 divide-y divide-white/15 border-y border-white/15">
            {REASONS.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 0.06} className="group flex gap-5 py-5">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center bg-white/10 text-orange transition-colors duration-300 group-hover:bg-orange group-hover:text-navy">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-white">{title}</h3>
                  <p className="mt-1 leading-relaxed text-white/70">{text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
