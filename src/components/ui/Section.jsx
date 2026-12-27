function Section({ id, tone = 'paper', className = '', children }) {
  return (
    <section id={id} className={`border-t border-line ${tone === 'surface' ? 'bg-surface' : ''}`}>
      <div className={`shell py-16 md:py-24 ${className}`}>{children}</div>
    </section>
  )
}

export default Section
