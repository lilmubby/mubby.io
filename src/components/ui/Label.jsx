const tones = {
  muted: 'text-muted',
  accent: 'text-accent',
  inherit: '',
}

const sizes = {
  sm: 'text-xs',
  xs: 'text-[0.65rem]',
}

function Label({ as: Tag = 'p', tone = 'muted', size = 'sm', className = '', children, ...rest }) {
  return (
    <Tag
      className={`font-mono uppercase tracking-[0.18em] ${sizes[size]} ${tones[tone]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export default Label
