import { MapPin } from 'lucide-react'
import Button from '../Button'
import Photo from '../Photo'
import Reveal from '../Reveal'

export default function AboutPreview() {
  return (
    <section className="section-y bg-mist" aria-labelledby="about-heading">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="relative mx-auto w-full max-w-lg lg:mx-0">
          <span className="absolute -bottom-5 -left-5 h-40 w-40 bg-orange sm:h-52 sm:w-52" aria-hidden="true" />
          <Photo name="about" aspect="aspect-[4/5]" sizes="(min-width:1024px) 40vw, 90vw" className="relative shadow-lift" />
          <div className="absolute -right-3 bottom-8 flex items-center gap-3 bg-navy px-5 py-4 text-white shadow-lift sm:-right-8">
            <MapPin size={20} className="text-orange" aria-hidden="true" />
            <span className="text-sm font-extrabold leading-tight">
              Based on Mission Road,
              <br />
              Bengaluru
            </span>
          </div>
        </div>

        <Reveal>
          <p className="eyebrow">About Bhairav Express</p>
          <h2 id="about-heading" className="h-section mt-4">
            Moving More Than Parcels. Building Trust.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/80">
            Bhairav Express is a courier and logistics service provider based in Bengaluru, committed to delivering dependable transportation solutions. With a focus on careful goods handling, timely movement and responsive customer support, we work to make shipping simpler for individuals and businesses.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {['Careful goods handling', 'Timely movement', 'Responsive support'].map((t) => (
              <li key={t} className="border-l-[3px] border-orange pl-4 text-sm font-extrabold text-navy">
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button to="/about" variant="navy">
              Discover Our Company
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
