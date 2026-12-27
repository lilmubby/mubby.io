import Icon from './Icon'

const variants = {
  solid: 'btn-solid',
  ghost: 'btn-ghost',
}

function Button({ href, variant = 'solid', icon, external = false, children }) {
  const target = external ? { target: '_blank', rel: 'noreferrer' } : {}

  return (
    <a href={href} className={variants[variant]} {...target}>
      {children}
      {icon && <Icon name={icon} className="h-3 w-3" />}
    </a>
  )
}

export default Button
