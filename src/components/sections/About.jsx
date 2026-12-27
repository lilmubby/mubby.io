// import casual from '../../assets/portrait-casual.jpg'
// import Polaroid from '../ui/Polaroid'
import Label from '../ui/Label'
import Ordinal from '../ui/Ordinal'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import TagList from '../ui/TagList'
import { interests, layers, paragraphs } from '../../data/about'

const layerStyles = {
  done: 'border-line bg-surface text-ink',
  here: 'border-accent bg-accent/10 text-ink',
  next: 'border-dashed border-line text-muted',
}

function About() {
  return (
    <Section id="about">
      <div className="flex items-end justify-between gap-8">
        <SectionHeading eyebrow="About" title={['Always one', 'layer deeper.']} size="lg" />

        {/* Off-duty picture, switched off for now. Restore the import above with it.
        <Polaroid
          src={casual}
          alt="Illustration of Mubarak Yahaya, off duty"
          caption="Off duty"
          tilt="-rotate-3"
          ratio="aspect-square"
          className="hidden w-32 shrink-0 sm:block md:w-40"
          lazy
        />
        */}
      </div>

      <div className="mt-12 grid gap-14 border-t border-line pt-10 md:mt-16 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-20">
        <div>
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>
                {paragraph.map((part, partIndex) =>
                  typeof part === 'string' ? (
                    part
                  ) : (
                    <span key={partIndex} className="font-medium text-ink">
                      {part.strong}
                    </span>
                  ),
                )}
              </p>
            ))}
          </div>

          <TagList items={interests} className="mt-8" />
        </div>

        <div>
          <Label className="flex items-center justify-between">
            <span>Surface</span>
            <span aria-hidden="true">↓ depth</span>
          </Label>

          <ol className="mt-4 space-y-2">
            {layers.map((layer, index) => (
              <li
                key={layer.name}
                style={{ marginLeft: `${index * 4.5}%` }}
                className={`flex items-center justify-between gap-4 rounded-lg border px-4 py-3 ${layerStyles[layer.state]}`}
              >
                <span className="flex items-baseline gap-3">
                  <Ordinal index={index} className="text-muted" />
                  <span className="font-display text-lg font-medium tracking-tight">
                    {layer.name}
                  </span>
                </span>
                {layer.state === 'here' && (
                  <Label as="span" tone="accent" size="xs" className="shrink-0">
                    I'm here
                  </Label>
                )}
                {layer.state === 'next' && (
                  <Label as="span" tone="inherit" size="xs" className="shrink-0">
                    Next
                  </Label>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}

export default About
