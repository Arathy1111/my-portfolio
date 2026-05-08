import { SectionTag } from '../../components/SectionTag';
import styles from './Contact.module.css';

export function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <SectionTag label="Contact" centered />
      <h2 className={styles.title}>
        Let's build<br />something <em>great.</em>
      </h2>
      <p className={styles.sub}>
        Open to senior frontend, design systems, and design technologist roles.
      </p>
      <div className={styles.links}>
        <a href="mailto:arathym1111@gmail.com" className={styles.link}>
          arathym1111@gmail.com
        </a>
        <a
          href="https://www.linkedin.com/in/arathyam"
          className={styles.link}
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}
