// The mobile menu: opens full-screen, locks the page behind it, and closes on navigation.
export function initMenu(): void {
  const toggle = document.querySelector<HTMLButtonElement>('#menu-toggle')
  const nav = document.querySelector<HTMLElement>('#site-nav')
  if (!toggle || !nav) return

  const desktop = window.matchMedia('(min-width: 768px)')

  const setOpen = (open: boolean) => {
    nav.toggleAttribute('data-open', open)
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
    document.body.style.overflow = open ? 'hidden' : ''
  }

  toggle.addEventListener('click', () => setOpen(!nav.hasAttribute('data-open')))

  // Following a link closes the menu.
  nav.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a')) setOpen(false)
  })

  // Growing to the desktop layout closes it too, so the page is never left locked.
  desktop.addEventListener('change', () => desktop.matches && setOpen(false))
}
