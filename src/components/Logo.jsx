/** Bhairav Express emblem (transparent PNG) + wordmark. */
export default function Logo({ variant = 'light', className = '' }) {
  const onDark = variant === 'dark'
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src="/images/bhairav-logo-128.png"
        width="56"
        height="56"
        alt=""
        decoding="async"
        className="h-14 w-14 shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
      />
      <span className="flex flex-col leading-none">
        <span className={`text-[1.15rem] font-extrabold tracking-[0.06em] ${onDark ? 'text-white' : 'text-navy'}`}>
          BHAIRAV
        </span>
        <span className={`mt-1 text-[0.62rem] font-bold tracking-[0.42em] ${onDark ? 'text-orange' : 'text-orange-700'}`}>
          EXPRESS
        </span>
      </span>
    </span>
  )
}
