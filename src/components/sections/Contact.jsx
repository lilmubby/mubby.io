import Icon from '../ui/Icon'
import IconButton from '../ui/IconButton'
import Label from '../ui/Label'
import Section from '../ui/Section'
import StatusDot from '../ui/StatusDot'
import { email, resume, socials } from '../../data/links'

const links = [...socials, { name: 'Résumé', icon: 'file', link: resume }]

function Contact() {
  return (
    <Section id="contact">
      <div className="rounded-3xl border border-line bg-surface p-7 sm:p-10 md:p-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Label tone="accent">Contact</Label>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-1.5 font-mono text-xs text-muted">
            <StatusDot />
            Taking orders
          </p>
        </div>

        <h2 className="mt-10 font-display text-5xl font-semibold leading-[0.95] tracking-tight sm:text-7xl md:mt-16 lg:text-8xl">
          The kitchen's <span className="text-accent">open.</span>
        </h2>

        <div className="mt-12 grid gap-10 border-t border-line pt-8 md:mt-16 md:grid-cols-2 md:items-end md:gap-16">
          <div>
            <p className="max-w-sm text-lg leading-relaxed text-muted">
              If you have a problem worth solving, I'd like to hear about it.
            </p>
            <a
              href={`mailto:${email}`}
              className="group mt-5 inline-flex max-w-full items-baseline gap-2.5 font-display text-xl font-medium tracking-tight transition-colors duration-200 hover:text-accent sm:text-2xl"
            >
              <span className="link break-all">{email}</span>
              <Icon
                name="arrow-right"
                className="h-[0.6em] w-[0.6em] -rotate-45 text-accent transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

          <ul className="flex flex-wrap gap-3 md:justify-end">
            {links.map((item) => (
              <li key={item.name}>
                <IconButton href={item.link} icon={item.icon} label={item.name} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

export default Contact
