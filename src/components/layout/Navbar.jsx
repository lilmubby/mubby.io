import useActiveSection from '../../hooks/useActiveSection'
import { navLinks as links } from '../../data/navigation'

function Navbar({ open, onNavigate }) {
  const active = useActiveSection()

  return (
    <nav
      id="site-nav"
      aria-label="Main"
      className={`${open ? 'block' : 'hidden'} absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-paper
      md:static md:block md:h-auto md:overflow-visible md:bg-transparent`}
    >
      <ul className="shell flex flex-col py-6 md:w-auto md:flex-row md:items-center md:gap-6 md:p-0 lg:gap-8">
        {links.map((link) => {
          const isActive = active === link.href.slice(1)

          return (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={onNavigate}
                aria-current={isActive ? 'location' : undefined}
                style={{ '--link-color': link.color }}
                className={`relative block border-b border-line py-5 font-display text-3xl font-semibold tracking-tight transition-colors duration-200 hover:text-accent
                md:border-0 md:py-0 md:font-sans md:text-sm md:font-medium md:tracking-normal md:hover:text-ink
                ${isActive ? 'md:text-ink' : 'md:text-muted'}`}
              >
                <span className={isActive ? 'max-md:text-[var(--link-color)]' : undefined}>
                  {link.label}
                </span>
                <span
                  className={`absolute inset-x-0 -bottom-[23px] hidden h-0.5 origin-left transition-transform duration-300 ease-out md:block
                  ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                  style={{ backgroundColor: link.color }}
                  aria-hidden="true"
                ></span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default Navbar
