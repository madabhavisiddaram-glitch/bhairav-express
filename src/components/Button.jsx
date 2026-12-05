import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const VARIANTS = {
  // orange background + navy text keeps AA contrast (white on orange would not)
  primary: 'bg-orange text-navy hover:bg-white hover:shadow-lift',
  navy: 'bg-navy text-white hover:bg-orange hover:text-navy hover:shadow-lift',
  outline: 'border-2 border-white/70 text-white hover:border-orange hover:bg-orange hover:text-navy',
  outlineNavy: 'border-2 border-navy text-navy hover:bg-navy hover:text-white',
}

/**
 * Polymorphic button: <Link> for internal routes (`to`), <a> for external/tel/mailto (`href`),
 * <button> otherwise.
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  arrow = true,
  icon: Icon,
  children,
  className = '',
  ...rest
}) {
  const cls = `group inline-flex items-center justify-center gap-2.5 rounded-sm px-7 py-4 text-sm font-extrabold tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60 ${VARIANTS[variant]} ${className}`
  const content = (
    <>
      {Icon && <Icon size={18} aria-hidden="true" />}
      <span>{children}</span>
      {arrow && <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />}
    </>
  )
  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{content}</a>
  return <button className={cls} {...rest}>{content}</button>
}
