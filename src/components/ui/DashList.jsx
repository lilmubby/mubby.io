function DashList({ items, className = '' }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="relative pl-5 leading-relaxed">
          <span
            className="absolute left-0 top-[0.7em] h-px w-2.5 bg-accent"
            aria-hidden="true"
          ></span>
          {item}
        </li>
      ))}
    </ul>
  )
}

export default DashList
