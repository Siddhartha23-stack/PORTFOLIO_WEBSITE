import { Suspense, useState } from 'react';
import type { FC } from 'react';
import { Canvas } from '@react-three/fiber';
import { CONTACT, INTRO } from '../data/portfolio';
import { ParticlePortrait } from './ParticlePortrait';
import { ErrorBoundary } from './ErrorBoundary';

interface LandingPageProps {
  onEnter: () => void;
  onNavigate: (id: string) => void;
  reducedMotion: boolean;
}

const GithubIcon: FC = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path
      fill="currentColor"
      d="M12 .5a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.68 5.38-5.24 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"
    />
  </svg>
);

const LinkedinIcon: FC = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path
      fill="currentColor"
      d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM2.4 21h5.16V9H2.4v12Zm7.72-12v1.7h.05a5.66 5.66 0 0 1 5.09-2.8c5.44 0 6.44 3.58 6.44 8.24V21h-5.16v-5.6c0-1.34-.03-3.07-1.87-3.07-1.87 0-2.16 1.46-2.16 2.97V21h-5.15V9Z"
    />
  </svg>
);

const ResumeIcon: FC = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path
      fill="currentColor"
      d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm7 1.5V8h4.5L13 3.5ZM8 13h8v1.6H8V13Zm0 3.4h8V18H8v-1.6Zm0-6.8h4.4v1.6H8V9.6Z"
    />
  </svg>
);

export const LandingPage: FC<LandingPageProps> = ({ onEnter, onNavigate, reducedMotion }) => {
  const [revealed, setRevealed] = useState(false);

  return (
    <section className="landing" id="landing">
      <div className="landing__grid" aria-hidden="true" />
      <div className="landing__glow" aria-hidden="true" />
      <div className="landing__chevrons" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="landing__floor" aria-hidden="true" />

      <header className="landing__header">
        <a className="brand" href="#landing" aria-label="Nimmanagoti Siddhartha home">
          <img src={INTRO.logo} alt="" width={44} height={44} />
          <span className="brand__mark">SN{'/>'}</span>
        </a>

        <nav className="landing__nav" aria-label="Primary">
          <button type="button" onClick={() => onNavigate('about')}>ABOUT</button>
          <button type="button" onClick={() => onNavigate('projects')}>PROJECTS</button>
          <button type="button" onClick={() => onNavigate('skills')}>SKILLS</button>
          <button type="button" onClick={() => onNavigate('research')}>RESEARCH</button>
          <button type="button" onClick={() => onNavigate('contact')}>CONTACT</button>
        </nav>
      </header>

      <div className="landing__content">
        <div className={`portrait${revealed ? ' portrait--revealed' : ''}`}>
          <div className="portrait__frame">
            <ErrorBoundary fallback={<img className="portrait__photo" src={INTRO.photo} alt="Nimmanagoti Siddhartha" />}>
              <div className="portrait__particles" aria-hidden="true">
                <Canvas
                  dpr={[1, 1.6]}
                  camera={{ position: [0, 0, 3.4], fov: 45 }}
                  gl={{ antialias: true, alpha: true }}
                >
                  <Suspense fallback={null}>
                    <ParticlePortrait photo={INTRO.photo} onRevealed={() => setRevealed(true)} />
                  </Suspense>
                </Canvas>
              </div>
            </ErrorBoundary>
            <img
              className="portrait__photo"
              src={INTRO.photo}
              alt="Portrait of Nimmanagoti Siddhartha"
              width={520}
              height={520}
            />
            <div className="portrait__scan" aria-hidden="true" />
          </div>
          <span className="portrait__caption">ELECTRONICS & COMMUNICATION ENGINEERING</span>
        </div>

        <div className="hero">
          <p className="hero__greeting">{INTRO.greeting}</p>
          <h1 className="hero__name">
            <span className="hero__first">{INTRO.firstName}</span>
            <span className="hero__last">{INTRO.lastName}</span>
          </h1>
          <p className="hero__academic">{INTRO.academic}</p>
          <p className="hero__cgpa">{INTRO.cgpa}</p>
          <p className="hero__summary">{INTRO.summary}</p>

          <ul className="hero__badges">
            {INTRO.interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>

          <button type="button" className="enter-button" onClick={onEnter}>
            <span>ENTER MY WORLD</span>
            <span className="enter-button__arrow" aria-hidden="true">→</span>
          </button>
          <p className="hero__tagline">{INTRO.tagline}</p>

          <div className="hero__social">
            <a href={CONTACT.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
              <GithubIcon />
            </a>
            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
              <LinkedinIcon />
            </a>
            <a href={CONTACT.resume} target="_blank" rel="noreferrer" aria-label="Download resume">
              <ResumeIcon />
            </a>
          </div>
        </div>
      </div>

      {!reducedMotion && <p className="landing__hint">SCROLL TO TRAVEL THE CORRIDOR</p>}
    </section>
  );
};