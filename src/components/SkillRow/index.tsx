import styles from './SkillRow.module.css';

interface SkillRowProps {
  category: string;
  tags: string;
}

export function SkillRow({ category, tags }: SkillRowProps) {
  return (
    <div className={styles.row}>
      <span className={styles.category}>{category}</span>
      <span className={styles.tags}>{tags}</span>
    </div>
  );
}
