import styles from './Navbar.module.css';

const navLinks = [
  { href: '#about',   label: 'About' },
  { href: '#work',    label: 'Work' },
  { href: '#systems', label: 'Systems' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  return (
    <nav className={styles.nav} aria-label="Main navigation">
      <a href="#hero" className={styles.logo}>Arathy A M</a>
      <ul className={styles.links}>
        {navLinks.map(({ href, label }) => (
          <li key={href}>
            <a href={href} className={styles.link}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
