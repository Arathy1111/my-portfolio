import { useFadeUp } from '../../hooks/useFadeUp';
import { MetricItem } from '../MetricItem';
import type { Project } from '../../data/projects';
import styles from './WorkCard.module.css';

interface WorkCardProps {
  project: Project;
}

export function WorkCard({ project }: WorkCardProps) {
  const ref = useFadeUp<HTMLDivElement>();

  return (
    <article ref={ref} className={`${styles.card} fade-up`}>
      <div className={styles.content}>
        <div className={styles.label}>{project.label}</div>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>
        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
        <div className={styles.metrics}>
          {project.metrics.map((m) => (
            <MetricItem key={m.label} value={m.value} label={m.label} />
          ))}
        </div>
      </div>
      <div className={styles.meta}>
        <div className={styles.year}>{project.year}</div>
        <div className={styles.role}>
          {project.role}<br />{project.company}
        </div>
      </div>
    </article>
  );
}
