'use client';

import styles from './About.module.css';

const metrics = [
  { value: '3+', label: 'Años de experiencia' },
  { value: '20+', label: 'Proyectos completados' },
  { value: '10+', label: 'Tecnologías dominadas' },
  { value: '100%', label: 'Compromiso con calidad' },
];

export default function About() {
  return (
    <section id="sobre-mi" className={styles.about}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.prefix}>&gt;</span> SOBRE_MÍ
        </h2>

        <div className={styles.terminal}>
          <div className={styles.terminalHeader}>
            <span className={styles.dot}></span>
            <span className={styles.dot}></span>
            <span className={styles.dot}></span>
            <span className={styles.terminalTitle}>facundo@portfolio:~</span>
          </div>
          
          <div className={styles.terminalBody}>
            <p className={styles.logLine}>
              <span className={styles.timestamp}>[2026-04-14 10:00:00]</span>
              <span className={styles.command}> INFO:</span> Iniciando perfil profesional...
            </p>
            
            <p className={styles.bio}>
              Desarrollador Full Stack apasionado por crear experiencias web que combinan 
              funcionalidad robusta con interfaces intuitivas. Mi enfoque combina el 
              backend escalable con frontend elegante, siempre buscando la mejor 
              experiencia para el usuario final.
            </p>
            
            <p className={styles.logLine}>
              <span className={styles.timestamp}>[2026-04-14 10:00:01]</span>
              <span className={styles.command}> INFO:</span> Cargando métricas del sistema...
            </p>
          </div>
        </div>

        <div className={styles.metrics}>
          {metrics.map((metric, index) => (
            <div key={index} className={styles.metricCard}>
              <span className={styles.metricValue}>{metric.value}</span>
              <span className={styles.metricLabel}>{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
