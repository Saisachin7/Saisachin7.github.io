import React from 'react';
import { Briefcase, FolderKanban } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

function Experience() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="experience" className="section">
      <div ref={sectionRef} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">04 / Experience</span>
          <h2 className="section-title">Internship &amp; Industry Exposure</h2>
          <p className="section-subtitle">
            Hands-on application development experience in a real engineering environment.
          </p>
        </div>

        <div className="timeline">
          {EXPERIENCE.map((item) => (
            <article key={item.id} className="timeline-item">
              <div className="timeline-dot" aria-hidden="true" />
              <div className="timeline-card">
                <div className="timeline-top">
                  <div>
                    <h3 className="timeline-role">{item.role}</h3>
                    <p className="timeline-org">{item.company}</p>
                  </div>
                  <span className="duration-badge">
                    <Briefcase size={14} aria-hidden="true" />
                    <span>Duration: {item.duration}</span>
                  </span>
                </div>

                {item.project && (
                  <div className="timeline-project-tag">
                    <FolderKanban size={15} aria-hidden="true" />
                    <span>Project: {item.project}</span>
                  </div>
                )}

                <p className="timeline-desc">{item.description}</p>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="timeline-list">
                    {item.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
