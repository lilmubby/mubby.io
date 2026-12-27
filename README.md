# Mubby.io

Personal portfolio of Mubarak Yahaya. A single-page site built with Astro, TypeScript and Tailwind CSS.

The page is rendered to plain HTML at build time. The only JavaScript sent to the browser is a small script for the mobile menu and the active link in the header.

## Running it

Needs Node 22.23.4 or newer (`nvm use` picks it up from `.nvmrc`).

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check, then build into dist/
npm run preview  # serve the production build locally
npm run lint     # check the code with ESLint
npm run format   # format the code with Prettier
```

## Editing content

All the text on the site lives in `src/data/`. To add a job, a project or a skill, edit the matching file there; the components only render what they are given. The shape of each entry is described in `src/types.ts`, so a missing or misspelt field fails the build instead of reaching the page.

| File              | What it holds                                                |
| ----------------- | ------------------------------------------------------------ |
| `hero.ts`         | Name, role, status line and intro paragraph                  |
| `about.ts`        | About paragraphs, interest tags and the depth diagram layers |
| `experience.ts`   | Paid roles, each with result / how pairs                     |
| `volunteering.ts` | Volunteer roles                                              |
| `skills.ts`       | Skill groups                                                 |
| `education.ts`    | Schools and qualifications                                   |
| `projects.ts`     | Side projects                                                |
| `practice.ts`     | Algorithm and fundamentals practice                          |
| `links.ts`        | Email, résumé link and social profiles                       |
| `navigation.ts`   | Header links and their active colours                        |

## Project structure

```
src/
├── pages/index.astro     the page: lists the sections in order
├── layouts/              BaseLayout: <head>, fonts, header and footer
├── components/
│   ├── layout/           Header, Navbar, Footer
│   ├── sections/         one component per page section
│   └── ui/               small shared pieces (Section, Label, Icon, ArrowLink, ...)
├── data/                 content
├── lib/icons.ts          the SVG paths behind the Icon component
├── scripts/              browser code: mobile menu, active section
├── styles/global.css     design tokens, base styles, shared classes
└── types.ts              types for the content in data/
```

## Design notes

- Colours are CSS variables in `src/styles/global.css` and switch automatically with the system light or dark setting. Tailwind reads them through `tailwind.config.cjs`.
- Tailwind runs through PostCSS (`postcss.config.cjs`), so there is no Astro integration to configure.
- Fonts (Bricolage Grotesque, Instrument Sans, JetBrains Mono) are bundled with the site through Fontsource; nothing is loaded from a third party.
- Icons are inline SVGs drawn by `src/components/ui/Icon.astro`. Brand logos come from Simple Icons (CC0).
- The header highlights the section currently on screen. Sections without their own link map to a neighbour in `navigation.ts`.
