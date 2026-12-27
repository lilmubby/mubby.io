const projects = [
  {
    name: "Foodies API",
    kind: "Backend",
    blurb:
      "A food ordering API covering stores, products, ingredients and orders. Sign-in is token based, and every route checks a role permission such as order:write before it runs.",
    stack: ["TypeScript", "Express", "MongoDB", "JWT"],
    github: `https://github.com/lilmubby/foodies-backend`
  },
  {
    name: "Form-to-payment bridge",
    kind: "Backend",
    blurb:
      "Takes a JotForm submission, opens a Monnify checkout for it, verifies the payment when the customer returns and emails the outcome.",
    stack: ["TypeScript", "Express", "Monnify", "JotForm", "Nodemailer"],
    github: `https://github.com/lilmubby/form-payment-integration`
  },
  {
    name: "Finance Tracker",
    kind: "Mobile",
    blurb:
      "A mobile money tracker: an Expo app with sign-in, backed by its own API for income, expenses and savings.",
    stack: ["React Native", "Expo", "Express", "MongoDB"],
    github: `https://github.com/lilmubby/finance_tracker`
  },
  {
    name: "Bookings",
    kind: "Frontend",
    blurb:
      "A trip planner. Search flights, hotels and activities, then add them to a single itinerary.",
    stack: ["Next.js", "TypeScript", "Zustand", "Tailwind CSS"],
    live: `https://bookings-steel-tau.vercel.app`,
    github: `https://github.com/lilmubby/bookings`
  },
  {
    name: "E-commerce",
    kind: "Frontend",
    blurb: "A sneaker product page with an image gallery and a working cart.",
    stack: ["React.js", "CSS"],
    live: `http://main-e-commerce.netlify.app`,
    github: `https://github.com/lilmubby/e-commerce-page`
  }
];

function ProjectLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group/link inline-flex items-center gap-1.5 text-sm font-semibold"
    >
      <span className="link">{children}</span>
      <i
        className="fa-solid fa-arrow-right -rotate-45 text-xs text-accent transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
        aria-hidden="true"
      ></i>
    </a>
  )
}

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
                    {project.live && <ProjectLink href={project.live}>Live site</ProjectLink>}
                    <ProjectLink href={project.github}>Source</ProjectLink>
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
