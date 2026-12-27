import type { IconName } from './lib/icons'

/** A run of About text: plain strings, or { strong } for emphasis. */
export type TextPart = string | { strong: string }

export type LayerState = 'done' | 'here' | 'next'

export interface Layer {
  name: string
  state: LayerState
}

export interface Hero {
  name: string
  role: string
  status: string
  description: string
}

export interface School {
  award: string
  school: string
  period: string
  current?: boolean
  note?: string
}

export interface Achievement {
  result: string
  how: string
}

export interface Role {
  company: string
  title: string
  period: string
  stack: string[]
  points: Achievement[]
}

export interface VolunteerRole {
  org: string
  title: string
  period?: string
  points: string[]
  takeaway?: string
}

export interface SkillGroup {
  title: string
  items: string[]
}

export interface Project {
  name: string
  kind: string
  blurb: string
  stack: string[]
  github: string
  live?: string
}

export interface Drill {
  label: string
  name: string
  blurb: string
  link: string
  cta: string
}

export interface Social {
  name: string
  icon: IconName
  link: string
  handle: string
}

export interface NavLink {
  label: string
  href: string
  color: string
}
