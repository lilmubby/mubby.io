import ArrowLink from '../ui/ArrowLink'
import Label from '../ui/Label'
import Ordinal from '../ui/Ordinal'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import StackLine from '../ui/StackLine'
import { projects } from '../../data/projects'

function Projects() {
  return (
    <Section id="projects">
      <SectionHeading eyebrow="Projects" title={['Nobody ordered these.', 'I cooked them anyway.']}>
        The kitchen stays open after work. I walk in with a question, and these are what was on the
        plate when I walked out.
      </SectionHeading>

      <ol className="mt-12 border-b border-ink md:mt-16">
        {projects.map((project, index) => (
          <li
            key={project.name}
            className="group grid gap-x-8 gap-y-4 border-t border-ink py-8 md:grid-cols-[3rem_1fr] md:py-10"
          >
            <Ordinal index={index} className="text-accent md:pt-3" />

            <div>
              <div className="flex items-baseline gap-4">
                <h3 className="font-display text-2xl font-semibold tracking-tight transition-colors duration-200 group-hover:text-accent md:text-3xl">
                  {project.name}
                </h3>
                <span
                  className="hidden h-px flex-1 translate-y-[-0.3em] border-t border-dotted border-muted sm:block"
                  aria-hidden="true"
                ></span>
                <Label as="span" className="ml-auto shrink-0">
                  {project.kind}
                </Label>
              </div>

              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{project.blurb}</p>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <StackLine items={project.stack} />
                <div className="flex shrink-0 gap-6">
                  {project.live && <ArrowLink href={project.live}>Live site</ArrowLink>}
                  <ArrowLink href={project.github}>Source</ArrowLink>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export default Projects
