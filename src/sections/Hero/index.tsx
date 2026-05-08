import { Button } from '../../components/Button';
import { StatItem } from '../../components/StatItem';
import { stats } from '../../data/stats';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.bg} aria-hidden="true" />
      <div className={styles.tag}>Senior Frontend Engineer</div>
      <h1 className={styles.name}>
        Building systems<br />that <em>scale.</em>
      </h1>
      <p className={styles.sub}>
        9+ years crafting enterprise UI platforms, design language systems, and
        high-performance web experiences across aviation, telecom, healthcare,
        and agriculture.
      </p>
      <div className={styles.cta}>
        <Button href="#work" variant="primary">View Work</Button>
        <Button href="#contact" variant="ghost">Get in touch</Button>
      </div>
      <div className={styles.stats} aria-label="Key stats">
        {stats.map((s) => (
          <StatItem key={s.label} value={s.value} label={s.label} />
        ))}
      </div>
    </section>
  );
}
