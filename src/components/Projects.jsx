import React from 'react';
import { PROJECTS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ProjectCard from './ProjectCard';

function Projects() {
  const [sectionRef, isVisible] = useScrollReveal();
  const isCompactGrid = PROJECTS.length > 1;

  return (
    <section id="projects" className="section section-alt">
      <div ref={sectionRef} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">03 / Featured Work</span>
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">
            Practical software engineered to solve real organizational and workflow needs.
          </p>
        </div>

        <div className={isCompactGrid ? 'projects-grid' : ''}>
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} isCompact={isCompactGrid} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
