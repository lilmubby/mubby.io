import { useEffect, useState } from 'react';

// Each link gets its own colour, shown while its section is on screen.
const links = [
  { label: 'About', href: '#about', color: '#ff7057' },
  { label: 'Experience', href: '#work', color: '#f5a524' },
  { label: 'Skills', href: '#skills', color: '#3ecf8e' },
  { label: 'Education', href: '#education', color: '#4c9aff' },
  { label: 'Projects', href: '#projects', color: '#a78bfa' },
  { label: 'Contact', href: '#contact', color: '#f472b6' },
];

// Sections without their own nav link light up the link they belong with.
const belongsTo = { volunteering: 'work', practice: 'projects' };

// Tracks which section is under the header as the page scrolls.
function useActiveSection() {
  const [active, setActive] = useState('');

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main > section[id]'));
    let frame = 0;

    const update = () => {
      frame = 0;
      let current = '';
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 120) current = section.id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom && sections.length) current = sections[sections.length - 1].id;
      setActive(belongsTo[current] || current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return active;
}

function Navbar({ open, onNavigate }) {
  const active = useActiveSection();

  return (
    <nav
      id="site-nav"
      aria-label="Main"
      className={`${open ? 'block' : 'hidden'} absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-paper
      md:static md:block md:h-auto md:overflow-visible md:bg-transparent`}
    >
      <ul className="shell flex flex-col py-6 md:w-auto md:flex-row md:items-center md:gap-6 md:p-0 lg:gap-8">
        {links.map((link) => {
          const isActive = active === link.href.slice(1);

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
                <span className={isActive ? 'max-md:text-[var(--link-color)]' : undefined}>{link.label}</span>
                <span
                  className={`absolute inset-x-0 -bottom-[23px] hidden h-0.5 origin-left transition-transform duration-300 ease-out md:block
                  ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                  style={{ backgroundColor: link.color }}
                  aria-hidden="true"
                ></span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  )
}

export default Navbar;
