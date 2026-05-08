import { SectionTag } from '../../components/SectionTag';
import { SkillRow } from '../../components/SkillRow';
import { skills } from '../../data/skills';
import styles from './About.module.css';

export function About() {
  return (
    <section id="about" className={styles.about}>
      <SectionTag label="About" />
      <div className={styles.grid}>
        <div>
          <p className={styles.text}>
            I'm a Senior Frontend Engineer and Design Technologist specialising
            in design language systems, reusable component libraries, and the
            bridge between design and engineering.
          </p>
          <p className={styles.textSmall}>
            With 6+ years in React and 5+ in Angular, I've delivered scalable
            UI platforms for global enterprises — from Boeing's aviation design
            system to Bayer's global agriculture platform and Qatar Airways'
            booking flows.
          </p>
          <p className={styles.detail}>
            Based in Bengaluru, India · Open to remote &amp; hybrid roles
          </p>
        </div>
        <div>
          {skills.map((s) => (
            <SkillRow key={s.category} category={s.category} tags={s.tags} />
          ))}
        </div>
      </div>
    </section>
  );
}
