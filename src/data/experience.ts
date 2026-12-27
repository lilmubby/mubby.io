import type { Role } from '../types'

export const experience: Role[] = [
  {
    company: 'Doftwerks West Africa',
    title: 'Fullstack Software Developer',
    period: 'Dec 2025 — Present',
    stack: ['Laravel', 'React', 'TypeScript', 'Microsoft Graph', 'OpenRouter'],
    points: [
      {
        result:
          'Eliminated a defect that duplicated employee leave days once per approval role held.',
        how: 'Re-architected the company-wide leave approval engine into a three-stage Supervisor, Head of Department and Human Resources workflow with role-aware deduplication.',
      },
      {
        result:
          'Cut time-to-first-token for AI-generated timelog summaries from a full-generation wait to near-instant.',
        how: 'Built a Laravel streamed-response pipeline over the OpenRouter API with cache locking and mid-stream error recovery, deployed with zero downtime.',
      },
      {
        result:
          'Unblocked the production rollout of meeting attendance tracking by cutting the Microsoft Graph tenant permissions it needs from 4 scopes to 1.',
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
    stack: [
      'React',
      'TypeScript',
      'Next.js',
      'GraphQL',
      'Apollo Client',
      'Spring Boot',
      'Ant Design',
    ],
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
]
