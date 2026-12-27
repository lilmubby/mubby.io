import ArrowLink from "../ui/ArrowLink";
import { projects } from "../../data/projects";

function Projects() {
  return (
    <section id="projects" className="border-t border-line">
      <div className="shell py-16 md:py-24">
        <p className="eyebrow">Projects</p>
        <h2 className="section-title mt-4">
          <span className="block">Nobody ordered these.</span>
          <span className="block">I cooked them anyway.</span>
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          The kitchen stays open after work. I walk in with a question, and
          these are what was on the plate when I walked out.
        </p>

        <ol className="mt-12 border-b border-ink md:mt-16">
          {projects.map((project, index) => (
            <li
              key={project.name}
              className="group grid gap-x-8 gap-y-4 border-t border-ink py-8 md:grid-cols-[3rem_1fr] md:py-10"
            >
              <span className="font-mono text-xs text-accent md:pt-3" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div>
                <div className="flex items-baseline gap-4">
                  <h3 className="font-display text-2xl font-semibold tracking-tight transition-colors duration-200 group-hover:text-accent md:text-3xl">
                    {project.name}
                  </h3>
                  <span
                    className="hidden h-px flex-1 translate-y-[-0.3em] border-t border-dotted border-muted sm:block"
                    aria-hidden="true"
                  ></span>
                  <span className="ml-auto shrink-0 font-mono text-xs uppercase tracking-[0.18em] text-muted">
                    {project.kind}
                  </span>
                </div>

                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{project.blurb}</p>

                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-mono text-xs text-muted">{project.stack.join(' / ')}</p>
                  <div className="flex shrink-0 gap-6">
                    {project.live && <ArrowLink href={project.live}>Live site</ArrowLink>}
                    <ArrowLink href={project.github}>Source</ArrowLink>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
};

export default Projects;
