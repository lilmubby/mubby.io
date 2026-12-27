function Ordinal({ index, className = '' }) {
  return (
    <span className={`font-mono text-xs ${className}`} aria-hidden="true">
      {String(index + 1).padStart(2, '0')}
    </span>
  )
}

export default Ordinal
