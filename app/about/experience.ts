type Month = {
  label: string;
  dateTime: string;
};

type Achievement = {
  label: string;
  text: string;
};

export type Role = {
  employer: string;
  title: string;
  start: Month;
  end?: Month;
  location?: string;
  description?: string;
  achievements: readonly Achievement[];
  technologies?: string;
};

type EarlyRole = {
  employer: string;
  title: string;
  years: string;
  description: string;
};

export const professionalExperience: readonly Role[] = [
  {
    employer: "Fever",
    title: "Senior Frontend Engineer",
    start: { label: "Jan 2026", dateTime: "2026-01" },
    location: "Remote",
    description:
      "Live-entertainment discovery and ticketing. I build TypeScript and Angular booking experiences for feverup.com and partner-branded websites.",
    achievements: [
      {
        label: "Bundle upsell ported to partner sites",
        text: "Moved it from Astro to Angular through spec-driven development in Cursor: a 1,135-line spec, 8 work packages and 26 PRs, live by default 38 days after the first merge.",
      },
      {
        label: "Multi-event booking, 6,000+ transactions",
        text: "Built the buyer-facing flow where the second event's availability depends on the first selection; one partner's tour-and-tasting bundle alone drove 6,000+ transactions by late October 2026. I shipped its Django API field through an AI-assisted workflow.",
      },
      {
        label: "Booking pages ~2s sooner in the iOS app",
        text: "Investigated slow loads in the app's webviews and proposed a readiness signal from the page to the app, building the web side.",
      },
      {
        label: "Google Maps requests roughly halved",
        text: "Loaded the Maps SDK only as users neared the map, showing a server-rendered static map until then.",
      },
      {
        label: "Shared tooling",
        text: "A type-safe A/B testing module adopted by at least 5 other engineers, and the squad's Claude Code library, bringing together 10 tools from 6 colleagues.",
      },
    ],
    technologies:
      "TypeScript, Angular, Astro, Jest, Playwright, Optimizely, Jenkins, Datadog, Claude Code, Cursor",
  },
  {
    employer: "Catawiki",
    title: "Senior Frontend Engineer",
    start: { label: "May 2021", dateTime: "2021-05" },
    end: { label: "Jul 2025", dateTime: "2025-07" },
    location: "Amsterdam",
    description:
      "Europe's leading online-auction marketplace, with 10M+ monthly visitors. I worked on React, TypeScript and Next.js across the buyer journey.",
    achievements: [
      {
        label: "Main browsing pages on Next.js SSR",
        text: "Moved the category and search pages to server-side rendering and consolidated filtering across search, category and collection pages, fixing hydration mismatches and layout shifts.",
      },
      {
        label: "Monorepo: 21 repositories to 12",
        text: "Led the investigation and Turborepo proof of concept behind the Web Guild's monorepo; co-owned the shared SDK used by 16 frontend services and built its Changesets release and PR-preview workflows.",
      },
      {
        label: "Docker build step 53% faster",
        text: "Led Turbopack adoption for Next.js apps.",
      },
      {
        label: "Hydration errors made traceable",
        text: "Led the evaluation of Sentry to replace Honeybadger and wrote the SaaS versus self-hosting business case with Legal, Platform and the CTO.",
      },
      {
        label: "Experiments and testing",
        text: "Built buyer-facing A/B tests, including sticky filters and wider grids for large screens, both kept as the default; proposed Playwright, adopted by the Web Guild over Cypress.",
      },
      {
        label: "Hiring and mentoring",
        text: "Interviewed 20+ frontend candidates and informally mentored a senior colleague through advanced TypeScript: generics, mapped types and type inference.",
      },
    ],
    technologies:
      "TypeScript, React, Next.js, Redux Toolkit, React Query, Turborepo, Turbopack, Jest, React Testing Library, Playwright, Sentry, GitHub Actions, Docker",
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
        text: "Led adoption of an inner-source design system and organised regular frontend sessions across projects.",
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
        label: "Randstad and Tempo-Team video CV apps",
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
        text: "An AngularJS web app comparing the nutritional values of breakfasts; I built the frontend.",
      },
      {
        label: "Subaru XV Concept",
        text: "The launch page for the concept car at the 2016 Geneva Motor Show.",
      },
      {
        label: "Capitola website",
        text: "A responsive WordPress theme that scored 100/100 on Google PageSpeed Insights, up from 54 and 14.",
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
      "Features and Protractor end-to-end tests for an AngularJS crowdfunding platform.",
  },
  {
    employer: "Grupo Versia",
    title: "PHP Web Developer",
    years: "2013–2014",
    description: "Joomla platforms for clients including Eroski.",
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
