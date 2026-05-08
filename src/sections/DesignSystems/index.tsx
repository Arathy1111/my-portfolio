import { SectionTag } from '../../components/SectionTag';
import { DsCard } from '../../components/DsCard';
import { designSystems } from '../../data/designSystems';
import styles from './DesignSystems.module.css';

export function DesignSystems() {
  return (
    <section id="systems" className={styles.section}>
      <SectionTag label="Design Systems" />
      <h2 className={styles.title}>My specialisation.</h2>
      <div className={styles.grid}>
        {designSystems.map((item) => (
          <DsCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
