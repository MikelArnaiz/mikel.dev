import clsx from "clsx";
import { email } from "../../constants/contact";
import layout from "../../styles/layout.module.scss";
import styles from "./footer.module.scss";
import { ProfileLinks } from "../profile-links/profile-links";
import profileStyles from "../profile-links/profile-links.module.scss";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={layout.shell}>
        <div className={styles.contact}>
          <div>
            <h2 className={styles.heading}>Reach out</h2>
            <a className={styles.link} href={`mailto:${email}`}>
              {email}
            </a>
          </div>
          <nav
            className={clsx(profileStyles.group, profileStyles.footer)}
            aria-label="Profiles"
          >
            <ProfileLinks />
          </nav>
        </div>
        <p className={styles.wordmark}>mikel.dev</p>
      </div>
    </footer>
  );
}
