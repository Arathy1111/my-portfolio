import styles from './MetricItem.module.css';

interface MetricItemProps {
  value: string;
  label: string;
}

export function MetricItem({ value, label }: MetricItemProps) {
  return (
    <div className={styles.metric}>
      <div className={styles.value}>{value}</div>
      <div className={styles.label}>{label}</div>
    </div>
  );
}
