export default function SectionHeading({ title, text, align = 'left', light = false }) {
  return (
    <div data-reveal className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <h2 className={`text-3xl sm:text-4xl ${light ? 'text-white' : 'text-ks-navy'}`}>{title}</h2>
      {text && <p className={`mt-4 text-lg leading-relaxed ${light ? 'text-white/75' : 'text-ks-navy/70'}`}>{text}</p>}
    </div>
  )
}
