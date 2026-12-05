import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import CourierVan from './CourierVan'

/**
 * Dot-matrix, India-inspired signal map with a miniature courier van that drives the route and delivers a parcel.
 *
 * - Decorative only: NOT real-time shipment tracking, and routes are not a statement of coverage.
 *   Only Bengaluru (operating base) and Kerala (customer-mentioned cargo route) are labelled.
 * - Imperative API (via ref): burst(from) and send(from, to).
 *   `from` / `to` are city keys: 'bengaluru' | 'kerala' | 'delhi' | 'gujarat' | 'maharashtra' | 'westbengal' | 'telangana'.
 *   send() currently supports routes that start at 'bengaluru'.
 * - The van is positioned with getPointAtLength() on the SAME path data as the visible arc,
 *   using the same projection, so it can never drift off the route at any screen size.
 * - Stages: depart -> drive (decelerating to a full stop) -> doors open -> parcel slides out and bounces -> DELIVERED.
 */
import { DOTS_PATH, MAP, OUTLINE_PATH } from '../config/indiaMapData'

/* ---------- projection (generated with the map data, shared by dots, arcs, markers and parcel) ---------- */
const { LON0, LAT0, KX, KY, W, H } = MAP
const X = (lon) => (lon - LON0) * KX
const Y = (lat) => (LAT0 - lat) * KY

/* ---------- cities and routes ---------- */
// CONFIRM: destination states are illustrative. Edit this list to match the routes Bhairav Express actually serves.
// side: which side of the marker the name is written ('l' | 'r'); bend: arc curvature.
const CITIES = {
  bengaluru: { lon: 77.59, lat: 12.97 },
  kerala: { lon: 76.27, lat: 9.93, label: 'Kerala', side: 'l', bend: -0.22 },
  delhi: { lon: 77.21, lat: 28.61, label: 'Delhi', side: 'r', bend: 0.18 },
  gujarat: { lon: 72.57, lat: 23.02, label: 'Gujarat', side: 'l', bend: 0.2 },
  maharashtra: { lon: 73.86, lat: 18.52, label: 'Maharashtra', side: 'l', bend: 0.22 },
  westbengal: { lon: 88.36, lat: 22.57, label: 'West Bengal', side: 'r', bend: 0.2 },
  telangana: { lon: 78.49, lat: 17.38, label: 'Telangana', side: 'r', bend: 0.2 },
}
const pos = (k) => [X(CITIES[k].lon), Y(CITIES[k].lat)]
const ROUTE_KEYS = Object.keys(CITIES).filter((k) => k !== 'bengaluru')
const SEQUENCE = ['delhi', 'kerala', 'westbengal', 'maharashtra', 'gujarat', 'telangana']
const BLR = pos('bengaluru')

const arc = ([ax, ay], [bx, by], bend) => {
  const mx = (ax + bx) / 2, my = (ay + by) / 2
  const dx = bx - ax, dy = by - ay
  const len = Math.hypot(dx, dy)
  const cx = mx + (-dy / len) * len * bend
  const cy = my + (dx / len) * len * bend
  return `M${ax} ${ay} Q${cx} ${cy} ${bx} ${by}`
}
const ROUTE_D = Object.fromEntries(ROUTE_KEYS.map((k) => [k, arc(BLR, pos(k), CITIES[k].bend)]))

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
/** Promise wrapper around framer-motion's animate() for sequencing stages. */
const tween = (from, to, opts) =>
  new Promise((resolve) => {
    animate(from, to, { ...opts, onComplete: resolve })
  })
const VAN_H = 72 // truck's drawn height in its own units

