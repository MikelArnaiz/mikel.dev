import type { Metadata } from "next";
import { Header } from "../../components/header";
import {
  earlierExperience,
  professionalExperience,
  type Role,
} from "./experience";

const skills = [
  ["Languages & Frameworks", "TypeScript, JavaScript, React, Next.js, Node.js"],
  ["State & APIs", "Redux, TanStack Query, RxJS, REST, GraphQL"],
  ["UI & Design Systems", "HTML, CSS, SCSS, Tailwind, responsive design"],
  [
    "Testing & Quality",
    "Playwright, Jest, React Testing Library, accessibility, A/B testing",
  ],
  [
    "Web Performance & SEO",
    "Core Web Vitals, Lighthouse, SSR, SSG, ISR",
  ],
  [
    "Tooling & Observability",
    "Turborepo, Turbopack, pnpm, GitHub Actions, Docker, Sentry, Datadog (RUM)",
  ],
  [
    "AI-Assisted Development",
    "Claude Code, Cursor, spec-driven workflows with AI agents",
  ],
  [
    "Also worked with",
    "Angular, React Native, Expo, Astro, D3, Mapbox",
  ],
] as const;

export const metadata: Metadata = {
  title: "About & CV | Mikel Arnaiz",
  description:
    "About Mikel Arnaiz, a Senior Frontend Engineer based in Spain with 10+ years of experience in frontend engineering.",
  alternates: { canonical: "https://mikel.dev/about" },
  // The About copy is awaiting approval for publication.
  robots: { index: false },
};

function Experience({ roles }: { roles: readonly Role[] }) {
  return (
    <div className="cv-experience">
      {roles.map(
        ({
          employer,
          title,
          start,
          end,
          location,
          description,
          achievements,
          technologies,
        }) => (
          <article className="cv-job" key={employer}>
            <header>
              <h3>{employer}</h3>
              <p className="cv-job-title">{title}</p>
              <p className="cv-job-dates">
                <time dateTime={start.dateTime}>{start.label}</time>
                {" – "}
                {end ? (
                  <time dateTime={end.dateTime}>{end.label}</time>
                ) : (
                  "Present"
                )}
                {location && ` · ${location}`}
              </p>
              {description && <p className="cv-job-description">{description}</p>}
            </header>
            <ul>
              {achievements.map(({ label, text }) => (
                <li key={label}>
                  <strong>{label}</strong>. {text}
                </li>
              ))}
            </ul>
            {technologies && (
              <p className="cv-job-technologies">
                <strong>Tech</strong> · {technologies}
              </p>
            )}
          </article>
        ),
      )}
    </div>
  );
}

export default function About() {
  return (
    <>
      <Header current="about" />
      <main className="site-main cv-main shell" id="main-content" tabIndex={-1}>
        <header className="cv-intro">
          <h1>Mikel Arnaiz</h1>
          <p className="cv-role">Senior Frontend Engineer</p>
          <h3 className="cv-location">
            TypeScript, React and Next.js · 10+ years · Spain (remote)
          </h3>
          <a className="cv-email" href="mailto:hi@mikel.dev">
            hi@mikel.dev
          </a>
        </header>

        <section className="cv-section" aria-labelledby="summary-heading">
          <h2 id="summary-heading">Summary</h2>
          <div className="cv-summary">
            <p>
              I’m a Senior Frontend Engineer with 10+ years of experience building
              consumer-facing web products and online marketplaces, working mainly
              in TypeScript, React and Next.js.
            </p>
            <p>
              I own customer-facing features from spec to production, improve
              performance, and build shared tooling and monorepos. I work with AI
              agents through spec-driven workflows, one verified milestone at a
              time.
            </p>
            <p>
              I’m looking for Senior Frontend or frontend-focused Full-Stack roles
              where I can stay hands-on, help shape what we build and why, and
              have an impact beyond my immediate team.
            </p>
          </div>
        </section>

        <section className="cv-section" aria-labelledby="skills-heading">
          <h2 id="skills-heading">Skills</h2>
          <dl className="cv-skills">
            {skills.map(([label, tools]) => (
              <div key={label}>
                <dt>{label}:</dt>{" "}
                <dd>{tools}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="cv-section" aria-labelledby="experience-heading">
          <h2 id="experience-heading">Experience</h2>
          <Experience roles={professionalExperience} />
        </section>

        {earlierExperience.length > 0 && (
          <section
            className="cv-section"
            aria-labelledby="early-career-heading"
          >
            <h2 id="early-career-heading">Early Career</h2>
            <ul className="cv-earlier-experience">
              {earlierExperience.map(
                ({ employer, title, years, description }) => (
                  <li key={employer}>
                    <strong>{employer}</strong> · {title} · {years} ·{" "}
                    {description}
                  </li>
                ),
              )}
            </ul>
          </section>
        )}
      </main>
    </>
  );
}
