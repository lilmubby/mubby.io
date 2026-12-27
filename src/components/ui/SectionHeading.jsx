import Label from './Label'

const sizes = {
  md: 'section-title',
  lg: 'font-display text-4xl font-semibold leading-[1.02] tracking-tight sm:text-5xl md:text-7xl',
}

function SectionHeading({ eyebrow, title, size = 'md', children }) {
  const lines = Array.isArray(title) ? title : [title]

  return (
    <div>
      <Label tone="accent">{eyebrow}</Label>
      <h2 className={`mt-4 ${sizes[size]}`}>
        {lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h2>
      {children && <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{children}</p>}
    </div>
  )
}

export default SectionHeading
