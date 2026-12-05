/**
 * Cinematic, lightweight logistics-fleet background (pure SVG + CSS transforms, no images, no JS per frame).
 *
 * - Three parallax lanes (far / mid / near) of side-profile courier vans, medium cargo trucks and
 *   articulated logistics trucks, all driving left -> right on a seamless loop.
 * - Each lane is ONE wide <svg> holding 3 identical periods; CSS translates it by exactly one period,
 *   so the loop is seamless and runs on the GPU compositor.
 * - Far vehicles are darker/smaller/slower; near ones carry headlight beams and a horizontal motion blur.
 * - Respects prefers-reduced-motion (static scene) and pauses when scrolled off-screen (.fx-paused).
 * - Purely decorative: aria-hidden, pointer-events none.
 */

const GROUND = 84
const HEIGHT = 90

/* Vehicle widths (viewBox units) */
const VAN = 222, MED = 300, LARGE = 504

const LANES = [
  {
    id: 'far',
    cls: 'fx-far',
    period: 1900,
    blur: '0.8 0.8',
    ghost: false,
    items: [
      { t: 'van', x: 100, c: '#223f68' },
      { t: 'large', x: 700, c: '#1b365c' },
      { t: 'med', x: 1450, c: '#25446e' },
    ],
  },
  {
    id: 'mid',
    cls: 'fx-mid',
    period: 2000,
    blur: '0.9 0',
    ghost: true,
    items: [
      { t: 'med', x: 80, c: '#5b7396' },
      { t: 'van', x: 900, c: '#9fb0c6' },
      { t: 'large', x: 1350, c: '#2d4d78' },
    ],
  },
  {
    id: 'near',
    cls: 'fx-near',
    period: 2100,
    blur: '1.3 0',
    ghost: true,
    items: [
      { t: 'large', x: 100, c: '#aebdd1' },
      { t: 'van', x: 1000, c: '#8ea3bd' },
      { t: 'med', x: 1500, c: '#35567f' },
    ],
  },
]

const Wheel = ({ cx }) => (
  <g>
    <path d={`M${cx - 21} 66A21 21 0 0 1 ${cx + 21} 66Z`} fill="#040c17" />
    <circle cx={cx} cy="70" r="17" fill="#030b16" />
    <circle cx={cx} cy="70" r="15.5" fill="none" stroke="#1b2c44" strokeWidth="1" />
    <circle cx={cx} cy="70" r="14" fill="#07121f" />
    <circle cx={cx} cy="70" r="7" fill="#2b4262" />
    <circle cx={cx} cy="70" r="2.6" fill="#0a1626" />
  </g>
)

const Chevrons = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M0 0l10 9-10 9" stroke="#FF8A24" />
    <path d="M12 0l10 9-10 9" stroke="#ffffff" strokeOpacity="0.9" />
  </g>
)

const ribs = (x0, x1, step, y0, y1) => {
  let d = ''
  for (let x = x0; x <= x1; x += step) d += `M${x} ${y0}V${y1}`
  return d
}

