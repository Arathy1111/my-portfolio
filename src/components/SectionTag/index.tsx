import styles from './SectionTag.module.css';

interface SectionTagProps {
  label: string;
  centered?: boolean;
}

export function SectionTag({ label, centered = false }: SectionTagProps) {
  return (
    <div className={`${styles.tag} ${centered ? styles.centered : ''}`}>
      {label}
    </div>
  );
}
