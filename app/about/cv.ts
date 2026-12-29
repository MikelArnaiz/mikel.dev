import { email } from "../../constants/contact";

type Month = {
  label: string;
  dateTime: string;
};

type LabelledItem = {
  label: string;
  text: string;
};

export type Role = {
  employer: string;
  title: string;
  start: Month;
  end: Month | "present";
  location?: string;
  description?: string;
  achievements: readonly LabelledItem[];
  technologies?: string;
};

type EarlyRole = {
  employer: string;
  title: string;
  years: string;
  description: string;
};

export const introduction = {
  name: "Mikel Arnaiz",
  title: "Senior Frontend Engineer",
  details: "TypeScript, React and Next.js · 10+ years · Spain (remote)",
  links: [
    { label: email, href: `mailto:${email}` },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mikelarnaiz" },
    { label: "GitHub", href: "https://github.com/MikelArnaiz" },
  ],
};

export const summary = [
  "I'm a Senior Frontend Engineer with 10+ years of experience building consumer-facing web products in TypeScript, React and Next.js, most recently B2C marketplaces: event ticketing and discovery at Fever, and online auctions at Catawiki.",
  "I own customer-facing features from spec to production, improve performance, and build shared tooling and monorepos. I work with AI agents through spec-driven workflows, one verified milestone at a time.",
  "I'm looking for Senior Frontend or frontend-focused Full-Stack roles where I can stay hands-on, help shape what we build and why, and have an impact beyond my immediate team.",
];

export const skills: readonly LabelledItem[] = [
  {
    label: "Languages & Frameworks",
    text: "TypeScript, JavaScript, React, Next.js, Node.js",
  },
  {
    label: "State & APIs",
    text: "Redux, TanStack Query, RxJS, REST, GraphQL, WebSockets (Pusher, PubNub)",
  },
  {
    label: "UI & Design Systems",
    text: "Semantic HTML, CSS, SCSS, Tailwind, Storybook, responsive design, internationalisation (i18next)",
  },
  {
    label: "Testing & Quality",
    text: "Playwright, Jest, React Testing Library, A/B testing",
  },
  {
    label: "Web Performance & SEO",
    text: "Core Web Vitals, Lighthouse, SSR, SSG, ISR",
  },
  {
    label: "Tooling & Observability",
    text: "Turborepo, Turbopack, pnpm, Changesets, GitHub Actions, Jenkins, Docker, Sentry, Datadog (RUM)",
  },
  {
    label: "AI-Assisted Development",
    text: "Claude Code, Cursor, spec-driven development",
  },
  {
    label: "Also worked with",
    text: "Angular, AngularJS, Astro, React Native, Expo, Ionic, D3, Mapbox, MongoDB, PHP, WordPress",
  },
];