function Defs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="fx-sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0.04" />
          <stop offset="1" stopColor="#000" stopOpacity="0.38" />
        </linearGradient>
        <linearGradient id="fx-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a628d" />
          <stop offset="0.6" stopColor="#0d2038" />
          <stop offset="1" stopColor="#FF8A24" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="fx-beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffe0b0" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffe0b0" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="fx-lamp">
          <stop offset="0" stopColor="#fff1d6" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FF8A24" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="fx-shadow">
          <stop offset="0" stopColor="#000" stopOpacity="0.55" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>

        {/* ---------- courier van ---------- */}
        <g id="fx-van">
          <ellipse cx="111" cy="85" rx="108" ry="4.5" fill="url(#fx-shadow)" />
          <path className="fx-beam" d="M216 52 L400 26 L400 80 Z" fill="url(#fx-beam)" />
          <rect x="6" y="6" width="146" height="60" rx="5" fill="var(--v-body)" />
          <path d="M152 22H180Q188 22 194 30L208 46Q214 50 214 58V66H152Z" fill="var(--v-body)" />
          <rect x="6" y="6" width="146" height="60" rx="5" fill="url(#fx-sheen)" />
          <path d="M152 22H180Q188 22 194 30L208 46Q214 50 214 58V66H152Z" fill="url(#fx-sheen)" />
          <path d="M158 27H179Q183 27 186 31L199 46H158Z" fill="url(#fx-glass)" />
          <rect x="6" y="46" width="146" height="5" fill="#FF8A24" opacity="0.92" />
          <Chevrons x={56} y={18} />
          <path d="M8 6H150" stroke="#ffb067" strokeOpacity="0.6" strokeWidth="1.2" />
          <rect x="6" y="64" width="208" height="8" rx="2" fill="var(--v-dark, #0b1626)" />
          <path d="M162 31V64M196 50V64" stroke="#000" strokeOpacity="0.28" strokeWidth="1" />
          <rect x="166" y="48" width="8" height="2.2" rx="1" fill="#0b1626" opacity="0.7" />
          <rect x="196" y="36" width="6" height="9" rx="2.5" fill="#0b1626" />
          <path d="M152 6V66" stroke="#000" strokeOpacity="0.3" strokeWidth="1" />
          <rect x="210" y="60" width="6" height="6" rx="1.5" fill="#cbd5e1" />
          <Wheel cx={44} />
          <Wheel cx={168} />
          <circle cx="213" cy="52" r="9" fill="url(#fx-lamp)" />
          <rect x="210" y="49" width="4" height="6" rx="1.5" fill="#fff3d9" />
          <rect x="4" y="48" width="4" height="10" rx="1" fill="#e5281d" />
        </g>

        {/* ---------- medium cargo truck ---------- */}
        <g id="fx-med">
          <ellipse cx="151" cy="85" rx="146" ry="4.5" fill="url(#fx-shadow)" />
          <path className="fx-beam" d="M296 54 L480 26 L480 82 Z" fill="url(#fx-beam)" />
          <rect x="6" y="4" width="206" height="60" rx="3" fill="var(--v-body)" />
          <path d="M216 20H262Q270 20 276 28L292 46Q296 50 296 58V66H216Z" fill="var(--v-body)" />
          <rect x="6" y="4" width="206" height="60" rx="3" fill="url(#fx-sheen)" />
          <path d="M216 20H262Q270 20 276 28L292 46Q296 50 296 58V66H216Z" fill="url(#fx-sheen)" />
          <path d={ribs(34, 190, 26, 6, 62)} stroke="#000" strokeOpacity="0.14" strokeWidth="1.4" />
          <rect x="6" y="44" width="206" height="5" fill="#FF8A24" opacity="0.92" />
          <Chevrons x={92} y={16} s={1.1} />
          <path d="M222 25H261Q265 25 268 29L282 46H222Z" fill="url(#fx-glass)" />
          <path d="M8 4H210" stroke="#ffb067" strokeOpacity="0.6" strokeWidth="1.2" />
          <rect x="6" y="64" width="290" height="8" rx="2" fill="var(--v-dark, #0b1626)" />
          <path d="M226 25V64M262 50V64" stroke="#000" strokeOpacity="0.28" strokeWidth="1" />
          <rect x="230" y="48" width="8" height="2.2" rx="1" fill="#0b1626" opacity="0.7" />
          <rect x="268" y="34" width="6" height="10" rx="2.5" fill="#0b1626" />
          <path d="M214 4V66" stroke="#000" strokeOpacity="0.3" strokeWidth="1" />
          <rect x="291" y="60" width="6" height="6" rx="1.5" fill="#cbd5e1" />
          <Wheel cx={58} />
          <Wheel cx={92} />
          <Wheel cx={258} />
          <circle cx="294" cy="52" r="9" fill="url(#fx-lamp)" />
          <rect x="291" y="49" width="4" height="6" rx="1.5" fill="#fff3d9" />
          <rect x="4" y="48" width="4" height="10" rx="1" fill="#e5281d" />
        </g>

        {/* ---------- large logistics truck (tractor + trailer) ---------- */}
        <g id="fx-large">
          <ellipse cx="252" cy="85" rx="248" ry="4.5" fill="url(#fx-shadow)" />
          <path className="fx-beam" d="M500 54 L690 24 L690 82 Z" fill="url(#fx-beam)" />
          <rect x="6" y="2" width="362" height="62" rx="3" fill="var(--v-body)" />
          <rect x="368" y="52" width="18" height="12" fill="#07121f" />
          <path d="M386 22H470Q478 22 482 30L494 56Q496 60 496 64V68H386Z" fill="var(--v-body)" />
          <rect x="6" y="2" width="362" height="62" rx="3" fill="url(#fx-sheen)" />
          <path d="M386 22H470Q478 22 482 30L494 56Q496 60 496 64V68H386Z" fill="url(#fx-sheen)" />
          <path d={ribs(36, 346, 30, 4, 62)} stroke="#000" strokeOpacity="0.14" strokeWidth="1.4" />
          <rect x="6" y="44" width="362" height="6" fill="#FF8A24" opacity="0.92" />
          <Chevrons x={150} y={12} s={1.35} />
          <path d="M392 28H468Q472 28 474 32L482 50H392Z" fill="url(#fx-glass)" />
          <path d="M8 2H366" stroke="#ffb067" strokeOpacity="0.6" strokeWidth="1.2" />
          <rect x="6" y="64" width="490" height="8" rx="2" fill="var(--v-dark, #0b1626)" />
          <path d="M398 29V68M440 52V68" stroke="#000" strokeOpacity="0.28" strokeWidth="1" />
          <rect x="402" y="52" width="9" height="2.4" rx="1" fill="#0b1626" opacity="0.7" />
          <rect x="478" y="34" width="7" height="12" rx="3" fill="#0b1626" />
          <path d="M6 20H368" stroke="#000" strokeOpacity="0.12" strokeWidth="1" />
          <rect x="489" y="62" width="8" height="6" rx="1.5" fill="#cbd5e1" />
          <Wheel cx={288} />
          <Wheel cx={324} />
          <Wheel cx={414} />
          <Wheel cx={462} />
          <circle cx="494" cy="52" r="9" fill="url(#fx-lamp)" />
          <rect x="491" y="49" width="4" height="6" rx="1.5" fill="#fff3d9" />
          <rect x="4" y="46" width="4" height="11" rx="1" fill="#e5281d" />
        </g>
      </defs>
    </svg>
  )
}

