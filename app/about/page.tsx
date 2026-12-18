import type { Metadata } from "next";
import { Fragment } from "react";
import { Header } from "../../components/header";
import {
  earlierExperience,
  introduction,
  professionalExperience,
  skills,
  summary,
  type Role,
} from "./experience";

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
                {typeof end === "string" ? (
                  end
                ) : (
                  <time dateTime={end.dateTime}>{end.label}</time>
                )}
                {location && ` · ${location}`}
              </p>
              {description && (
                <p className="cv-job-description">{description}</p>
              )}
            </header>
            <ul>
              {achievements.map(({ label, text }) => (
                <li key={label}>
                  <strong>{label}.</strong> {text}
                </li>
              ))}
            </ul>
            {technologies && (
              <p className="cv-job-technologies">
                <strong>Tech:</strong> {technologies}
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
          <h1>{introduction.name}</h1>
          <p className="cv-role">{introduction.title}</p>
          <p className="cv-location">{introduction.details}</p>
          <p>
            {introduction.links.map(({ label, href }, index) => (
              <Fragment key={href}>
                {index > 0 && " · "}
                <a className="cv-email" href={href}>
                  {label}
                </a>
              </Fragment>
            ))}
          </p>
        </header>

        <section className="cv-section" aria-labelledby="summary-heading">
          <h2 id="summary-heading">Summary</h2>
          <div className="cv-summary">
            {summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="cv-section" aria-labelledby="skills-heading">
          <h2 id="skills-heading">Skills</h2>
          <dl className="cv-skills">
            {skills.map(({ label, text }) => (
              <div key={label}>
                <dt>
                  <strong>{label}.</strong>
                </dt>{" "}
                <dd>{text}</dd>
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
            <h2 id="early-career-heading">Early career</h2>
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
