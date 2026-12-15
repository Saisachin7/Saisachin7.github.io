import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, X, Eye } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

/**
 * Reusable ProjectCard component.
 * Add new project entries in `src/data/portfolioData.js` to render additional cards.
 */
function ProjectCard({ project, isCompact = false }) {
  const [modalMode, setModalMode] = useState(null);

  const hasLiveUrl = Boolean(project.liveUrl);
  const hasGithubUrl = Boolean(project.githubUrl);

  return (
    <>
      <article className={`project-card ${isCompact ? 'is-compact' : ''}`}>
        <div className="project-media">
          <img src={project.image} alt={project.imageAlt || project.title} loading="lazy" />
        </div>

        <div className="project-body">
          <div>
            {project.category && <span className="project-category">{project.category}</span>}
            <h3 className="project-title">{project.title}</h3>
          </div>

          <p className="project-desc">{project.description}</p>

          {project.features && project.features.length > 0 && (
            <ul className="project-features" aria-label={`${project.title} key features`}>
              {project.features.map((feature) => (
                <li key={feature}>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="tech-stack" aria-label="Technologies used">
            {project.technologies.map((tech) => (
              <span key={tech} className="tech-pill">
                {tech}
              </span>
            ))}
          </div>

          <div className="project-actions">
            {hasLiveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <ExternalLink size={16} />
                <span>View Project</span>
              </a>
            ) : (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setModalMode('live')}
              >
                <Eye size={16} />
                <span>View Project</span>
              </button>
            )}

            {hasGithubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <FaGithub size={16} />
                <span>GitHub</span>
              </a>
            ) : (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setModalMode('github')}
              >
                <FaGithub size={16} />
                <span>GitHub</span>
              </button>
            )}
          </div>
        </div>
      </article>

      {modalMode && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${project.id}`}
          onClick={() => setModalMode(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="project-category">{project.category}</span>
                <h3 id={`modal-title-${project.id}`}>{project.title}</h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setModalMode(null)}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
            </div>

            <img
              src={project.image}
              alt={project.imageAlt || project.title}
              style={{ borderRadius: '12px', marginBottom: '1.1rem' }}
            />

            <p className="project-desc" style={{ marginBottom: '1rem' }}>
              {project.description}
            </p>

            <h4 style={{ margin: '0 0 0.55rem', fontSize: '0.95rem' }}>Implemented Features</h4>
            <ul className="project-features" style={{ marginBottom: '1.15rem' }}>
              {project.features.map((feature) => (
                <li key={feature}>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="form-feedback">
              {modalMode === 'live'
                ? 'Live Demo URL placeholder: Add your deployed link to `liveUrl` in src/data/portfolioData.js when ready.'
                : 'Repository URL placeholder: Add the specific project repository URL to `githubUrl` in src/data/portfolioData.js when ready.'}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ProjectCard;
