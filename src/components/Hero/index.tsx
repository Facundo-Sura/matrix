'use client';

import { useTypewriter } from '@/hooks/useTypewriter';
import styles from './Hero.module.css';

const phrases = [
  '"Construyendo soluciones digitales desde el kernel hasta la UI."',
];

export default function Hero() {
  const { displayText } = useTypewriter({
    phrases,
    typingSpeed: 40,
    deletingSpeed: 30,
    pauseDuration: 3000,
  });

  const handleCTAClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#proyectos');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          <span className={styles.prompt}>&gt;</span> FULL STACK DEVELOPER
          <span className={styles.cursor}>_</span>
        </h1>
        
        <p className={styles.subtitle}>
          {displayText}
          <span className={styles.typewriterCursor}>█</span>
        </p>

        <a 
          href="#proyectos" 
          className={styles.cta}
          onClick={handleCTAClick}
        >
          <span className={styles.ctaPrefix}>&gt;</span> INICIAR SISTEMA
        </a>
      </div>
    </section>
  );
}
