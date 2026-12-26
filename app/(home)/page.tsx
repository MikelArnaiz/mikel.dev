import clsx from "clsx";
import type { Metadata } from "next";
import { ButtonAnchor, ButtonLink } from "../../components/button/button";
import { Header } from "../../components/header/header";
import { ProfileLinks } from "../../components/profile-links/profile-links";
import profileStyles from "../../components/profile-links/profile-links.module.scss";
import layout from "../../styles/layout.module.scss";
import styles from "./home.module.scss";

export const metadata: Metadata = {
  title: "Mikel Arnaiz | Senior Frontend Engineer",
  description:
    "Mikel Arnaiz is a Senior Frontend Engineer based in Spain with 10+ years of experience building web products with TypeScript, React, and Next.js.",
  alternates: { canonical: "https://mikel.dev/" },
};

const SHOW_REPOSITORY_CALLOUT = false;

export default function Home() {
  return (
    <>
      <Header current="home" />
      <main
        className={clsx(layout.main, layout.shell)}
        id="main-content"
        tabIndex={-1}
      >
        <p className={styles.introName}>Mikel Arnaiz</p>
        <h1>Senior Frontend Engineer</h1>
        <p className={styles.introPositioning}>
          I build fast, reliable web products with a focus on frontend
          architecture, UI details, and developer experience.
        </p>

        <div className={styles.actions}>
          <ButtonLink href="/about">View CV</ButtonLink>
        </div>

        <dl className={styles.introFacts}>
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
            <dd className={styles.stack}>
              TypeScript&nbsp;· React&nbsp;· Next.js
            </dd>
          </div>
          <div>
            <dt>Profiles</dt>
            <dd className={profileStyles.group}>
              <ProfileLinks />
            </dd>
          </div>
        </dl>

        <div className={styles.sections}>
          <section className={styles.howIWork}>
            <h2 className={styles.heading}>How I work</h2>
            <div className={styles.principles}>
              <div>
                <h3 className={styles.title}>Frontend architecture</h3>
                <p className={styles.description}>
                  I use TypeScript to make large codebases easier to understand
                  and change. I use functional patterns when they keep logic
                  small and easy to test.
                </p>
              </div>
              <div>
                <h3 className={styles.title}>UX precision</h3>
                <p className={styles.description}>
                  I work with designers to spot inconsistencies and edge cases
                  in Figma, then carry that attention to spacing, typography,
                  motion, and interactions into the browser.
                </p>
              </div>
              <div>
                <h3 className={styles.title}>Developer experience</h3>
                <p className={styles.description}>
                  I look for friction in build times, CI pipelines, and shared
                  tooling. When the problem is still vague, I take the
                  initiative to pin it down and make an improvement.
                </p>
              </div>
              <div>
                <h3 className={styles.title}>Communication</h3>
                <p className={styles.description}>
                  On remote teams, I share context and decisions with design,
                  product, and engineering through docs, Slack, and written
                  proposals. I switch to a quick call when it helps us make a
                  decision or unblock the work.
                </p>
              </div>
            </div>
          </section>

          <section className={styles.collaboration}>
            <h2 className={styles.heading}>Collaboration</h2>
            <p className={styles.description}>
              I’m looking to work with teams that value sound engineering and
              thoughtful user experiences.
            </p>
          </section>
        </div>

        {SHOW_REPOSITORY_CALLOUT && (
          <section
            className={styles.repositoryCallout}
            aria-labelledby="repository-heading"
          >
            <div>
              <h2 id="repository-heading">Explore the code behind this site</h2>
              <p>
                MIT-licensed source code, CI checks and documented engineering
                decisions.
              </p>
            </div>
            <ButtonAnchor
              variant="secondary"
              href="https://github.com/MikelArnaiz/mikel.dev"
            >
              View on GitHub
            </ButtonAnchor>
          </section>
        )}
      </main>
    </>
  );
}
