const sizes = {
  md: 'text-2xl md:text-3xl',
  lg: 'text-3xl md:text-4xl',
}

function EntryHeader({ title, subtitle, period, size = 'md' }) {
  return (
    <header className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between md:gap-8">
      <div>
        <h3 className={`font-display font-semibold tracking-tight ${sizes[size]}`}>{title}</h3>
        {subtitle && <p className="mt-2 text-lg text-muted">{subtitle}</p>}
      </div>
      {period && <p className="shrink-0 font-mono text-xs text-muted">{period}</p>}
    </header>
  )
}

export default EntryHeader
