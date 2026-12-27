import Label from './Label'

function Polaroid({
  src,
  alt,
  caption,
  tilt = 'rotate-3',
  ratio = 'aspect-[4/5]',
  className = '',
  lazy = false,
}) {
  return (
    <figure className={`group ${className}`}>
      <img
        src={src}
        alt={alt}
        width="683"
        height="1024"
        loading={lazy ? 'lazy' : undefined}
        className={`${ratio} ${tilt} w-full rounded-xl border border-line object-cover object-top shadow-2xl shadow-black/30 transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:rotate-0`}
      />
      {caption && (
        <Label as="figcaption" size="xs" className="mt-5 text-center">
          {caption}
        </Label>
      )}
    </figure>
  )
}

export default Polaroid
