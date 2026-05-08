import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <span>Arathy A M · Senior Frontend Engineer</span>
      <span>Bengaluru, India · {new Date().getFullYear()}</span>
    </footer>
  );
}
