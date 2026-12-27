const schools = [
  {
    award: 'PGD, Computer Science',
    school: 'University of Lagos, Lagos, Nigeria',
    period: 'In progress · 2027',
    current: true,
  },
  {
    award: 'B. Agriculture, Agricultural Economics',
    school: 'University of Ilorin, Kwara, Nigeria',
    period: '2022',
  },
];

function Education() {
  return (
    <section id="education" className="border-t border-line bg-surface">
      <div className="shell grid gap-10 py-16 md:grid-cols-[1fr_2fr] md:gap-16 md:py-24">
        <div>
          <p className="eyebrow">Education</p>
          <h2 className="section-title mt-4">Still in class.</h2>
        </div>

        <ol>
          {schools.map((item) => (
            <li
              key={item.award}
              className="border-t border-line py-8 first:border-t-0 first:pt-0 last:pb-0"
            >
              <p className="flex items-center gap-2 font-mono text-xs text-accent">
                {item.current && (
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true"></span>
                )}
                {item.period}
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">{item.award}</h3>
              <p className="mt-1 text-muted">{item.school}</p>
              {item.note && <p className="mt-4 max-w-xl leading-relaxed">{item.note}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Education;
