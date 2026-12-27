const roles = [
  {
    company: 'Doftwerks West Africa',
    title: 'Fullstack Software Developer',
    period: 'Dec 2025 — Present',
    stack: ['Laravel', 'React', 'TypeScript', 'Microsoft Graph', 'OpenRouter'],
    points: [
      {
        result: 'Eliminated a defect that duplicated employee leave days once per approval role held.',
        how: 'Re-architected the company-wide leave approval engine into a three-stage Supervisor, Head of Department and Human Resources workflow with role-aware deduplication.',
      },
      {
        result: 'Cut time-to-first-token for AI-generated timelog summaries from a full-generation wait to near-instant.',
        how: 'Built a Laravel streamed-response pipeline over the OpenRouter API with cache locking and mid-stream error recovery, deployed with zero downtime.',
      },
      {
        result: 'Unblocked the production rollout of meeting attendance tracking by cutting the Microsoft Graph tenant permissions it needs from 4 scopes to 1.',
        how: 'Designed a facts-only ingestion pipeline with user-side client tagging.',
      },
    ],
  },
  {
    company: 'ClassAssists',
    title: 'Full-stack Software Engineer',
    period: 'Jun 2025 — Sep 2025',
    stack: ['React', 'Express', 'MongoDB', 'Google OAuth'],
    points: [
      {
        result: 'Reduced document search time by 40% for 100+ users.',
        how: 'Built and deployed a real-time PDF chat system with React, Express and MongoDB for uploading and querying documents.',
      },
      {
        result: 'Secured user access and streamlined login.',
        how: 'Implemented Google OAuth authentication across Express and React.',
      },
      {
        result: 'Made project files easy to share and document.',
        how: 'Added an export feature in Express for downloading files as PDF or DOCX.',
      },
    ],
  },
  {
    company: 'SABIROAD Logistics International',
    title: 'Software Engineer',
    period: 'Jun 2023 — May 2025',
    stack: ['React', 'TypeScript', 'Next.js', 'GraphQL', 'Apollo Client', 'Spring Boot', 'Ant Design'],
    points: [
      {
        result: 'Improved server response performance by 50%.',
        how: 'Migrated the Trips page to GraphQL with Apollo Client and React, optimising data requests and streamlining queries.',
      },
      {
        result: 'Improved SEO ranking and reduced business costs by 10%.',
        how: 'Restructured pages, improved accessibility, optimised meta tags and lazy loaded images, using Lighthouse, Next.js and Tailwind CSS.',
      },
      {
        result: 'Boosted trip management efficiency by 60% and improved operational oversight.',
        how: 'Developed a Field Operations Report module to track and manage trips for field personnel.',
      },
      {
        result: 'Gave users clear, exportable insights into transport activity.',
        how: 'Built a transporter report service in Java Spring Boot that generates and delivers Excel reports.',
      },
      {
        result: 'Improved admin workflows and overall business efficiency.',
        how: 'Developed an admin UI in React, TypeScript and Ant Design for managing transporter resources, with active and inactive states and multi-transporter associations.',
      },
    ],
  },
];

// Pull the figures out of a sentence so they can be set in the accent colour.
function withFigures(text) {
  return text.split(/(\d+\+?%?)/).map((part, index) =>
    index % 2 ? (
      <span key={index} className="text-accent">{part}</span>
    ) : (
      part
    )
  );
}

function Experience() {
  return (
    <section id="work" className="border-t border-line bg-surface">
      <div className="shell py-16 md:py-24">
        <p className="eyebrow">Experience</p>
        <h2 className="section-title mt-4">
          <span className="block">What I cooked,</span>
          <span className="block">and how it tasted.</span>
        </h2>

        <ol className="mt-12 md:mt-16">
          {roles.map((role) => (
            <li key={role.company} className="snap-start border-t border-ink py-10 md:py-14">
              <header className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between md:gap-8">
                <div>
                  <h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
                    {role.company}
                  </h3>
                  <p className="mt-2 text-lg text-muted">{role.title}</p>
                </div>
                <p className="shrink-0 font-mono text-xs text-muted">{role.period}</p>
              </header>

              <div className="mt-10">
                <div className="hidden grid-cols-[5fr_6fr] gap-10 pb-3 font-mono text-xs uppercase tracking-[0.18em] text-muted md:grid">
                  <span>Result</span>
                  <span>How</span>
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

              <p className="mt-6 font-mono text-xs leading-relaxed text-muted">
                {role.stack.join(' / ')}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Experience;
