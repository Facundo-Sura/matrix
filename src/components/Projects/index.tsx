'use client';

import { projects } from '@/data/projects';
import styles from './Projects.module.css';

interface ProjectCardProps {
  name: string;
  description: string;
  demoUrl: string;
  codeUrl: string;
  year: number;
}

function ProjectCard({ name, description, demoUrl, codeUrl, year }: ProjectCardProps) {
  return (
    <article className={styles.card} tabIndex={0}>
      <div className={styles.cardHeader}>
        <span className={styles.fileIcon}>📄</span>
        <span className={styles.fileName}>{name}</span>
        <span className={styles.fileYear}>{year}</span>
      </div>
      
      <div className={styles.cardBody}>
        <p className={styles.description}>{description}</p>
      </div>
      
      <div className={styles.cardFooter}>
        <a 
          href={demoUrl} 
          className={styles.button}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ver demo de ${name}`}
        >
          [VER DEMO]
        </a>
        <a 
          href={codeUrl} 
          className={styles.button}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ver código de ${name}`}
        >
          [VER CÓDIGO]
        </a>
      </div>
    </article>
  );
}

export default function Projects() {
  // Sort projects by year descending (newest first)
  const sortedProjects = [...projects].sort((a, b) => b.year - a.year);

  return (
    <section id="proyectos" className={styles.projects}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.prefix}>&gt;</span> PROYECTOS
        </h2>
        
        <div className={styles.grid}>
          {sortedProjects.map((project) => (
            <ProjectCard
              key={project.id}
              name={project.name}
              description={project.description}
              demoUrl={project.demoUrl}
              codeUrl={project.codeUrl}
              year={project.year}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
