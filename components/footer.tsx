import { email } from "../constants/contact";
import { ProfileLinks } from "./profile-links";

export function Footer() {
  return (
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
  );
}