const IndiaMap = forwardRef(function IndiaMap({ className = '', autoPlay = true }, ref) {
  const rootRef = useRef(null)
  const trailRefs = useRef({})
  const roadRefs = useRef({})
  const vanRef = useRef(null)
  const busy = useRef(false)
  const alive = useRef(true)
  const idRef = useRef(0)
  const [ripples, setRipples] = useState([])
  const [delivered, setDelivered] = useState(null)
  const [arrived, setArrived] = useState(null)
  const [near, setNear] = useState(null)
  const inView = useInView(rootRef, { amount: 0.35 })
  const reduce = useReducedMotion()

  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])

  const unitOf = () => (rootRef.current?.getBoundingClientRect().width || W) / W

  // Park the van at Bengaluru (also the static pose for reduced motion).
  useEffect(() => {
    const u = unitOf()
    vanRef.current?.reset()
    vanRef.current?.place({ x: BLR[0], y: BLR[1], scale: clamp(88 / (100 * u), 0.6, 1.3), flip: 1, opacity: 1 })
  }, [])

  /** Orange signal burst (expanding rings) from a city. */
  const burst = useCallback((from = 'bengaluru') => {
    if (!CITIES[from]) return
    const [x, y] = pos(from)
    const id = ++idRef.current
    setRipples((r) => [...r, { id, x, y }])
    setTimeout(() => alive.current && setRipples((r) => r.filter((i) => i.id !== id)), 2600)
  }, [])

  /** Van leaves `from` (Bengaluru), follows the arc, stops at `to`, opens its doors and delivers the parcel. */
  const send = useCallback(
    async (from = 'bengaluru', to) => {
      const trail = trailRefs.current[to]
      const van = vanRef.current
      if (from !== 'bengaluru' || !trail || !van || busy.current) return
      busy.current = true
      try {
        const len = trail.getTotalLength()
        const [dx, dy] = pos(to)
        const unit = unitOf()
        const sRoute = clamp(88 / (100 * unit), 0.6, 1.3)
        const sStop = clamp(165 / (100 * unit), 1.2, 2)
        const flip = dx >= BLR[0] ? 1 : -1
        const at = (x, y, scale, lift = 0, rot = 0) => van.place({ x, y, scale, flip, lift, rot, opacity: 1 })
        const road = roadRefs.current[to]
        // heading of the road at length l -> truck tilt (the photo has one viewing angle, so tilt is limited)
        const tilt = (l) => {
          const a = trail.getPointAtLength(Math.max(0, l - 3)), b = trail.getPointAtLength(Math.min(len, l + 3))
          const hx = b.x - a.x, hy = b.y - a.y
          const deg = ((flip > 0 ? Math.atan2(hy, hx) : Math.atan2(-hy, -hx)) * 180) / Math.PI
          return clamp(deg, -7, 7)
        }
        let lastRot = 0

        // Stage 1: pickup + departure
        van.reset()
        at(BLR[0], BLR[1], sRoute)
        burst('bengaluru')
        await sleep(700)
        if (!alive.current) return
        trail.style.opacity = 1
        if (road) road.style.opacity = 1

        let flagged = false
        // Drive: position from the real path; ease-out so the van brakes to a full stop
        await tween(0, 1, {
          duration: clamp(len / 95, 2.4, 4.4),
          ease: [0.4, 0, 0.12, 1],
          onUpdate: (t) => {
            const p = trail.getPointAtLength(t * len)
            const speed = 1 - t * t * t
            lastRot += (tilt(t * len) - lastRot) * 0.25
            at(p.x, p.y, sRoute, Math.abs(Math.sin(t * len * 0.55)) * 0.35 * speed, lastRot)
            trail.setAttribute('stroke-dasharray', `${t} 2`)
            if (t > 0.78 && !flagged) {
              flagged = true
              setNear(to)
            }
          },
        })
        if (!alive.current) return

        // Stage 2: arrival glow, van scales up so the details are readable
        setArrived({ key: to, id: ++idRef.current })
        burst(to)
        await tween(sRoute, sStop, { duration: 0.7, ease: 'easeInOut', onUpdate: (s) => at(dx, dy, s, 0, lastRot * (1 - (s - sRoute) / (sStop - sRoute))) })
        await sleep(450)
        if (!alive.current) return

        // Stage 3: both rear doors swing open on their own hinges
        await tween(0, 178, { duration: 1.2, ease: 'easeInOut', onUpdate: (d) => van.doorLeft(d) })
        await sleep(250)
        if (!alive.current) return

        // Stage 4: parcel slides out the back, drops, bounces
        van.heroStart()
        van.hero({ u: 10, h: 7 })
        await tween(10, -3, { duration: 0.9, ease: 'easeInOut', onUpdate: (u) => van.hero({ u, h: 7 }) })
        await tween(0, 1, {
          duration: 0.5,
          ease: 'easeIn',
          onUpdate: (t) => van.hero({ u: -3 - 19 * t, h: 7 * (1 - t), rot: -7 * t }),
        })
        await tween(0, 1, { duration: 0.2, ease: 'easeOut', onUpdate: (t) => van.hero({ u: -22 - 1.2 * t, h: 3.4 * Math.sin(Math.PI * t * 0.5), rot: -7 + 7 * t, sq: 1 }) })
        await tween(0, 1, { duration: 0.2, ease: 'easeIn', onUpdate: (t) => van.hero({ u: -23.2 - 0.6 * t, h: 3.4 * Math.cos(Math.PI * t * 0.5), rot: 0, sq: 1 - 0.1 * t }) })
        await tween(0, 1, { duration: 0.14, ease: 'easeOut', onUpdate: (t) => van.hero({ u: -23.8, h: 1.3 * Math.sin(Math.PI * t), rot: 0, sq: 0.9 + 0.1 * t }) })
        van.hero({ u: -23.8, h: 0, sq: 1 })
        if (!alive.current) return

        // Stage 5: confirmation
        burst(to)
        setDelivered({ key: to, id: ++idRef.current, top: VAN_H * sStop + 8, bs: clamp(0.85 / unit, 1, 1.5) })
        await sleep(2400)
        if (!alive.current) return

        // reset
        van.place({ x: dx, y: dy, scale: sStop, flip, opacity: 0 })
        trail.style.opacity = 0
        if (road) road.style.opacity = 0
        await sleep(650)
        setDelivered(null)
        setArrived(null)
        setNear(null)
        van.reset()
        trail.setAttribute('stroke-dasharray', '0 2')
        at(BLR[0], BLR[1], sRoute)
      } finally {
        busy.current = false
      }
    },
    [burst],
  )

  useImperativeHandle(ref, () => ({ burst, send }), [burst, send])

  // Auto-play loop: only while visible and when the user has not asked for reduced motion.
  useEffect(() => {
    if (!autoPlay || reduce || !inView) return
    let stop = false
    ;(async () => {
      let i = 0
      await sleep(700)
      while (!stop && alive.current) {
        await send('bengaluru', SEQUENCE[i++ % SEQUENCE.length])
        await sleep(800)
      }
    })()
    return () => {
      stop = true
    }
  }, [autoPlay, reduce, inView, send])

  return (
    <svg
      ref={rootRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Animated illustration: a white delivery truck drives an orange route from Bengaluru across a dot-matrix map of India, rolls up its rear shutter and delivers a cardboard parcel. Decorative only, not live tracking."
      className={className}
    >
      <defs>
        <filter id="bx-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="bx-aura">
          <stop offset="0" stopColor="#FF8A24" stopOpacity="0.42" />
          <stop offset="1" stopColor="#FF8A24" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* India outline + dot-matrix land */}
      <path d={OUTLINE_PATH} fill="none" stroke="#FF8A24" strokeOpacity="0.28" strokeWidth="0.9" strokeLinejoin="round" />
      <path d={DOTS_PATH} fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="2.3" strokeLinecap="round" />

      {/* signal arcs */}
      {ROUTE_KEYS.map((k, i) => (
        <motion.path
          key={k}
          d={ROUTE_D[k]}
          fill="none"
          stroke="#FF8A24"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: 0.3 + i * 0.15, ease: 'easeOut' }}
        />
      ))}

      {/* road surface under the active route: the truck drives on this */}
      {ROUTE_KEYS.map((k) => (
        <g key={k} ref={(el) => (roadRefs.current[k] = el)} style={{ opacity: 0, transition: 'opacity .5s ease' }}>
          <path d={ROUTE_D[k]} fill="none" stroke="#6d93c9" strokeWidth="14" strokeLinecap="round" />
          <path d={ROUTE_D[k]} fill="none" stroke="#050e1c" strokeWidth="11.5" strokeLinecap="round" />
        </g>
      ))}

      {/* glowing trail drawn behind the parcel (same path data; also used for measuring) */}
      {ROUTE_KEYS.map((k) => (
        <path
          key={k}
          ref={(el) => (trailRefs.current[k] = el)}
          d={ROUTE_D[k]}
          fill="none"
          stroke="#FF8A24"
          strokeWidth="3.2"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="0 2"
          filter="url(#bx-glow)"
          style={{ opacity: 0, transition: 'opacity .5s ease' }}
        />
      ))}

      {/* destination markers + state names */}
      {ROUTE_KEYS.map((k) => {
        const [x, y] = pos(k)
        const { label, side } = CITIES[k]
        const done = delivered?.key === k
        return (
          <g key={k}>
            <circle cx={x} cy={y} r="4.6" fill={done ? '#FF8A24' : '#092B55'} stroke="#FF8A24" strokeWidth="2.2" />
            <text
              x={side === 'l' ? x - 11 : x + 11}
              y={y + 4.5}
              textAnchor={side === 'l' ? 'end' : 'start'}
              fontSize="13.5"
              fontWeight="800"
              fill="#fff"
              stroke="#092B55"
              strokeWidth="4"
              paintOrder="stroke"
              style={{ opacity: done || near === k ? 0 : 1, transition: 'opacity .3s ease' }}
            >
              {label}
            </text>
          </g>
        )
      })}

      {/* Bengaluru: pickup */}
      <circle cx={BLR[0]} cy={BLR[1]} r="8" fill="#FF8A24" className="ping-ring" />
      <circle cx={BLR[0]} cy={BLR[1]} r="8" fill="#FF8A24" stroke="#fff" strokeWidth="2.5" filter="url(#bx-glow)" />

      {/* arrival glow */}
      {arrived && (
        <g key={arrived.id} transform={`translate(${pos(arrived.key)[0]} ${pos(arrived.key)[1]})`}>
          <circle r="64" fill="url(#bx-aura)" className="arrive-glow" />
        </g>
      )}

      {/* signal bursts */}
      {ripples.map((r) => (
        <g key={r.id} transform={`translate(${r.x} ${r.y})`}>
          {[0, 0.28, 0.56].map((d) => (
            <circle key={d} r="10" fill="none" stroke="#FF8A24" strokeWidth="2" className="ripple" style={{ animationDelay: `${d}s` }} />
          ))}
        </g>
      ))}

      {/* labels */}
      <text x={BLR[0] + 22} y={BLR[1] + 22} fontSize="18" fontWeight="800" fill="#fff" stroke="#092B55" strokeWidth="5" paintOrder="stroke">
        Bengaluru
      </text>
      <text x={BLR[0] + 22} y={BLR[1] + 38} fontSize="12.5" fontWeight="700" fill="#FF8A24" stroke="#092B55" strokeWidth="4" paintOrder="stroke">
        Parcel pickup · Mission Road
      </text>

      {/* the delivery van (drawn above map content, below the Delivered badge) */}
      <CourierVan ref={vanRef} />

      {/* Delivered badge */}
      {delivered && (
        <g key={delivered.id} transform={`translate(${pos(delivered.key)[0]} ${pos(delivered.key)[1] - delivered.top}) scale(${delivered.bs})`}>
          <g className="delivered-pop" style={{ filter: 'drop-shadow(0 0 7px rgba(255,138,36,.75))' }}>
            <path d="M-6 -2 L0 5 L6 -2 Z" fill="#FF8A24" />
            <rect x="-57" y="-30" width="114" height="28" rx="3" fill="#FF8A24" />
            <path d="M-45 -16 l4.5 4.5 l9 -10" fill="none" stroke="#092B55" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <text x="-25" y="-11" fontSize="13" fontWeight="800" fill="#092B55" letterSpacing="0.6">
              DELIVERED
            </text>
          </g>
        </g>
      )}
    </svg>
  )
})

export default IndiaMap
