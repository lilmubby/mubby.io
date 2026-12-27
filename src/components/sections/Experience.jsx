import EntryHeader from '../ui/EntryHeader'
import Label from '../ui/Label'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import StackLine from '../ui/StackLine'
import { experience as roles } from '../../data/experience'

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
    <Section id="work" tone="surface">
      <SectionHeading eyebrow="Experience" title={['What I cooked,', 'and how it tasted.']} />

      <ol className="mt-12 md:mt-16">
        {roles.map((role) => (
          <li key={role.company} className="snap-start border-t border-ink py-10 md:py-14">
            <EntryHeader
              title={role.company}
              subtitle={role.title}
              period={role.period}
              size="lg"
            />

            <div className="mt-10">
              <div className="hidden grid-cols-[5fr_6fr] gap-10 pb-3 md:grid">
                <Label as="span">Result</Label>
                <Label as="span">How</Label>
              </div>

              <ul>
                {role.points.map((point) => (
                  <li
                    key={point.result}
                    className="grid gap-2 border-t border-line py-5 md:grid-cols-[5fr_6fr] md:gap-10"
                  >
                    <p className="text-lg font-medium leading-snug">{withFigures(point.result)}</p>
                    <p className="leading-relaxed text-muted">{point.how}</p>
                  </li>
                ))}
              </ul>
            </div>

            <StackLine items={role.stack} className="mt-6" />
          </li>
        ))}
      </ol>
    </Section>
  )
}

export default Experience
