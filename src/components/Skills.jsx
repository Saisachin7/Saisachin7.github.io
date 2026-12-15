import React from 'react';
import {
  Code,
  Layout,
  Server,
  Database,
  Sparkles,
  Puzzle,
  Brain,
  Cpu,
} from 'lucide-react';
import {
  SiPython,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiGit,
  SiGithub,
} from 'react-icons/si';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const CATEGORY_ICONS = {
  programming: Code,
  frontend: Layout,
  backend: Server,
  database: Database,
  other: Sparkles,
};

const SKILL_ICONS = {
  python: SiPython,
  javascript: SiJavascript,
  html: SiHtml5,
  css: SiCss,
  react: SiReact,
  nodejs: SiNodedotjs,
  express: SiExpress,
  mysql: SiMysql,
  sql: Database,
  git: SiGit,
  github: SiGithub,
  puzzle: Puzzle,
  ai: Brain,
  ml: Cpu,
};

function Skills() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="skills" className="section">
      <div ref={sectionRef} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">02 / Capabilities</span>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Core languages, web technologies, databases, and engineering concepts I work with.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category) => {
            const CategoryIcon = CATEGORY_ICONS[category.id] || Code;

            return (
              <article key={category.id} className="skill-category-card">
                <div className="skill-cat-header">
                  <div className="icon-badge" aria-hidden="true">
                    <CategoryIcon size={20} />
                  </div>
                  <h3>{category.title}</h3>
                </div>

                <p className="skill-cat-desc">{category.description}</p>

                <div className="skill-tags" role="list" aria-label={`${category.title} skills`}>
                  {category.skills.map((skill) => {
                    const SkillIcon = SKILL_ICONS[skill.iconKey] || Code;
                    return (
                      <span key={skill.name} className="skill-tag" role="listitem">
                        <SkillIcon size={15} aria-hidden="true" />
                        <span>{skill.name}</span>
                      </span>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
