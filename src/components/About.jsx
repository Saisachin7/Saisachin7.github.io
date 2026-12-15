import React from 'react';
import { Code2, Terminal, BrainCircuit, Globe } from 'lucide-react';
import { ABOUT_INFO, EDUCATION } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const FOCUS_ICONS = {
  code: Code2,
  terminal: Terminal,
  brain: BrainCircuit,
  globe: Globe,
};

function About() {
  const [sectionRef, isVisible] = useScrollReveal();
  const edu = EDUCATION[0];

  return (
    <section id="about" className="section section-alt">
      <div ref={sectionRef} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">01 / Background</span>
          <h2 className="section-title">{ABOUT_INFO.heading}</h2>
          <p className="section-subtitle">{ABOUT_INFO.subheading}</p>
        </div>

        <div className="about-grid">
          <div className="about-text-card">
            {ABOUT_INFO.paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}

            {edu && (
              <div className="about-edu-summary">
                <div className="meta-item">
                  <span className="meta-label">Institution</span>
                  <span className="meta-value">{edu.institution}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Degree</span>
                  <span className="meta-value">{edu.degree}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Department</span>
                  <span className="meta-value">{edu.department}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Specialization</span>
                  <span className="meta-value">{edu.specialization}</span>
                </div>
              </div>
            )}
          </div>

          <div className="focus-grid">
            {ABOUT_INFO.focusAreas.map((area) => {
              const IconComponent = FOCUS_ICONS[area.iconKey] || Code2;
              return (
                <article key={area.title} className="focus-card">
                  <div className="icon-badge" aria-hidden="true">
                    <IconComponent size={20} />
                  </div>
                  <div>
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
