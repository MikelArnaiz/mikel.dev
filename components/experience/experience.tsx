import type { Role } from "../../app/about/cv";
import styles from "./experience.module.scss";

export function Experience({ roles }: { roles: readonly Role[] }) {
  return (
    <div className={styles.experience}>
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
          <article className={styles.job} key={employer}>
            <header>
              <h3>{employer}</h3>
              <p className={styles.jobTitle}>{title}</p>
              <p className={styles.jobDates}>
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
                <p className={styles.jobDescription}>{description}</p>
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
              <p className={styles.jobTechnologies}>
                <strong>Tech:</strong> {technologies}
              </p>
            )}
          </article>
        ),
      )}
    </div>
  );
}
