import ArrowLink from '../ui/ArrowLink'
import { drills } from '../../data/practice'

function Practice() {
  return (
    <section id="practice" className="border-t border-line bg-surface">
      <div className="shell py-16 md:py-24">
        <p className="eyebrow">Practice</p>
        <h2 className="section-title mt-4">Sharpening the knives.</h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          Not products. This is where I practise: the fundamentals, worked through by hand until
          they stick.
        </p>

        <ul className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-8">
          {drills.map((drill) => (
            <li key={drill.name} className="flex flex-col border-t border-ink pt-5">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                {drill.label}
              </p>
              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight">
                {drill.name}
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{drill.blurb}</p>
              <ArrowLink href={drill.link} className="mt-auto pt-6">
                {drill.cta}
              </ArrowLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Practice
