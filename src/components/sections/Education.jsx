import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import { schools } from '../../data/education'

function Education() {
  return (
    <Section id="education" tone="surface" className="grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
      <SectionHeading eyebrow="Education" title="Still in class." />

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
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">
              {item.award}
            </h3>
            <p className="mt-1 text-muted">{item.school}</p>
            {item.note && <p className="mt-4 max-w-xl leading-relaxed">{item.note}</p>}
          </li>
        ))}
      </ol>
    </Section>
  )
}

export default Education
