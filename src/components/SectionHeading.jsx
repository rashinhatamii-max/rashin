export default function SectionHeading({
  eyebrow,
  title,
  text,
  align = 'center',
  light = false,
  className = '',
  children,
}) {
  return (
    <div
      className={`section-head ${align === 'left' ? 'section-head--left' : ''} ${className}`.trim()}
    >
      {eyebrow && (
        <span className={`eyebrow ${light ? 'eyebrow--light' : ''}`}>{eyebrow}</span>
      )}
      {title && <h2>{title}</h2>}
      {text && <p>{text}</p>}
      {children}
    </div>
  )
}
