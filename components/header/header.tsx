import clsx from "clsx";
import Link from "next/link";
import { email } from "../../constants/contact";
import layout from "../../styles/layout.module.scss";
import styles from "./header.module.scss";

export function Header({ current }: { current: "home" | "about" }) {
  return (
    <>
      <a className={styles.skipLink} href="#main-content">
        Skip to content
      </a>
      <header className={clsx(styles.header, layout.shell)}>
        <Link
          className={styles.wordmark}
          href="/"
          aria-current={current === "home" ? "page" : undefined}
        >
          mikel.dev
        </Link>
        <nav className={styles.nav} aria-label="Primary">
          <Link
            className={styles.link}
            href="/about"
            aria-current={current === "about" ? "page" : undefined}
          >
            About<span className={styles.desktopOnly}> &amp; CV</span>
          </Link>
          <a
            className={clsx(styles.link, styles.desktopOnly)}
            href={`mailto:${email}`}
          >
            Contact
          </a>
        </nav>
      </header>
    </>
  );
}
