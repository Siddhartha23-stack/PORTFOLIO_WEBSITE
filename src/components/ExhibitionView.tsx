import type { FC } from 'react';
import {
  CERTIFICATIONS,
  CONTACT,
  INTRO,
  PROJECTS,
  RESEARCH_TOPICS,
  SKILL_GROUPS,
  TIMELINE,
} from '../data/portfolio';

interface ExhibitionViewProps {
  onNavigate?: (id: string) => void;
}

export const ExhibitionView: FC<ExhibitionViewProps> = ({ onNavigate }) => (
  <div className="exhibition">
    <section className="exhibition__section" id="section-about">
      <h2 className="exhibition__title">ABOUT</h2>
      <img src="/assets/about.jpg" alt="About section visual" loading="lazy" />
      <p className="exhibition__lead">{INTRO.summary}</p>
      <p className="exhibition__meta">{INTRO.academic}</p>
      <p className="exhibition__meta">{INTRO.cgpa}</p>
      <ol className="timeline">
        {TIMELINE.map((entry) => (
          <li key={entry.id} className="timeline__item">
            <span className="timeline__period">{entry.period}</span>
            <h3 className="timeline__title">{entry.title}</h3>
            <p className="timeline__detail">{entry.detail}</p>
          </li>
        ))}
      </ol>
    </section>

    <section className="exhibition__section" id="section-projects">
      <h2 className="exhibition__title">PROJECTS</h2>
      <img src="/assets/projects.jpg" alt="Projects section visual" loading="lazy" />
      <ul className="project-list">
        {PROJECTS.map((project) => (
          <li key={project.id} className="project">
            <h3 className="project__title">{project.title}</h3>
            <p className="project__description">{project.description}</p>
            {project.outcomes.length > 0 && (
              <ul className="project__outcomes">
                {project.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            )}
            <ul className="tag-list">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
            <a className="project__link" href={project.github} target="_blank" rel="noreferrer">
              View repository →
            </a>
          </li>
        ))}
      </ul>
    </section>

    <section className="exhibition__section" id="section-skills">
      <h2 className="exhibition__title">SKILLS</h2>
      <img src="/assets/skills.jpg" alt="Skills section visual" loading="lazy" />
      <div className="skill-groups">
        {SKILL_GROUPS.map((group) => (
          <section key={group.id} className="skill-group">
            <h3 className="skill-group__label">{group.label}</h3>
            <ul className="tag-list">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>

    <section className="exhibition__section" id="section-research">
      <h2 className="exhibition__title">RESEARCH</h2>
      <img src="/assets/research.jpg" alt="Research section visual" loading="lazy" />
      <ul className="research-list">
        {RESEARCH_TOPICS.map((topic) => (
          <li key={topic.id} className="research">
            <span className="research__kind">{topic.kind}</span>
            <h3 className="research__title">{topic.title}</h3>
            <p className="research__summary">{topic.summary}</p>
          </li>
        ))}
      </ul>
    </section>

    <section className="exhibition__section" id="section-achievements">
      <h2 className="exhibition__title">ACHIEVEMENTS & CERTIFICATIONS</h2>
      <img src="/assets/achievements.jpg" alt="Achievements section visual" loading="lazy" />
      <ul className="cert-list">
        {CERTIFICATIONS.map((certification) => (
          <li key={certification.id} className="cert">
            <span className={`cert__status cert__status--${certification.status.toLowerCase()}`}>
              {certification.status}
            </span>
            <h3 className="cert__title">{certification.title}</h3>
            <p className="cert__provider">{certification.provider}</p>
            <p className="cert__period">{certification.period}</p>
          </li>
        ))}
      </ul>
    </section>

    <section className="exhibition__section" id="section-contact">
      <h2 className="exhibition__title">CONTACT</h2>
      <p className="exhibition__lead">{CONTACT.closing}</p>
      <dl className="chamber__links">
        <div>
          <dt>EMAIL</dt>
          <dd>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </dd>
        </div>
        <div>
          <dt>GITHUB</dt>
          <dd>
            <a href={CONTACT.github} target="_blank" rel="noreferrer">
              Siddhartha23-stack
            </a>
          </dd>
        </div>
        <div>
          <dt>LINKEDIN</dt>
          <dd>
            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">
              nimmanagoti-siddhartha
            </a>
          </dd>
        </div>
        <div>
          <dt>RESUME</dt>
          <dd>
            <a href={CONTACT.resume} target="_blank" rel="noreferrer">
              Download PDF
            </a>
          </dd>
        </div>
      </dl>
      {onNavigate && (
        <button type="button" className="enter-button" onClick={() => onNavigate('about')}>
          <span>BACK TO THE TOP</span>
        </button>
      )}
    </section>
  </div>
);