function Lane({ lane }) {
  const { cls, period, items } = lane
  const total = period * 3
  return (
    <svg
      className={`fx-lane ${cls}`}
      viewBox={`0 0 ${total} ${HEIGHT}`}
      style={{ width: `calc(var(--lane-h) * ${(total / HEIGHT).toFixed(4)})` }}
      preserveAspectRatio="xMinYMax meet"
      aria-hidden="true"
      focusable="false"
    >
      <g>
        {[0, 1, 2].flatMap((k) =>
          items.map((it, i) => (
            <g key={`${k}-${i}`} transform={`translate(${period * k + it.x} 0)`} style={{ '--v-body': it.c }}>
              <use href={`#fx-${it.t}`} />
            </g>
          )),
        )}
      </g>
    </svg>
  )
}

export default function FleetScene() {
  return (
    <div className="fx-scene pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden" aria-hidden="true">
      <Defs />
      <div className="fx-glow" />
      {/* distant hills for depth */}
      <svg className="absolute inset-x-0 bottom-[46%] h-[26%] w-full" viewBox="0 0 1200 120" preserveAspectRatio="none" focusable="false">
        <path d="M0 120V70C90 40 170 52 260 66S430 30 540 52 730 84 840 56 1030 28 1200 62V120Z" fill="#0b2a52" opacity="0.7" />
        <path d="M0 120V92C130 70 240 96 380 82S640 60 760 84 1040 70 1200 90V120Z" fill="#082347" opacity="0.9" />
      </svg>
      <div className="fx-road" />
      <Lane lane={LANES[0]} />
      <div className="fx-dash fx-dash-far" />
      <Lane lane={LANES[1]} />
      <Lane lane={LANES[2]} />
      <div className="fx-dash fx-dash-near" />
      <div className="fx-fade" />
    </div>
  )
}
