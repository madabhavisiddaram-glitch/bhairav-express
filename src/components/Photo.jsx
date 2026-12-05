import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { IMAGES, imageSrcSet, imageUrl } from '../config/images'

/** Responsive, lazy-loaded image with a branded fallback if the photo cannot load. */
export function Img({ name, alt, sizes = '100vw', priority = false, className = '' }) {
  const [failed, setFailed] = useState(false)
  const meta = IMAGES[name]
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt ?? meta.alt}
        className={`h-full w-full bg-gradient-to-br from-navy-700 via-navy-800 to-navy-950 ${className}`}
      />
    )
  }
  return (
    <img
      src={imageUrl(name, 1200)}
      srcSet={imageSrcSet(name)}
      sizes={sizes}
      alt={alt ?? meta.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  )
}

/**
 * Framed photograph with a wipe-in reveal and subtle scroll parallax.
 * `aspect` is a Tailwind aspect class so cropping stays consistent across breakpoints.
 */
export default function Photo({
  name,
  alt,
  sizes,
  priority = false,
  aspect = 'aspect-[4/3]',
  parallax = true,
  className = '',
}) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden bg-navy-100 ${aspect} ${className}`}
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div style={parallax ? { y, scale: 1.14 } : undefined} className="h-full w-full">
        <Img name={name} alt={alt} sizes={sizes} priority={priority} />
      </motion.div>
    </motion.div>
  )
}
