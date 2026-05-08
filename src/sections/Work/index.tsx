import { SectionTag } from '../../components/SectionTag';
import { WorkCard } from '../../components/WorkCard';
import { projects } from '../../data/projects';
import styles from './Work.module.css';

export function Work() {
  return (
    <section id="work" className={styles.work}>
      <SectionTag label="Selected Work" />
      <h2 className={styles.title}>
        Enterprise projects<br />at scale.
      </h2>
      <div className={styles.grid}>
        {projects.map((project) => (
          <WorkCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
