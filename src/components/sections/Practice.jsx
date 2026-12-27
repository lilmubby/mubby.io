import ArrowLink from '../ui/ArrowLink'
import Label from '../ui/Label'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import { drills } from '../../data/practice'

function Practice() {
  return (
    <Section id="practice" tone="surface">
      <SectionHeading eyebrow="Practice" title="Sharpening the knives.">
        Not products. This is where I practise: the fundamentals, worked through by hand until they
        stick.
      </SectionHeading>

      <ul className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-8">
        {drills.map((drill) => (
          <li key={drill.name} className="flex flex-col border-t border-ink pt-5">
            <Label tone="accent">{drill.label}</Label>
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
    </Section>
  )
}

export default Practice
