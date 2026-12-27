import DashList from '../ui/DashList'
import EntryHeader from '../ui/EntryHeader'
import Label from '../ui/Label'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import { volunteering as roles } from '../../data/volunteering'

function Volunteering() {
  return (
    <Section id="volunteering">
      <SectionHeading eyebrow="Volunteering" title="On the house.">
        Work I took on because it mattered, not because it paid.
      </SectionHeading>

      <ul className="mt-12 grid gap-12 md:mt-16 md:grid-cols-2 md:gap-16">
        {roles.map((role) => (
          <li key={role.org} className="flex flex-col border-t border-line pt-6">
            <EntryHeader title={role.org} subtitle={role.title} period={role.period} />
            <DashList items={role.points} className="mt-6" />

            {role.takeaway && (
              <figure className="mt-auto pt-8">
                <Label as="figcaption" tone="accent">
                  What stuck
                </Label>
                <blockquote className="mt-3 font-display text-xl font-medium leading-snug tracking-tight">
                  {role.takeaway}
                </blockquote>
              </figure>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default Volunteering
