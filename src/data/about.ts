import type { Layer, TextPart } from '../types'

// The About text. A plain string is normal text; { strong: '...' } is emphasised.
export const paragraphs: TextPart[][] = [
  [
    'I like problems. Not the quick fix, the actual problem. I keep asking why ',
    { strong: 'until I reach the root' },
    ", because that's usually where the simple answer is hiding.",
  ],
  [
    "The same habit has pulled me down the stack. I started at the surface with markup and styles, moved to the API behind the interface, then to the service behind that. Whatever I'm building, I want to understand it down to the lowest part.",
  ],
  [
    "What comes back up should be simple. My test is to hand it to someone who has never thought about how software works. If they can use it without asking, it's done. ",
    { strong: 'Simple is harder than clever' },
    ', and worth it.',
  ],
  [
    "The next layer down is systems: operating systems, distributed systems, the cloud. I don't just want to build on them. I want to help build them.",
  ],
]

export const interests: string[] = [
  'Operating systems',
  'Distributed systems',
  'Cloud',
  'Golang · Java · C · TypeScript',
  'Readable code',
  'Games',
]

// How far down the stack I've gone, top to bottom.
export const layers: Layer[] = [
  { name: 'Markup & styles', state: 'done' },
  { name: 'JavaScript & TypeScript', state: 'done' },
  { name: 'Interfaces', state: 'done' },
  { name: 'APIs', state: 'done' },
  { name: 'Services & data', state: 'here' },
  { name: 'How it really works', state: 'next' },
  { name: 'Infrastructure', state: 'next' },
  { name: 'Operating systems', state: 'next' },
]
