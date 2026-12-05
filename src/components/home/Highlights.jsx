import { Headset, Route, ShieldCheck, Truck } from 'lucide-react'
import Reveal from '../Reveal'

const ITEMS = [
  { icon: Truck, title: 'Reliable Transportation', text: 'Dependable movement of parcels and cargo, planned around your delivery needs.' },
  { icon: ShieldCheck, title: 'Safe Goods Handling', text: 'Careful attention to your goods at every stage of the journey.' },
  { icon: Route, title: 'Domestic Shipping', text: 'Courier and cargo support for domestic destinations. Share your route and we will confirm.' },
  { icon: Headset, title: 'Dedicated Customer Support', text: 'Friendly, professional help and regular communication on your shipment.' },
]

export default function Highlights() {
  return (
    <section aria-label="Business highlights" className="relative z-10 -mt-24 pb-6 sm:-mt-28">
      <div className="container-x">
        <Reveal className="grid gap-px bg-navy/10 shadow-lift sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="group relative overflow-hidden border-t-4 border-orange bg-white p-7 transition-colors duration-500 hover:bg-navy sm:p-8"
            >
              <span className="flex h-12 w-12 items-center justify-center bg-navy text-orange transition-colors duration-500 group-hover:bg-orange group-hover:text-navy">
                <Icon size={24} aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-lg font-extrabold transition-colors duration-500 group-hover:text-white">{title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/75 transition-colors duration-500 group-hover:text-white/80">{text}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
