# mubby.io

Personal portfolio of Mubarak Yahaya. A single-page site built with React, Vite and Tailwind CSS.

## Running it

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build into dist/
npm run preview  # serve the production build locally
npm run lint     # check the code with ESLint
npm run format   # format the code with Prettier
```

## Editing content

All the text on the site lives in `src/data/`. To add a job, a project or a skill, edit the matching file there; the components only render what they are given.

| File | What it holds |
| --- | --- |
| `hero.js` | Name, role, status line and intro paragraph |
| `about.js` | About paragraphs, interest tags and the depth diagram layers |
| `experience.js` | Paid roles, each with result / how pairs |
| `volunteering.js` | Volunteer roles |
| `skills.js` | Skill groups |
| `education.js` | Schools and qualifications |
| `projects.js` | Side projects |
| `practice.js` | Algorithm and fundamentals practice |
| `links.js` | Email, résumé link and social profiles |
| `navigation.js` | Header links and their active colours |

## Project structure

```
src/
├── data/                 content (no JSX)
├── hooks/                useActiveSection: tracks the section on screen
├── components/
│   ├── layout/           Header, Navbar, Main, Footer
│   ├── sections/         one component per page section
│   └── ui/               small shared pieces (Icon, ArrowLink)
├── index.css             design tokens, base styles, shared classes
├── App.jsx
└── main.jsx
```

## Design notes

- Colours are CSS variables in `src/index.css` and switch automatically with the system light or dark setting. Tailwind reads them through `tailwind.config.cjs`.
- Fonts (Bricolage Grotesque, Instrument Sans, JetBrains Mono) are bundled with the site through Fontsource; nothing is loaded from a third party.
- Icons are inline SVGs in `src/components/ui/Icon.jsx`. Brand logos come from Simple Icons (CC0).
- The header highlights the section currently on screen. Sections without their own link map to a neighbour in `navigation.js`.
