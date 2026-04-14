'use client';

import { useState, useEffect, useRef } from 'react';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import styles from './Header.module.css';

const navLinks = [
  { href: '#inicio', label: '#inicio' },
  { href: '#sobre-mi', label: '#sobre-mi' },
  { href: '#tecnologias', label: '#tecnologias' },
  { href: '#proyectos', label: '#proyectos' },
  { href: '#contacto', label: '#contacto' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [logoText, setLogoText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const fullName = 'FACUNDO SURA';
  const typingRef = useRef<NodeJS.Timeout | null>(null);
  
  const activeSection = useScrollSpy({
    sections: navLinks.map((link) => link.href.replace('#', '')),
  });

  // Typing animation for logo
  useEffect(() => {
    let index = 0;
    
    const type = () => {
      if (index < fullName.length) {
        setLogoText(fullName.slice(0, index + 1));
        index++;
        typingRef.current = setTimeout(type, 100);
      } else {
        setIsTypingComplete(true);
      }
    };

    // Start typing after a short delay
    typingRef.current = setTimeout(type, 500);

    return () => {
      if (typingRef.current) {
        clearTimeout(typingRef.current);
      }
    };
  }, []);

  // Handle scroll for header background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <a href="#inicio" className={styles.logo} onClick={(e) => handleNavClick(e, '#inicio')}>
          <span className={styles.bracket}>[</span>
          <span className={styles.logoText}>{logoText}</span>
          <span className={styles.cursor}>{isTypingComplete ? '_' : ''}</span>
          <span className={styles.bracket}>]</span>
        </a>

        <button
          className={`${styles.mobileToggle} ${isMobileMenuOpen ? styles.open : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isMobileMenuOpen}
        >
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
        </button>

        <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.navOpen : ''}`}>
          <ul className={styles.navList}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`${styles.navLink} ${
                    activeSection === link.href.replace('#', '') ? styles.active : ''
                  }`}
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
