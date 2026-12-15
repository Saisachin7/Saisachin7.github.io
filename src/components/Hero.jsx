import React from 'react';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { PERSONAL_INFO, RESUME_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { useTypingEffect } from '../hooks/useTypingEffect';

function Hero() {
  const typedRole = useTypingEffect(PERSONAL_INFO.typingRoles);
  const hasLinkedin = Boolean(SOCIAL_LINKS.linkedin.url);

  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-orb hero-orb-2" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            <span>Open to Software &amp; AI/ML Internships</span>
          </div>

          <p className="hero-greeting">{PERSONAL_INFO.heroGreeting}</p>
          <h1 className="hero-title">{PERSONAL_INFO.heroHeadline}</h1>

          <div className="hero-role-row" aria-live="polite">
            <span className="hero-role-primary">{typedRole}</span>
            <span className="typing-cursor" aria-hidden="true" />
          </div>

          <p className="hero-tagline">{PERSONAL_INFO.heroSubtitle}</p>

          <p className="hero-description">{PERSONAL_INFO.introduction}</p>

          <div className="hero-cta-group">
            <a href="#projects" className="btn btn-primary">
              <span>View My Projects</span>
              <ArrowRight size={17} />
            </a>

            <a
              href={RESUME_INFO.fileUrl}
              download={RESUME_INFO.downloadFileName}
              className="btn btn-secondary"
            >
              <Download size={17} />
              <span>Download Resume</span>
            </a>

            <a href="#contact" className="btn btn-ghost">
              <Mail size={17} />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={SOCIAL_LINKS.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="GitHub Profile (Saisachin7)"
            >
              <FaGithub size={17} />
              <span>@{SOCIAL_LINKS.github.username}</span>
            </a>

            {hasLinkedin ? (
              <a
                href={SOCIAL_LINKS.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedinIn size={17} />
                <span>LinkedIn</span>
              </a>
            ) : (
              <a
                href="#contact"
                className="social-pill"
                aria-label="LinkedIn Profile Placeholder - go to Contact section"
                title="Add your LinkedIn URL in src/data/portfolioData.js"
              >
                <FaLinkedinIn size={17} />
                <span>LinkedIn (Add URL)</span>
              </a>
            )}
          </div>
        </div>

        <div className="hero-visual">
          <div className="profile-frame">
            <img
              src={PERSONAL_INFO.profileImage}
              alt={PERSONAL_INFO.profileImageAlt}
              className="profile-img"
              width="340"
              height="340"
            />
            <div className="profile-caption">
              <span>B.E. CSE (AI &amp; ML)</span>
              <span>@{SOCIAL_LINKS.github.username}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
