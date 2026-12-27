import { socials } from "./links";

const leetcode = socials.find((social) => social.name === 'LeetCode');

const drills = [
  {
    label: 'C',
    name: 'Sorting algorithms',
    blurb:
      'Bubble, insertion, selection, quick and merge sort written from scratch, for a data structures course at the University of Lagos.',
    link: 'https://github.com/lilmubby/dsa-sorting-algo',
    cta: 'Source',
  },
  {
    label: 'JavaScript',
    name: 'Problem-solving patterns',
    blurb:
      'Frequency counters, multiple pointers, sliding window, recursion, divide and conquer, and linear and binary search, worked through one problem at a time.',
    link: 'https://github.com/lilmubby/my_dsa',
    cta: 'Source',
  },
  leetcode && {
    label: 'LeetCode',
    name: 'Daily reps',
    blurb: 'Where I keep practising, one problem at a time.',
    link: leetcode.link,
    cta: 'Profile',
  },
].filter(Boolean);

function Practice() {
  return (
    <section id="practice" className="border-t border-line bg-surface">
      <div className="shell py-16 md:py-24">
        <p className="eyebrow">Practice</p>
        <h2 className="section-title mt-4">Sharpening the knives.</h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          Not products. This is where I practise: the fundamentals, worked
          through by hand until they stick.
        </p>

        <ul className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-8">
          {drills.map((drill) => (
            <li key={drill.name} className="flex flex-col border-t border-ink pt-5">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{drill.label}</p>
              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight">{drill.name}</h3>
              <p className="mt-3 leading-relaxed text-muted">{drill.blurb}</p>
              <a
                href={drill.link}
                target="_blank"
                rel="noreferrer"
                className="group/link mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold"
              >
                <span className="link">{drill.cta}</span>
                <i
                  className="fa-solid fa-arrow-right -rotate-45 text-xs text-accent transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  aria-hidden="true"
                ></i>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Practice;