export const professionalExperience: readonly Role[] = [
  {
    employer: "Fever",
    title: "Senior Frontend Engineer",
    start: { label: "Jan 2026", dateTime: "2026-01" },
    end: "present",
    location: "Remote",
    description:
      "Live-entertainment discovery and ticketing. I build TypeScript and Angular booking experiences for feverup.com and partner-branded websites.",
    achievements: [
      {
        label: "Bundle upsell ported to partner sites",
        text: "Moved it from Astro to Angular through spec-driven development in Cursor: a 1,135-line spec, 8 work packages and 26 PRs, shipped live by default.",
      },
      {
        label: "Multi-event booking, 6,000+ transactions",
        text: "Built the buyer-facing flow where the second event's availability depends on the first selection; one partner's tour-and-tasting bundle alone drove 6,000+ transactions.",
      },
      {
        label: "Booking pages ~2s sooner in the iOS app",
        text: "Investigated slow loads in the app's webviews and proposed a readiness signal from the page to the app, building the web side; with the iOS team's change, pages appeared about 2s sooner on average over 5,081 production loads.",
      },
      {
        label: "Google Maps requests roughly halved",
        text: "Loaded the Maps SDK only as users neared the map, showing a server-rendered static map until then.",
      },
      {
        label: "331 KB off every server-rendered page",
        text: "Moved Angular translation catalogues out of the server-rendered HTML into CDN-cached JSON files, loaded before hydration, so browsers can reuse them across page loads.",
      },
      {
        label: "Performance feedback on every PR",
        text: "Designed and built Lighthouse CI in Jenkins for the Marketplace and partner-site apps: performance budgets, a TypeScript CLI posting results as PR comments, audits of only the affected apps, and 3 runs per URL averaged to tame score noise.",
      },
      {
        label: "Shared tooling",
        text: "A type-safe A/B testing module adopted by at least 5 other engineers, and the squad's Claude Code library, bringing together 10 tools from 6 colleagues.",
      },
      {
        label: "Python and Django through AI agents",
        text: "Shipped Python and Django changes through a spec-driven, AI-assisted workflow, reviewed with backend engineers, including the API field the multi-event booking needed.",
      },
    ],
    technologies:
      "TypeScript, Angular, Astro, SCSS, Jest, Playwright, Optimizely, Jenkins, Datadog, Claude Code, Cursor",
  },
  {
    employer: "Catawiki",
    title: "Senior Frontend Engineer",
    start: { label: "May 2021", dateTime: "2021-05" },
    end: { label: "Jul 2025", dateTime: "2025-07" },
    location: "Amsterdam, remote from 2022",
    description:
      "Europe's leading online-auction marketplace, with 10M+ monthly visitors. I worked on React, TypeScript and Next.js across the buyer journey.",
    achievements: [
      {
        label: "Main browsing pages on Next.js SSR",
        text: "Moved the category and search pages to server-side rendering and consolidated filtering across search, category and collection pages, fixing hydration mismatches and layout shifts.",
      },
      {
        label: "Bidding panel state model",
        text: "Designed the type-safe state model for the auction product page's bidding panel: a typed union of 32 auction, bid and reserve-price states, so an unhandled state or missing data failed to compile instead of reaching bidders. Also added a fallback Pusher cluster for live bid updates.",
      },
      {
        label: "Monorepo: 21 repositories to 12",
        text: "Led the investigation and Turborepo proof of concept behind the Web Guild's monorepo; co-owned the shared SDK used by 16 frontend services and built its Changesets releases, plus preview releases from a pull-request comment.",
      },
      {
        label: "Docker build step 53% faster",
        text: "Led Turbopack adoption for Next.js apps, starting with a pilot on a smaller Next.js service: its Docker build step went from 2m 01s to 57s.",
      },
      {
        label: "Hydration errors made traceable",
        text: "Led the Sentry evaluation to replace Honeybadger, including a hands-on trial with 4 frontend developers: Next.js hydration errors, about 15x the next most common error, became traceable to the exact markup difference. Wrote the SaaS vs self-hosting business case and worked it through with Legal, Platform, the CTO and the iOS and Android guilds.",
      },
      {
        label: "Experiments and testing",
        text: "Built buyer-facing A/B tests in React, HTML and CSS (SCSS Modules), including sticky filters, grids of up to 6 columns at new large-screen breakpoints and a redesigned seller section, each kept as the default; proposed Playwright for integration testing, adopted by the Web Guild over Cypress, then by the QA team for end-to-end tests.",
      },
      {
        label: "Hiring and mentoring",
        text: "Interviewed 20+ frontend candidates and informally mentored a senior colleague through advanced TypeScript, such as generics, mapped types and type inference.",
      },
    ],
    technologies:
      "TypeScript, React, Next.js, SCSS Modules, Redux Toolkit, React Query, Turborepo, Turbopack, Jest, React Testing Library, Playwright, Sentry, GitHub Actions, Docker",
  },
  {
    employer: "Philips",
    title: "Senior Frontend Developer (Codestar consultant)",
    start: { label: "Jan 2020", dateTime: "2020-01" },
    end: { label: "May 2021", dateTime: "2021-05" },
    location: "Amsterdam",
    description:
      "Prototyping unit exploring how hospitals, patients and wearable devices could be better connected.",
    achievements: [
      {
        label: "Personal health environment",
        text: "Built the provider-linking patient journey of the Engage PGO prototype in React, TypeScript and GraphQL, from connecting a provider to viewing and syncing records, plus reusable health-data charts.",
      },
      {
        label: "Oncology timelines",
        text: "Extended an Angular, TypeScript and RxJS app with timeline panels clinicians could zoom to follow a patient's treatment.",
      },
      {
        label: "Frontend alignment",
        text: "Moved components I had styled in CSS into an inner-source design system built with CSS-in-JS (Emotion, styled-components), led its adoption and organised regular frontend sessions across projects.",
      },
    ],
    technologies:
      "TypeScript, React, Angular, MobX, RxJS, GraphQL, Jest, React Testing Library",
  },
  {
    employer: "Port of Rotterdam",
    title: "Senior Frontend Developer (Codestar consultant)",
    start: { label: "May 2018", dateTime: "2018-05" },
    end: { label: "Dec 2019", dateTime: "2019-12" },
    location: "Rotterdam",
    description:
      "Pronto, the port-call platform that helps shipping lines, terminals and agents coordinate vessel visits; it was spun off as PortXchange during my time there.",
    achievements: [
      {
        label: "Pronto dashboards",
        text: "Built real-time React and TypeScript dashboards with Mapbox and D3 for a platform used by 1,000+ users across 50+ organisations, handling 90,000+ port calls a year.",
      },
      {
        label: "Skipper app, from scratch",
        text: "A React Native and Expo app for inland barge skippers in a Shell Moerdijk pilot that cut bunkering-related vessel delays from 19% to 0%.",
      },
      {
        label: "Timetobunker, from scratch",
        text: "A Dutch and English React web app for bunker barge skippers to pre-notify the Port Authority and Customs of bunkering, replacing the VHF radio procedure.",
      },
    ],
    technologies:
      "TypeScript, React, React Native, Expo, Redux, RxJS, Mapbox, D3, Formik, Jest, Cypress",
  },
  {
    employer: "Gracenote",
    title: "Senior Frontend Developer (Codestar consultant)",
    start: { label: "Dec 2017", dateTime: "2017-12" },
    end: { label: "Jan 2018", dateTime: "2018-01" },
    achievements: [
      {
        label: "NBC's 2018 Winter Olympics website",
        text: "A short assignment to help the team finish the site before the Games began: built React live-score widgets, fixed bugs and wrote unit tests.",
      },
    ],
  },
  {
    employer: "Capitola Digital",
    title: "Lead Full-Stack Developer",
    start: { label: "Jul 2015", dateTime: "2015-07" },
    end: { label: "Dec 2017", dateTime: "2017-12" },
    location: "Amsterdam",
    description:
      "Digital marketing agency. I led web and mobile development, shipping 10+ client projects from architecture to app-store release, and owned AngularJS and Ionic frontends, Node.js APIs and servers.",
    achievements: [
      {
        label: "Randstad Wie Je Bent and Tempo-Team Red App",
        text: "Hybrid apps where candidates recorded answers, stitched into one video with FFmpeg.",
      },
      {
        label: "Tempo-Team MarktMapp",
        text: "Labour-market data visualisation for sales managers on Android, iOS and the web; I led the project.",
      },
      {
        label: "Randstad +POWER",
        text: "A CV builder for job seekers over 50 that generated PDFs; I led and supervised the project.",
      },
      {
        label: "PepsiCo's Quaker Ontbijtchecker",
        text: "A mobile-first AngularJS web app where visitors built a breakfast and compared its fat, sugar, fibre and calories with another, with a quiz and animated graphs; I built the frontend.",
      },
      {
        label: "Subaru XV Concept",
        text: "The launch page for the concept car at the 2016 Geneva Motor Show.",
      },
      {
        label: "Capitola portfolio site",
        text: "An image-heavy, responsive WordPress theme in HTML and CSS, with Cloudinary serving each device the best image size and format, such as WebP. It scored 100/100 on Google PageSpeed Insights, up from 54 and 14.",
      },
      {
        label: "Mentoring",
        text: "Coached a junior developer and interns on day-to-day projects.",
      },
    ],
    technologies:
      "JavaScript, AngularJS, Ionic, Node.js, Express, MongoDB, WordPress, Nginx, FFmpeg",
  },
];

export const earlierExperience: readonly EarlyRole[] = [
  {
    employer: "Awesome Amsterdam",
    title: "JavaScript Developer",
    years: "2014–2015",
    description:
      "AngularJS development and Protractor end-to-end tests for the OnePlanetCrowd crowdfunding platform.",
  },
  {
    employer: "Grupo Versia",
    title: "PHP Web Developer",
    years: "2013–2014",
    description:
      "Joomla platforms for clients including Eroski supermarkets chain.",
  },
  {
    employer: "Musala Soft",
    title: "Junior iOS Developer",
    years: "2012",
    description:
      "Digital magazine app for iPhone and iPad (Erasmus internship, extended into a contract).",
  },
  {
    employer: "Redcom",
    title: "Web Designer",
    years: "2008–2009",
    description: "Corporate website and Magento online shop.",
  },
];
