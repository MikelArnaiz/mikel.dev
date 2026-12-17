import Link from "next/link";
import { email } from "../constants/contact";

export function Header({ current }: { current: "home" | "about" }) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header shell">
        <Link
          className="wordmark"
          href="/"
          aria-current={current === "home" ? "page" : undefined}
        >
          mikel.dev
        </Link>
        <nav className="site-nav" aria-label="Primary">
          <Link
            href="/about"
            aria-current={current === "about" ? "page" : undefined}
          >
            About<span className="site-nav-desktop"> &amp; CV</span>
          </Link>
          <a className="site-nav-desktop" href={`mailto:${email}`}>
            Contact
          </a>
        </nav>
      </header>
    </>
  );
}
