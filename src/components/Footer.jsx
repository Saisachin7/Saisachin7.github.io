import React from 'react';
import { ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          &copy; {currentYear} {PERSONAL_INFO.name}. Built with React &amp; SCSS.
        </p>

        <div className="footer-links">
          <a
            href={SOCIAL_LINKS.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label="GitHub profile"
          >
            <FaGithub size={18} />
          </a>

          {SOCIAL_LINKS.linkedin.url ? (
            <a
              href={SOCIAL_LINKS.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="LinkedIn profile"
            >
              <FaLinkedinIn size={18} />
            </a>
          ) : (
            <a
              href="#contact"
              className="icon-btn"
              aria-label="LinkedIn placeholder in Contact section"
              title="Configure LinkedIn URL in src/data/portfolioData.js"
            >
              <FaLinkedinIn size={18} />
            </a>
          )}

          <a href="#home" className="icon-btn" aria-label="Back to top" title="Back to top">
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
