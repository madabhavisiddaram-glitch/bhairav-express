import { forwardRef, useImperativeHandle, useRef } from 'react'

/**
 * Photo-real delivery truck for the India map animation.
 *
 * The truck is a real photograph (public/images/delivery-truck.png, background removed, original logos
 * replaced by Bhairav Express branding drawn on top). Because a photo cannot hinge doors, the rear cargo
 * opening is covered by a roller shutter that rolls up, and the parcel then slides out of the opening.
 *
 * Local units: truck is W x Hh (photo faces LEFT). Ground contact is y = 0, horizontal centre = ANCHOR_X.
 * Imperative API (no React re-renders per frame):
 *   place({ x, y, scale, flip, lift, opacity })  flip = 1 -> truck faces right (photo mirrored), -1 -> faces left
 *   doorLeft(deg)                                 shutter 0 = closed ... ~178 = fully rolled up
 *   doorRight(deg)                                (unused; kept for API compatibility)
 *   heroStart() / hero({ u, h, rot, sq })         the parcel (u: 10 inside -> -23.8 landed, h: 7 on the floor -> 0 ground)
 *   reset()                                       shutter closed, parcel hidden
 */
const W = 100
const Hh = 71.6
const ANCHOR_X = 50
const GROUND = -4 // ground level at the rear of the truck (photo coords)
const OPEN = { x: 92.2, y: -59, w: 6.2, h: 31 } // rear cargo opening
const FLOOR_H = 19 // floor height above ground
const BRAND_CX = 73

function Parcel({ w = 11, h = 9.5, d = 7 }) {
  const dx = d * 0.42, dy = d * 0.28
  return (
    <g strokeLinejoin="round">
      <polygon points={`${w},0 ${w},${-h} ${w + dx},${-h - dy} ${w + dx},${-dy}`} fill="#8f5d2e" />
      <polygon points={`0,${-h} ${w},${-h} ${w + dx},${-h - dy} ${dx},${-h - dy}`} fill="#dcab6c" />
      <rect x="0" y={-h} width={w} height={h} fill="#bd813f" />
      <rect x={w * 0.4} y={-h} width={w * 0.2} height={h} fill="#FF8A24" opacity="0.92" />
      <rect x={w * 0.08} y={-h * 0.45} width={w * 0.24} height={h * 0.28} fill="#f6efe4" opacity="0.92" />
      <g fill="none" stroke="#5a3a19" strokeWidth="0.35" opacity="0.7">
        <rect x="0" y={-h} width={w} height={h} />
      </g>
    </g>
  )
}

