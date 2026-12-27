const roles = [
  {
    org: 'Young People in Tech',
    title: 'Volunteer, Frontend',
    points: [
      'Built frontend features alongside other volunteers.',
      'Coordinated tasks so the work kept moving.',
      'Reviewed pull requests.',
    ],
    takeaway:
      "Write it so that someone who isn't an engineer can read it and still tell you what it does.",
  },
  {
    org: 'My Health Integral',
    title: 'Volunteer, Frontend Lead',
    period: 'Sep 2024 — Dec 2025',
    points: [
      'Led the frontend of a health tech website built for several kinds of users.',
      'Built the interface, including the waitlist ahead of launch.',
      'Reviewed code and fixed bugs with the team.',
    ],
  },
];

function Volunteering() {
  return (
    <section id="volunteering" className="border-t border-line">
      <div className="shell py-16 md:py-24">
        <p className="eyebrow">Volunteering</p>
        <h2 className="section-title mt-4">On the house.</h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          Work I took on because it mattered, not because it paid.
        </p>

        <ul className="mt-12 grid gap-12 md:mt-16 md:grid-cols-2 md:gap-16">
          {roles.map((role) => (
            <li key={role.org} className="flex flex-col border-t border-line pt-6">
              <div className="flex items-baseline justify-between gap-6">
                <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">{role.org}</h3>
                {role.period && (
                  <p className="shrink-0 font-mono text-xs text-muted">{role.period}</p>
                )}
              </div>
              <p className="mt-2 text-lg text-muted">{role.title}</p>

              <ul className="mt-6 space-y-3">
                {role.points.map((point) => (
                  <li key={point} className="relative pl-5 leading-relaxed">
                    <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-accent" aria-hidden="true"></span>
                    {point}
                  </li>
                ))}
              </ul>

              {role.takeaway && (
                <figure className="mt-auto pt-8">
                  <figcaption className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                    What stuck
                  </figcaption>
                  <blockquote className="mt-3 font-display text-xl font-medium leading-snug tracking-tight">
                    {role.takeaway}
                  </blockquote>
                </figure>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Volunteering;
