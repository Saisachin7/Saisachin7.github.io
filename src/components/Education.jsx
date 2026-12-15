import React from 'react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

function Education() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="education" className="section section-alt">
      <div ref={sectionRef} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">05 / Academics</span>
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">
            Academic foundation in Computer Science, Artificial Intelligence, and Machine Learning.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {EDUCATION.map((edu) => (
            <article key={edu.id} className="education-card">
              <div className="edu-icon-box" aria-hidden="true">
                <GraduationCap size={26} />
              </div>

              <div>
                <div className="timeline-top" style={{ marginBottom: '0.35rem' }}>
                  <div>
                    <h3 className="timeline-role">{edu.institution}</h3>
                    <p className="timeline-org">{edu.degree}</p>
                  </div>
                  {edu.status && <span className="duration-badge">{edu.status}</span>}
                </div>

                <div className="edu-details-grid">
                  <div className="meta-item">
                    <span className="meta-label">Department</span>
                    <span className="meta-value">{edu.department}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Specialization</span>
                    <span className="meta-value">{edu.specialization}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
