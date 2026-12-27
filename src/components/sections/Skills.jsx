import Label from '../ui/Label'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import { skillGroups as groups } from '../../data/skills'

function SkillRun({ items }) {
  return items.map((item, index) => {
    const last = index === items.length - 1

    return (
      <span key={item}>
        <span className="whitespace-nowrap">
          {item}
          {!last && (
            <span className="pl-2.5 font-normal text-accent md:pl-3" aria-hidden="true">
              /
            </span>
          )}
        </span>
        {!last && <span className="sr-only">,</span>}{' '}
      </span>
    )
  })
}

function Skills() {
  return (
    <Section id="skills">
      <SectionHeading eyebrow="Skills" title="The tools I reach for." />

      <dl className="mt-12 border-b border-line md:mt-16">
        {groups.map((group) => (
          <div
            key={group.title}
            className="grid gap-3 border-t border-line py-7 md:grid-cols-[12rem_1fr] md:gap-10 md:py-9"
          >
            <Label as="dt" className="md:pt-3">
              {group.title}
            </Label>
            <dd className="font-display text-2xl font-medium leading-snug tracking-tight md:text-[2rem] md:leading-snug">
              <SkillRun items={group.items} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export default Skills
