import clsx from "clsx";
import type { Metadata } from "next";
import { Fragment } from "react";
import { Experience } from "../../components/experience/experience";
import { Header } from "../../components/header/header";
import { aboutCopy, siteLocale } from "../../constants/site";
import layout from "../../styles/layout.module.scss";
import styles from "./about.module.scss";
import {
  earlierExperience,
  introduction,
  professionalExperience,
  skills,
  summary,
} from "./cv";

export const metadata: Metadata = {
  title: `${aboutCopy.title} | Mikel Arnaiz`,
  description: aboutCopy.description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    siteName: "mikel.dev",
    locale: siteLocale,
    url: "/about",
  },
  // The About copy is awaiting approval for publication.
  robots: { index: false },
};

export default function About() {
  return (
    <>
      <Header current="about" />
      <main
        className={clsx(layout.main, styles.main, layout.shell)}
        id="main-content"
        tabIndex={-1}
      >
        <header>
          <h1>{introduction.name}</h1>
          <p className={styles.role}>{introduction.title}</p>
          <p className={styles.location}>{introduction.details}</p>
          <p>
            {introduction.links.map(({ label, href }, index) => (
              <Fragment key={href}>
                {index > 0 && " · "}
                <a className={styles.email} href={href}>
                  {label}
                </a>
              </Fragment>
            ))}
          </p>
        </header>

        <section className={styles.section} aria-labelledby="summary-heading">
          <h2 className={styles.heading} id="summary-heading">
            Summary
          </h2>
          <div className={styles.summary}>
            {summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="skills-heading">
          <h2 className={styles.heading} id="skills-heading">
            Skills
          </h2>
          <dl className={styles.skills}>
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

        <section
          className={styles.section}
          aria-labelledby="experience-heading"
        >
          <h2 className={styles.heading} id="experience-heading">
            Experience
          </h2>
          <Experience roles={professionalExperience} />
        </section>

        {earlierExperience.length > 0 && (
          <section
            className={styles.section}
            aria-labelledby="early-career-heading"
          >
            <h2 className={styles.heading} id="early-career-heading">
              Early career
            </h2>
            <ul className={styles.earlierExperience}>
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
