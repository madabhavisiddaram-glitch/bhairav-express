import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MapPin, Package, Phone, ShieldCheck, Truck } from 'lucide-react'
import Button from '../Button'
import { Img } from '../Photo'
import { SITE } from '../../config/site'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
}

const CHIPS = [
  { icon: Package, label: 'Parcel delivery', sub: 'Packages of every size', pos: 'right-[6%] top-[24%]', dur: 6, delay: 0 },
  { icon: Truck, label: 'Cargo transportation', sub: 'Goods moved with care', pos: 'right-[24%] top-[46%]', dur: 7.5, delay: 0.8 },
  { icon: ShieldCheck, label: 'Safe goods handling', sub: 'Care at every step', pos: 'right-[4%] top-[64%]', dur: 6.5, delay: 1.6 },
]

/** Decorative route network: abstract, unlabelled (no coverage claims). */
function RouteLines() {
  return (
    <svg viewBox="0 0 600 600" preserveAspectRatio="xMaxYMid slice" className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[62%] opacity-80 lg:block" aria-hidden="true">
      <g fill="none" stroke="#FF8A24" strokeWidth="2" strokeLinecap="round">
        <path className="route-flow" d="M40 500 C160 400 250 440 330 310 S510 190 575 95" />
        <path className="route-flow" style={{ animationDuration: '5.5s' }} d="M40 500 C150 540 310 550 420 460 S565 390 585 300" />
        <path className="route-flow" style={{ animationDuration: '6.5s' }} d="M330 310 C380 390 440 370 470 440" strokeOpacity="0.7" />
      </g>
      {[[40, 500, 9], [330, 310, 6], [575, 95, 6], [585, 300, 6], [420, 460, 5]].map(([x, y, r]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r={r} fill="#FF8A24" />
          <circle cx={x} cy={y} r={r} fill="none" stroke="#FF8A24" className="ping-ring" />
        </g>
      ))}
    </svg>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])

  return (
    <section
      ref={ref}
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-navy-950 text-white"
      style={{ clipPath: 'polygon(0 0,100% 0,100% 95%,0 100%)' }}
    >
      {/* photography */}
      <motion.div style={{ y: imgY }} className="absolute -bottom-[8%] inset-x-0 top-0 -z-20 scale-105">
        <Img name="hero" priority sizes="100vw" className="object-[70%_50%]" />
      </motion.div>
      {/* blue gradient overlays */}
      <div className="absolute inset-0 -z-10 bg-navy-950/55 lg:bg-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-900/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/80 via-transparent to-navy-950/50" />
      <div
        className="absolute inset-0 -z-10 opacity-[0.05]"
        style={{
          backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />
      <RouteLines />

      {/* floating shipping elements */}
      {CHIPS.map(({ icon: Icon, label, sub, pos, dur, delay }) => (
        <motion.div
          key={label}
          aria-hidden="true"
          className={`absolute ${pos} z-10 hidden items-center gap-3 border border-white/25 bg-navy-950/45 py-3 pl-3 pr-5 backdrop-blur-md lg:flex`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, -12, 0] }}
          transition={{ opacity: { duration: 0.8, delay: 1 + delay * 0.3 }, y: { duration: dur, repeat: Infinity, ease: 'easeInOut', delay } }}
        >
          <span className="flex h-10 w-10 items-center justify-center bg-orange text-navy">
            <Icon size={20} />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-extrabold">{label}</span>
            <span className="block text-xs text-white/65">{sub}</span>
          </span>
        </motion.div>
      ))}

      <div className="container-x relative flex min-h-[100svh] items-center pb-40 pt-32 sm:pb-44">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
          <motion.p variants={item} className="eyebrow eyebrow-light">
            Courier · Cargo · Logistics · Bengaluru
          </motion.p>
          <motion.h1 variants={item} id="hero-heading" className="h-display mt-6 !text-white">
            Delivering Trust.
            <span className="block text-orange">Connecting Destinations.</span>
          </motion.h1>
          <motion.p variants={item} className="mt-7 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
            From important parcels to cargo transportation, Bhairav Express is committed to moving your shipments with care, reliability and dedicated customer support.
          </motion.p>
          <motion.div variants={item} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button to="/quote">Request a Quote</Button>
            <Button to="/contact" variant="outline">
              Contact Us
            </Button>
          </motion.div>
          <motion.div variants={item} className="mt-10 flex flex-col gap-3 text-sm font-semibold text-white/80 sm:flex-row sm:items-center sm:gap-8">
            <a href={`tel:${SITE.phoneTel}`} className="inline-flex items-center gap-2 hover:text-orange">
              <Phone size={16} className="text-orange" aria-hidden="true" /> {SITE.phoneDisplay}
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-orange" aria-hidden="true" /> Mission Road, Bengaluru
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