const CourierVan = forwardRef(function CourierVan(_, ref) {
  const root = useRef(null)
  const brand = useRef(null)
  const shutter = useRef(null)
  const outFace = useRef(null)
  const inFace = useRef(null)
  const heroEl = useRef(null)
  const heroShadow = useRef(null)

  // rear door: hinged on the outer edge of the opening, swings outward (scaleX 1 -> -1.4)
  const setShutter = (deg) => {
    const p = Math.min(1, Math.max(0, deg / 178))
    const sx = 1 - 2.4 * p
    shutter.current?.setAttribute('transform', `translate(${OPEN.x + OPEN.w} ${OPEN.y}) scale(${sx.toFixed(3)} 1)`)
    outFace.current?.setAttribute('display', sx >= 0 ? 'inline' : 'none')
    inFace.current?.setAttribute('display', sx >= 0 ? 'none' : 'inline')
  }

  useImperativeHandle(ref, () => ({
    place({ x, y, scale = 1, flip = 1, lift = 0, rot = 0, opacity }) {
      const el = root.current
      if (!el) return
      el.setAttribute(
        'transform',
        `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rot.toFixed(2)}) scale(${(-flip * scale).toFixed(3)} ${scale.toFixed(3)}) translate(${-ANCHOR_X} ${(-lift).toFixed(2)})`,
      )
      // keep the branding readable when the photo is mirrored
      brand.current?.setAttribute('transform', flip > 0 ? `translate(${2 * BRAND_CX} 0) scale(-1 1)` : '')
      if (opacity !== undefined) el.style.opacity = opacity
    },
    doorLeft: (deg) => setShutter(deg),
    doorRight: () => {},
    heroStart() {
      if (heroEl.current) heroEl.current.style.display = 'inline'
    },
    hero({ u, h, rot = 0, sq = 1 }) {
      const X = 93 + (10 - u) * 0.62
      const Y = GROUND - (h * FLOOR_H) / 7
      const w2 = 5.5
      heroEl.current?.setAttribute(
        'transform',
        `translate(${X.toFixed(2)} ${Y.toFixed(2)}) translate(${w2} 0) rotate(${(-rot).toFixed(2)}) scale(${(1 + (1 - sq) * 0.5).toFixed(3)} ${sq.toFixed(3)}) translate(${-w2} 0)`,
      )
      const sh = heroShadow.current
      if (sh) {
        sh.setAttribute('cx', (X + 6).toFixed(2))
        sh.setAttribute('cy', (GROUND + 1).toFixed(2))
        sh.setAttribute('rx', (7.5 * (1 - Math.min((h * FLOOR_H) / 7, 19) / 40)).toFixed(2))
        sh.setAttribute('opacity', u < -2 ? 0.55 * (1 - Math.min(h, 7) / 9) : 0)
      }
    },
    reset() {
      setShutter(0)
      if (heroEl.current) heroEl.current.style.display = 'none'
      heroShadow.current?.setAttribute('opacity', 0)
    },
  }))

  return (
    <g ref={root} style={{ transition: 'opacity .5s ease' }} aria-hidden="true">
      <defs>
        <radialGradient id="cv-shadow">
          <stop offset="0" stopColor="#020b17" stopOpacity="0.75" />
          <stop offset="1" stopColor="#020b17" stopOpacity="0" />
        </radialGradient>
        <clipPath id="cv-out">
          <rect x="92" y="-120" width="140" height="130" />
        </clipPath>
      </defs>

      <ellipse cx={W / 2 + 4} cy="-3" rx="62" ry="7" fill="url(#cv-shadow)" />
      <ellipse ref={heroShadow} cx="0" cy="0" rx="6" ry="1.6" fill="#020b17" opacity="0" />

      <image href="/images/delivery-truck.png" x="0" y={-Hh} width={W} height={Hh} preserveAspectRatio="none" />

      {/* Bhairav Express livery on the cargo-box side panel (slight skew to follow the box perspective) */}
      <g ref={brand}>
        <g transform="translate(0 -51.5) skewY(5)">
          <image href="/images/bhairav-logo-128.png" x="55" y="-6" width="11" height="11" />
          <text x="67.5" y="-0.8" fontSize="4.5" fontWeight="800" fill="#092B55" letterSpacing="0.15" style={{ fontFamily: 'Manrope Variable, system-ui, sans-serif' }}>
            BHAIRAV
          </text>
          <text x="67.7" y="3.6" fontSize="2.8" fontWeight="800" fill="#e8730f" letterSpacing="0.9" style={{ fontFamily: 'Manrope Variable, system-ui, sans-serif' }}>
            EXPRESS
          </text>
        </g>
      </g>

      {/* rear door: swings open on its hinge before anything comes out */}
      <g ref={shutter} transform={`translate(${OPEN.x + OPEN.w} ${OPEN.y})`}>
        <g ref={outFace}>
          <rect x={-OPEN.w} y="0" width={OPEN.w} height={OPEN.h} fill="#dfe5ec" stroke="#aab6c5" strokeWidth="0.3" />
        </g>
        <g ref={inFace} display="none">
          <rect x={-OPEN.w} y="0" width={OPEN.w} height={OPEN.h} fill="#aab6c5" stroke="#8795aa" strokeWidth="0.3" />
          <rect x={-OPEN.w + 0.8} y="1" width={OPEN.w - 1.6} height={OPEN.h - 2} fill="#bcc7d5" />
        </g>
      </g>

      {/* the parcel being delivered: emerges from the opening */}
      <g clipPath="url(#cv-out)">
        <g ref={heroEl} style={{ display: 'none' }}>
          <Parcel />
        </g>
      </g>
    </g>
  )
})

export default CourierVan
