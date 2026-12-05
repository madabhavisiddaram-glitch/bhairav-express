import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import Logo from './Logo'
import Button from './Button'
import { NAV_LINKS, SITE } from '../config/site'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close the drawer on navigation
  useEffect(() => setOpen(false), [pathname, hash])

  // lock body scroll + close on Escape while the drawer is open
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const solid = scrolled || open
  const linkBase = 'relative py-2 text-[0.92rem] font-bold transition-colors duration-300'
  const linkTone = solid ? 'text-navy hover:text-orange-700' : 'text-white/90 hover:text-white'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? 'bg-white shadow-soft' : 'bg-transparent'
      }`}
    >
      <div className={`container-x flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-[4.25rem]' : 'h-20'}`}>
        <Link to="/" aria-label="Bhairav Express home" className="rounded-sm">
          <Logo variant={solid ? 'light' : 'dark'} />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) =>
            l.hash ? (
              <Link key={l.label} to={l.to} className={`${linkBase} ${linkTone}`}>
                {l.label}
              </Link>
            ) : (
              <NavLink
                key={l.label}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `${linkBase} ${linkTone} ${
                    isActive
                      ? "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[3px] after:bg-orange after:content-['']"
                      : ''
                  }`
                }
              >
                {l.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={`tel:${SITE.phoneTel}`}
            className={`inline-flex items-center gap-2 text-sm font-bold ${solid ? 'text-navy' : 'text-white'}`}
          >
            <Phone size={16} aria-hidden="true" /> {SITE.phoneDisplay}
          </a>
          <Button to="/quote" className="!px-6 !py-3">
            Get a Quote
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-sm lg:hidden ${solid ? 'text-navy' : 'text-white'}`}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-navy-100 bg-white lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex max-h-[calc(100svh-5rem)] flex-col overflow-y-auto pb-6 pt-2">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.label}
                  to={l.to}
                  className="border-b border-navy-100 py-4 text-lg font-extrabold text-navy"
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-6 grid gap-3">
                <Button to="/quote">Get a Quote</Button>
                <Button href={`tel:${SITE.phoneTel}`} variant="outlineNavy" icon={Phone} arrow={false}>
                  Call {SITE.phoneDisplay}
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
