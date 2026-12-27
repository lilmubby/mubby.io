import Icon from './Icon'

// A text link with a small diagonal arrow that nudges on hover. Opens in a new tab.
function ArrowLink({ href, children, className = '' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`group/link inline-flex items-center gap-1.5 text-sm font-semibold ${className}`}
    >
      <span className="link">{children}</span>
      <Icon
        name="arrow-right"
        className="h-3 w-3 -rotate-45 text-accent transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
      />
    </a>
  )
}

export default ArrowLink
