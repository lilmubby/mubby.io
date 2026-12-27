function StackLine({ items, className = '' }) {
  return (
    <p className={`font-mono text-xs leading-relaxed text-muted ${className}`}>
      {items.join(' / ')}
    </p>
  )
}

export default StackLine
