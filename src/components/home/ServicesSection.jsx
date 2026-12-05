import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '../SectionHeading'
import ServiceCard from '../ServiceCard'
import Reveal from '../Reveal'
import { SERVICES } from '../../config/services'

export default function ServicesSection() {
  return (
    <section id="services" className="section-y" aria-labelledby="services-heading">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="services-heading"
            eyebrow="Our Services"
            title="Courier, Cargo and Logistics Services"
            text="Whether it is a single parcel or a larger consignment, our team helps you move it with care."
          />
          <Reveal>
            <Link to="/services" className="group inline-flex items-center gap-2 text-sm font-extrabold text-navy hover:text-orange-700">
              View all services
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
