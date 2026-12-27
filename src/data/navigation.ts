import type { NavLink } from '../types'

// Each link gets its own colour, shown while its section is on screen.
export const navLinks: NavLink[] = [
  { label: 'About', href: '#about', color: '#ff7057' },
  { label: 'Experience', href: '#work', color: '#f5a524' },
  { label: 'Skills', href: '#skills', color: '#3ecf8e' },
  { label: 'Education', href: '#education', color: '#4c9aff' },
  { label: 'Projects', href: '#projects', color: '#a78bfa' },
  { label: 'Contact', href: '#contact', color: '#f472b6' },
]

// Sections without their own nav link light up the link they belong with.
export const sectionAliases: Record<string, string> = { volunteering: 'work', practice: 'projects' }
