import Icon from './Icon'

function IconButton({ href, icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className="grid h-12 w-12 place-items-center rounded-full border border-line text-lg text-muted transition-colors duration-200 hover:border-ink hover:text-ink"
    >
      <Icon name={icon} />
    </a>
  )
}

export default IconButton
