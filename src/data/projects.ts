import type { Project } from '../types'

export const projects: Project[] = [
  {
    name: 'Foodies API',
    kind: 'Backend',
    blurb:
      'A food ordering API covering stores, products, ingredients and orders. Sign-in is token based, and every route checks a role permission such as order:write before it runs.',
    stack: ['TypeScript', 'Express', 'MongoDB', 'JWT'],
    github: `https://github.com/lilmubby/foodies-backend`,
  },
  {
    name: 'Form-to-payment bridge',
    kind: 'Backend',
    blurb:
      'Takes a JotForm submission, opens a Monnify checkout for it, verifies the payment when the customer returns and emails the outcome.',
    stack: ['TypeScript', 'Express', 'Monnify', 'JotForm', 'Nodemailer'],
    github: `https://github.com/lilmubby/form-payment-integration`,
  },
  {
    name: 'Finance Tracker',
    kind: 'Mobile',
    blurb:
      'A mobile money tracker: an Expo app with sign-in, backed by its own API for income, expenses and savings.',
    stack: ['React Native', 'Expo', 'Express', 'MongoDB'],
    github: `https://github.com/lilmubby/finance_tracker`,
  },
  {
    name: 'Bookings',
    kind: 'Frontend',
    blurb:
      'A trip planner. Search flights, hotels and activities, then add them to a single itinerary.',
    stack: ['Next.js', 'TypeScript', 'Zustand', 'Tailwind CSS'],
    live: `https://bookings-steel-tau.vercel.app`,
    github: `https://github.com/lilmubby/bookings`,
  },
  {
    name: 'E-commerce',
    kind: 'Frontend',
    blurb: 'A sneaker product page with an image gallery and a working cart.',
    stack: ['React.js', 'CSS'],
    live: `http://main-e-commerce.netlify.app`,
    github: `https://github.com/lilmubby/e-commerce-page`,
  },
]
