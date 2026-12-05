import { Link } from 'react-router-dom'
import { MapPin, MessageCircle, Phone } from 'lucide-react'
import Logo from './Logo'
import { NAV_LINKS, SITE, whatsappUrl } from '../config/site'
import { SERVICES } from '../config/services'

export default function Footer() {
  const a = SITE.address
  const col = 'text-xs font-bold uppercase tracking-[0.2em] text-orange'
  const link = 'text-sm text-white/75 transition-colors hover:text-orange'
  return (
    <footer className="bg-navy-950 text-white">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.4fr]">
        <div>
          <Link to="/" aria-label="Bhairav Express home">
            <Logo variant="dark" />
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/70">{SITE.shortDescription}</p>
        </div>

        <nav aria-label="Footer quick links">
          <h2 className={col}>Quick Links</h2>
          <ul className="mt-5 space-y-3">
            {[...NAV_LINKS, { label: 'Get a Quote', to: '/quote' }].map((l) => (
              <li key={l.label}>
                <Link to={l.to} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer services">
          <h2 className={col}>Services</h2>
          <ul className="mt-5 space-y-3">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link to={`/services#${s.slug}`} className={link}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={col}>Contact</h2>
          <address className="mt-5 space-y-4 text-sm not-italic text-white/75">
            <p className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-orange" aria-hidden="true" />
              <span>
                {a.line1}, {a.line2},<br />
                {a.city}, {a.state} {a.pin}, {a.country}
              </span>
            </p>
            <p>
              <a href={`tel:${SITE.phoneTel}`} className="flex items-center gap-3 hover:text-orange">
                <Phone size={18} className="shrink-0 text-orange" aria-hidden="true" /> {SITE.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-orange"
              >
                <MessageCircle size={18} className="shrink-0 text-orange" aria-hidden="true" /> WhatsApp us
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-white/55 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Bhairav Express. All rights reserved.</p>
          <p>Courier · Cargo · Logistics — Mission Road, Bengaluru</p>
        </div>
      </div>
    </footer>
  )
}
