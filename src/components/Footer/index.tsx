'use client';

import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.copyright}>
          © {currentYear} Facundo Sura
        </p>
        
        <p className={styles.status}>
          <span className={styles.statusDot}></span>
          SYSTEM ONLINE
        </p>
        
        <p className={styles.build}>
          BUILD 2026
        </p>
      </div>
    </footer>
  );
}
