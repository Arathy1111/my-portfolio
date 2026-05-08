import styles from './Button.module.css';

interface ButtonProps {
  href: string;
  variant?: 'primary' | 'ghost';
  children: React.ReactNode;
}

export function Button({ href, variant = 'primary', children }: ButtonProps) {
  return (
    <a href={href} className={styles[variant]}>
      {children}
    </a>
  );
}
