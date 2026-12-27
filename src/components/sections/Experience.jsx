import { experience as roles } from '../../data/experience'

// Pull the figures out of a sentence so they can be set in the accent colour.
function withFigures(text) {
  return text.split(/(\d+\+?%?)/).map((part, index) =>
    index % 2 ? (
      <span key={index} className="text-accent">
        {part}
      </span>
    ) : (
      part
    ),
  )
}

function Experience() {
  return (
    <section id="work" className="border-t border-line bg-surface">
      <div className="shell py-16 md:py-24">
        <p className="eyebrow">Experience</p>
        <h2 className="section-title mt-4">
          <span className="block">What I cooked,</span>
          <span className="block">and how it tasted.</span>
        </h2>

        <ol className="mt-12 md:mt-16">
          {roles.map((role) => (
            <li key={role.company} className="snap-start border-t border-ink py-10 md:py-14">
              <header className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between md:gap-8">
                <div>
                  <h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
                    {role.company}
                  </h3>
                  <p className="mt-2 text-lg text-muted">{role.title}</p>
                </div>
                <p className="shrink-0 font-mono text-xs text-muted">{role.period}</p>
              </header>

              <div className="mt-10">
                <div className="hidden grid-cols-[5fr_6fr] gap-10 pb-3 font-mono text-xs uppercase tracking-[0.18em] text-muted md:grid">
                  <span>Result</span>
                  <span>How</span>
                </div>

                <ul>
                  {role.points.map((point) => (
                    <li
                      key={point.result}
                      className="grid gap-2 border-t border-line py-5 md:grid-cols-[5fr_6fr] md:gap-10"
                    >
                      <p className="text-lg font-medium leading-snug">
                        {withFigures(point.result)}
                      </p>
                      <p className="leading-relaxed text-muted">{point.how}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 font-mono text-xs leading-relaxed text-muted">
                {role.stack.join(' / ')}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Experience
