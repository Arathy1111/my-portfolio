import { useFadeUp } from '../../hooks/useFadeUp';
import type { DsItem } from '../../data/designSystems';
import styles from './DsCard.module.css';

interface DsCardProps {
  item: DsItem;
}

export function DsCard({ item }: DsCardProps) {
  const ref = useFadeUp<HTMLDivElement>();

  return (
    <div ref={ref} className={`${styles.card} fade-up`}>
      <div className={styles.icon} aria-hidden="true">{item.icon}</div>
      <div className={styles.title}>{item.title}</div>
      <p className={styles.description}>{item.description}</p>
    </div>
  );
}
