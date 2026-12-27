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
      <i
        className="fa-solid fa-arrow-right -rotate-45 text-xs text-accent transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
        aria-hidden="true"
      ></i>
    </a>
  )
}

export default ArrowLink;
