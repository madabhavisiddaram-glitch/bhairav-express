import Reveal from './Reveal'

export default function SectionHeading({ id, eyebrow, title, text, light = false, center = false, as: Tag = 'h2', className = '' }) {
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      <p className={`eyebrow ${light ? 'eyebrow-light' : ''} ${center ? 'justify-center' : ''}`}>{eyebrow}</p>
      <Tag id={id} className={`h-section mt-4 ${light ? '!text-white' : ''}`}>{title}</Tag>
      {text && <p className={`mt-5 text-lg leading-relaxed ${light ? 'text-white/75' : 'text-ink/75'}`}>{text}</p>}
    </Reveal>
  )
}
