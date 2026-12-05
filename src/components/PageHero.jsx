import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { Img } from './Photo'

/** Navy photographic header used at the top of every inner page. */
export default function PageHero({ eyebrow, title, intro, image, crumb, children }) {
  return (
    <section
      className="relative isolate overflow-hidden bg-navy-950 pb-20 pt-36 text-white sm:pb-28 sm:pt-44"
      style={{ clipPath: 'polygon(0 0,100% 0,100% 94%,0 100%)' }}
    >
      <div className="absolute inset-0 -z-10">
        <Img name={image} priority sizes="100vw" className="opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-900/40" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>
      <div className="container-x">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex items-center gap-1 text-sm font-semibold text-white/70"
        >
          <Link to="/" className="hover:text-orange">
            Home
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page" className="text-white">
            {crumb}
          </span>
        </motion.nav>
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="eyebrow eyebrow-light">{eyebrow}</p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-[3.8rem]">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{intro}</p>}
          {children}
        </motion.div>
      </div>
    </section>
  )
}
