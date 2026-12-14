import type { Metadata } from "next";

const email = "hi@mikel.dev";
const profiles = [
  { name: "LinkedIn", href: "https://es.linkedin.com/in/mikelarnaiz" },
  { name: "GitHub", href: "https://github.com/MikelArnaiz" },
];

function ProfileLinks() {
  return profiles.map(({ name, href }) => (
    <a key={name} href={href}>
      {name}
    </a>
  ));
}

export const metadata: Metadata = {
  title: "Mikel Arnaiz | Senior Frontend Engineer",
  description:
    "Mikel Arnaiz is a Senior Frontend Engineer based in Spain with 10+ years of experience building web products with TypeScript, React, and Next.js.",
  alternates: { canonical: "https://mikel.dev/" },
};

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header shell">
        <a className="wordmark" href="/" aria-current="page">
          mikel.dev
        </a>
      </header>
      <main className="site-main shell" id="main-content" tabIndex={-1}>
        <p className="intro-name">Mikel Arnaiz</p>
        <h1>Senior Frontend Engineer</h1>
        <p className="intro-positioning">
          I build fast, reliable web products with a focus on frontend
          architecture, UI details, and developer experience.
        </p>

        <dl className="intro-facts">
          <div>
            <dt>Experience</dt>
            <dd>10+ years</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>Spain · Remote</dd>
          </div>
          <div>
            <dt>Core stack</dt>
            <dd className="intro-stack">TypeScript&nbsp;· React&nbsp;· Next.js</dd>
          </div>
          <div>
            <dt>Profiles</dt>
            <dd className="profile-links">
              <ProfileLinks />
            </dd>
          </div>
        </dl>

        <div className="home-description">
          <section>
            <h2>How I work</h2>
            <div className="work-principles">
              <div>
                <h3>Frontend architecture</h3>
                <p>
                  I use TypeScript to make large codebases easier to understand
                  and change. I use functional patterns when they keep logic
                  small and easy to test.
                </p>
              </div>
              <div>
                <h3>UX precision</h3>
                <p>
                  I work with designers to spot inconsistencies and edge cases
                  in Figma, then carry that attention to spacing, typography,
                  motion, and interactions into the browser.
                </p>
              </div>
              <div>
                <h3>Developer experience</h3>
                <p>
                  I look for friction in build times, CI pipelines, and shared
                  tooling. When the problem is still vague, I take the
                  initiative to pin it down and make an improvement.
                </p>
              </div>
              <div>
                <h3>Communication</h3>
                <p>
                  On remote teams, I share context and decisions with design,
                  product, and engineering through docs, Slack, and written
                  proposals. I switch to a quick call when it helps us make a
                  decision or unblock the work.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2>Collaboration</h2>
            <p>
              I’m looking to work with teams that value sound engineering and
              thoughtful user experiences.
            </p>
          </section>
        </div>
      </main>
      <footer className="site-footer">
        <div className="shell">
          <div className="footer-contact">
            <div>
              <h2>Reach out</h2>
              <a className="contact-link" href={`mailto:${email}`}>
                {email}
              </a>
            </div>
            <nav className="profile-links" aria-label="Profiles">
              <ProfileLinks />
            </nav>
          </div>
          <p className="footer-wordmark">mikel.dev</p>
        </div>
      </footer>
    </>
  );
}
