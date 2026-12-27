import { useEffect, useState } from 'react'
import Navbar from './Navbar'
import Icon from '../ui/Icon'

function Header() {
  const [open, setOpen] = useState(false)

  // While the full-screen mobile menu is open, keep the page behind it from scrolling,
  // and close the menu if the window grows to the desktop layout.
  useEffect(() => {
    if (!open) return

    const desktop = window.matchMedia('(min-width: 768px)')
    const close = () => desktop.matches && setOpen(false)

    document.body.style.overflow = 'hidden'
    desktop.addEventListener('change', close)

    return () => {
      document.body.style.overflow = ''
      desktop.removeEventListener('change', close)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur">
      <div className="shell flex h-16 items-center justify-between">
        <a href="#top" className="font-mono text-sm font-medium tracking-tight">
          <span className="text-accent">&lt;</span>mubby.io
          <span className="text-accent"> /&gt;</span>
        </a>

        <Navbar open={open} onNavigate={() => setOpen(false)} />

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="-mr-2 grid h-10 w-10 place-items-center text-lg md:hidden"
        >
          <Icon name={open ? 'close' : 'menu'} className="h-5 w-5" />
        </button>
      </div>
    </header>
  )
}

export default Header
