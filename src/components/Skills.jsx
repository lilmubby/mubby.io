const groups = [
  {
    title: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Java', 'Python', 'Golang', 'Kotlin'],
  },
  {
    title: 'Frontend & mobile',
    items: ['HTML', 'CSS', 'React.js', 'Next.js', 'Angular', 'React Native', 'Kotlin', 'Tailwind CSS', 'SCSS'],
  },
  {
    title: 'Backend & data',
    items: ['Node.js', 'Express', 'Golang', 'Spring Boot', 'Laravel', 'GraphQL', 'MongoDB'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'Bitbucket', 'Postman'],
  },
];

function Skills() {
  return (
    <section id="skills" className="border-t border-line">
      <div className="shell py-16 md:py-24">
        <p className="eyebrow">Skills</p>
        <h2 className="section-title mt-4">The tools I reach for.</h2>

        <dl className="mt-12 border-b border-line md:mt-16">
          {groups.map((group) => (
            <div
              key={group.title}
              className="grid gap-3 border-t border-line py-7 md:grid-cols-[12rem_1fr] md:gap-10 md:py-9"
            >
              <dt className="font-mono text-xs uppercase tracking-[0.18em] text-muted md:pt-3">
                {group.title}
              </dt>
              <dd className="font-display text-2xl font-medium leading-snug tracking-tight md:text-[2rem] md:leading-snug">
                {group.items.map((item, index) => (
                  <span key={item}>
                    <span className="whitespace-nowrap">
                      {item}
                      {index < group.items.length - 1 && (
                        <span className="pl-2.5 font-normal text-accent md:pl-3" aria-hidden="true">/</span>
                      )}
                    </span>
                    {index < group.items.length - 1 && <span className="sr-only">,</span>}{' '}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default Skills;
