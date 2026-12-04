import { useEffect, useRef } from 'react';
import type { FC } from 'react';
import type { PortfolioCard } from '../data/portfolio';
import {
  CERTIFICATIONS,
  PROJECTS,
  RESEARCH_TOPICS,
  SKILL_GROUPS,
  TIMELINE,
} from '../data/portfolio';

interface DetailPanelProps {
  card: PortfolioCard | null;
  onClose: () => void;
}

const statusClass = (status: string): string => status.toLowerCase().replace(/\s+/g, '-');

export const DetailPanel: FC<DetailPanelProps> = ({ card, onClose }) => {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!card) return;
    panelRef.current?.focus();
  }, [card]);

  if (!card) return null;

  return (
    <div className="panel" role="presentation" onClick={onClose}>
      <div
        className="panel__body"
        role="dialog"
        aria-modal="true"
        aria-labelledby="panel-title"
        tabIndex={-1}
        ref={panelRef}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="panel__header">
          <div>
            <span className="panel__index">{card.index}</span>
            <h2 className="panel__title" id="panel-title">{card.title}</h2>
            <p className="panel__subtitle">{card.subtitle}</p>
          </div>
          <button type="button" className="panel__close" onClick={onClose} aria-label="Close panel">
            ×
          </button>
        </header>

        <div className="panel__scroll">
          <p className="panel__lead">{card.description}</p>

          {card.id === 'about' && (
            <ol className="timeline">
              {TIMELINE.map((entry) => (
                <li key={entry.id} className="timeline__item">
                  <span className="timeline__period">{entry.period}</span>
                  <h3 className="timeline__title">{entry.title}</h3>
                  <p className="timeline__detail">{entry.detail}</p>
                </li>
              ))}
            </ol>
          )}

          {card.id === 'projects' && (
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
          )}

          {card.id === 'skills' && (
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
          )}

          {card.id === 'research' && (
            <ul className="research-list">
              {RESEARCH_TOPICS.map((topic) => (
                <li key={topic.id} className="research">
                  <span className="research__kind">{topic.kind}</span>
                  <h3 className="research__title">{topic.title}</h3>
                  <p className="research__summary">{topic.summary}</p>
                </li>
              ))}
            </ul>
          )}

          {(card.id === 'achievements' || card.id === 'certifications') && (
            <ul className="cert-list">
              {CERTIFICATIONS.map((certification) => (
                <li key={certification.id} className="cert">
                  <span className={`cert__status cert__status--${statusClass(certification.status)}`}>
                    {certification.status}
                  </span>
                  <h3 className="cert__title">{certification.title}</h3>
                  <p className="cert__provider">{certification.provider}</p>
                  <p className="cert__period">{certification.period}</p>
                </li>
              ))}
            </ul>
          )}

          {card.technologies.length > 0 && (
            <section className="panel__block">
              <h3 className="panel__block-title">Tools & technologies</h3>
              <ul className="tag-list">
                {card.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </section>
          )}

          {card.github && (
            <a className="panel__cta" href={card.github} target="_blank" rel="noreferrer">
              Open GitHub profile →
            </a>
          )}
        </div>
      </div>
    </div>
  );
};