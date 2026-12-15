import React, { useState } from 'react';
import { Download, Eye, FileText, X } from 'lucide-react';
import { EDUCATION, EXPERIENCE, PERSONAL_INFO, RESUME_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

function Resume() {
  const [sectionRef, isVisible] = useScrollReveal();
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <section id="resume" className="section">
      <div ref={sectionRef} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="resume-banner">
          <div className="resume-info">
            <span className="section-eyebrow">06 / Curriculum Vitae</span>
            <h2>{RESUME_INFO.heading}</h2>
            <p>{RESUME_INFO.description}</p>
            {RESUME_INFO.isPlaceholder && (
              <p className="resume-note">
                Placeholder PDF active — replace public/resume/Sai_Sachin_M_Resume_Placeholder.pdf with your official resume.
              </p>
            )}
          </div>

          <div className="resume-actions">
            <a
              href={RESUME_INFO.fileUrl}
              download={RESUME_INFO.downloadFileName}
              className="btn btn-primary"
            >
              <Download size={17} />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setPreviewOpen(true)}
            >
              <Eye size={17} />
              <span>View Resume</span>
            </button>
          </div>
        </div>
      </div>

      {previewOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={() => setPreviewOpen(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <FileText size={22} color="var(--accent-primary)" />
                <h3 id="resume-modal-title">Resume Preview (Placeholder)</h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close resume preview"
              >
                <X size={18} />
              </button>
            </div>

            <div className="form-feedback" style={{ marginTop: 0, marginBottom: '1.25rem' }}>
              This is a placeholder preview showing only your verified portfolio details. Replace{' '}
              <code>public/resume/Sai_Sachin_M_Resume_Placeholder.pdf</code> with your official PDF
              resume.
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.35rem' }}>
              <div>
                <strong>{PERSONAL_INFO.name}</strong>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  {PERSONAL_INFO.professionalTitle}
                </div>
              </div>
              <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                <strong>Education:</strong> {EDUCATION[0].degree} in {EDUCATION[0].department} (
                {EDUCATION[0].specialization}) — {EDUCATION[0].institution}
              </div>
              <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                <strong>Internship:</strong> {EXPERIENCE[0].role} at {EXPERIENCE[0].company} (
                {EXPERIENCE[0].duration}) — {EXPERIENCE[0].project}
              </div>
              <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                <strong>GitHub:</strong>{' '}
                <a
                  href={SOCIAL_LINKS.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--accent-primary)', textDecoration: 'underline' }}
                >
                  {SOCIAL_LINKS.github.displayValue}
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <a
                href={RESUME_INFO.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Eye size={16} />
                <span>Open PDF in New Tab</span>
              </a>
              <a
                href={RESUME_INFO.fileUrl}
                download={RESUME_INFO.downloadFileName}
                className="btn btn-secondary"
              >
                <Download size={16} />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Resume;
