import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { Img } from './Photo'

export default function ServiceCard({ service, index }) {
  const Icon = service.icon
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <Link
        to={`/services#${service.slug}`}
        className="group relative flex h-full flex-col bg-white ring-1 ring-navy/10 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
      >
        <div className="relative aspect-[16/11] overflow-hidden bg-navy-100">
          <Img
            name={service.image}
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            className="transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent" />
          <span className="absolute left-0 top-0 bg-orange px-3.5 py-2 text-xs font-extrabold tracking-widest text-navy">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-7">
          <Icon size={26} className="text-orange-700" aria-hidden="true" />
          <h3 className="mt-4 text-xl font-extrabold">{service.title}</h3>
          <p className="mt-3 flex-1 leading-relaxed text-ink/75">{service.short}</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-navy">
            Explore service
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </div>
        <span className="absolute bottom-0 left-0 h-1 w-0 bg-orange transition-all duration-500 group-hover:w-full" />
      </Link>
    </Reveal>
  )
}
