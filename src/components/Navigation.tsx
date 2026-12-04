import type { FC } from 'react';
import { CONTACT } from '../data/portfolio';

interface NavigationProps {
  sections: readonly { id: string; title: string; z: number }[];
  activeId: string | null;
  progress: number;
  onSelect: (id: string) => void;
  onContact: () => void;
  visible: boolean;
}

export const Navigation: FC<NavigationProps> = ({
  sections,
  activeId,
  progress,
  onSelect,
  onContact,
  visible,
}) => (
  <nav
    className={`rail${visible ? '' : ' rail--hidden'}`}
    aria-label="Portfolio sections"
    aria-hidden={!visible}
  >
    <span className="rail__label">PORTFOLIO</span>

    <div className="rail__progress" aria-hidden="true">
      <span className="rail__progress-fill" style={{ height: `${Math.round(progress * 100)}%` }} />
    </div>

    <ul className="rail__list">
      {sections.map((section) => (
        <li key={section.id}>
          <button
            type="button"
            className={`rail__button${activeId === section.id ? ' rail__button--active' : ''}`}
            onClick={() => onSelect(section.id)}
            aria-current={activeId === section.id ? 'true' : undefined}
          >
            {section.title}
          </button>
        </li>
      ))}
    </ul>

    <button type="button" className="rail__contact" onClick={onContact}>
      CONTACT
    </button>

    <a className="rail__mail" href={`mailto:${CONTACT.email}`}>
      {CONTACT.email}
    </a>
  </nav>
);