import React, { useState } from 'react';
import { Mail, Send, ExternalLink } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { SOCIAL_LINKS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function Contact() {
  const [sectionRef, isVisible] = useScrollReveal();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [feedback, setFeedback] = useState(null);

  const hasEmail = Boolean(SOCIAL_LINKS.email.address);
  const hasLinkedin = Boolean(SOCIAL_LINKS.linkedin.url);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFeedback({
        type: 'error',
        text: 'Please fill in your name, email address, and message before sending.',
      });
      return;
    }

    if (hasEmail) {
      const mailtoSubject = encodeURIComponent(
        formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`
      );
      const mailtoBody = encodeURIComponent(
        `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
      );
      window.location.href = `mailto:${SOCIAL_LINKS.email.address}?subject=${mailtoSubject}&body=${mailtoBody}`;
      setFeedback({
        type: 'success',
        text: 'Opening your email client with your message pre-filled. Thank you for reaching out!',
      });
    } else {
      setFeedback({
        type: 'info',
        text: 'Message validated! Add your email address in src/data/portfolioData.js (or connect Formspree/EmailJS) to route submissions directly to your inbox.',
      });
    }

    setFormData(INITIAL_FORM);
  };

  return (
    <section id="contact" className="section section-alt">
      <div ref={sectionRef} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">07 / Connect</span>
          <h2 className="section-title">Contact Me</h2>
          <p className="section-subtitle">
            Interested in software development internships, collaborative projects, or connecting? Send a message below.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-list">
            {/* Email Card */}
            <div className="contact-card">
              <div className="icon-badge" aria-hidden="true">
                <Mail size={20} />
              </div>
              <div className="contact-card-meta">
                <span className="contact-label">Email</span>
                {hasEmail ? (
                  <a href={`mailto:${SOCIAL_LINKS.email.address}`} className="contact-value">
                    {SOCIAL_LINKS.email.address}
                  </a>
                ) : (
                  <>
                    <span className="contact-value">{SOCIAL_LINKS.email.displayValue}</span>
                    <span className="placeholder-tag">Editable in portfolioData.js</span>
                  </>
                )}
              </div>
            </div>

            {/* GitHub Card */}
            <a
              href={SOCIAL_LINKS.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <div className="icon-badge" aria-hidden="true">
                <FaGithub size={20} />
              </div>
              <div className="contact-card-meta">
                <span className="contact-label">GitHub</span>
                <span className="contact-value">{SOCIAL_LINKS.github.displayValue}</span>
              </div>
              <ExternalLink size={16} color="var(--text-muted)" aria-hidden="true" />
            </a>

            {/* LinkedIn Card */}
            {hasLinkedin ? (
              <a
                href={SOCIAL_LINKS.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
              >
                <div className="icon-badge" aria-hidden="true">
                  <FaLinkedinIn size={20} />
                </div>
                <div className="contact-card-meta">
                  <span className="contact-label">LinkedIn</span>
                  <span className="contact-value">{SOCIAL_LINKS.linkedin.displayValue}</span>
                </div>
                <ExternalLink size={16} color="var(--text-muted)" aria-hidden="true" />
              </a>
            ) : (
              <div className="contact-card">
                <div className="icon-badge" aria-hidden="true">
                  <FaLinkedinIn size={20} />
                </div>
                <div className="contact-card-meta">
                  <span className="contact-label">LinkedIn</span>
                  <span className="contact-value">{SOCIAL_LINKS.linkedin.displayValue}</span>
                  <span className="placeholder-tag">Editable in portfolioData.js</span>
                </div>
              </div>
            )}
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Internship opportunity, project collaboration..."
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              <Send size={17} />
              <span>Send Message</span>
            </button>

            {feedback && (
              <div className="form-feedback" role="status" aria-live="polite">
                {feedback.text}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
