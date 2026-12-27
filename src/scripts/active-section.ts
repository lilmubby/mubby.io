import { sectionAliases } from '../data/navigation'

// Marks the nav link for the section currently under the header with aria-current,
// which the link styles pick up.
export function initActiveSection(): void {
  const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section[id]'))
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'))
  if (!sections.length || !links.length) return

  let frame = 0
  let active = ''

  const update = () => {
    frame = 0

    // The last section whose top has passed the header is the one being read.
    let current = ''
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 120) current = section.id
    }

    // The final section is shorter than the screen, so its top never gets there.
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
    if (atBottom) current = sections[sections.length - 1].id

    const next = sectionAliases[current] ?? current
    if (next === active) return
    active = next

    for (const link of links) {
      if (link.hash.slice(1) === active) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    }
  }

  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update)
  }

  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
}
