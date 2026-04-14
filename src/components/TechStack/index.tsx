'use client';

import { technologies } from '@/data/projects';
import styles from './TechStack.module.css';

interface TechTagProps {
  name: string;
}

function TechTag({ name }: TechTagProps) {
  return (
    <span className={styles.tag} tabIndex={0} role="text" aria-label={`Tecnología: ${name}`}>
      {name}
    </span>
  );
}

export default function TechStack() {
  return (
    <section id="tecnologias" className={styles.techStack}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.prefix}>&gt;</span> STACK_TECNOLÓGICO
        </h2>

        <div className={styles.panels}>
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <span className={styles.panelIcon}>◈</span>
              <h3 className={styles.panelTitle}>FRONTEND</h3>
            </div>
            <div className={styles.panelBody}>
              <div className={styles.tags}>
                {technologies.frontend.map((tech) => (
                  <TechTag key={tech} name={tech} />
                ))}
              </div>
            </div>
          </div>

          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <span className={styles.panelIcon}>◈</span>
              <h3 className={styles.panelTitle}>BACKEND</h3>
            </div>
            <div className={styles.panelBody}>
              <div className={styles.tags}>
                {technologies.backend.map((tech) => (
                  <TechTag key={tech} name={tech} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
