
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { FC } from 'react';
import { ContactOverlay } from './components/ContactOverlay';
import { CorridorScene } from './components/CorridorScene';
import type { RenderQuality } from './components/CorridorScene';
import { DetailPanel } from './components/DetailPanel';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ExhibitionView } from './components/ExhibitionView';
import { LandingPage } from './components/LandingPage';
import { Navigation } from './components/Navigation';
import { NAV_SECTIONS, PORTFOLIO_CARDS, getCardById } from './data/portfolio';
import { useJourneyScroll } from './hooks/useJourneyScroll';
import { useMediaQuery, useReducedMotion } from './hooks/useMediaQuery';
import { useNearViewport } from './hooks/useNearViewport';
import { useScrollLock } from './hooks/useScrollLock';
import type { JourneyState } from './types';
import { CORRIDOR, zToProgress } from './utils/corridor';
import { gsap } from './utils/gsap';
import { supportsWebGL } from './utils/webgl';

const App: FC = () => {
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const [webglSupported] = useState<boolean>(() => supportsWebGL());
  const [progress, setProgress] = useState(0);
  const [inCorridor, setInCorridor] = useState(false);
  const [openCardId, setOpenCardId] = useState<string | null>(null);

  const journeyRef = useRef<JourneyState>({
    progress: 0,
    targetZ: CORRIDOR.startZ,
    velocity: 0,
    burst: 0,
  });
  const corridorRef = useRef<HTMLElement | null>(null);
  const portalRef = useRef<HTMLDivElement | null>(null);

  const useCorridor = webglSupported && !isMobile;
  const quality: RenderQuality = isMobile ? 'low' : 'high';
  const corridorNear = useNearViewport(corridorRef);

  useScrollLock(openCardId !== null);

  const handleProgress = useCallback((value: number): void => {
    setProgress((previous) => (Math.abs(previous - value) > 0.004 ? value : previous));
  }, []);

  useJourneyScroll({
    triggerRef: corridorRef,
    stateRef: journeyRef,
    onProgress: handleProgress,
    onToggle: setInCorridor,
    enabled: useCorridor,
  });

  const scrollToSection = useCallback(
    (id: string): void => {
      if (!useCorridor) {
        document
          .getElementById(`section-${id}`)
          ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        return;
      }

      const element = corridorRef.current;
      if (!element) return;

      const section = NAV_SECTIONS.find((entry) => entry.id === id);
      const targetZ = id === 'contact' ? CORRIDOR.endZ : section?.z ?? CORRIDOR.startZ;
      const top = window.scrollY + element.getBoundingClientRect().top;
      const scrollLength = Math.max(1, element.offsetHeight - window.innerHeight);
      const target = top + zToProgress(targetZ) * scrollLength;

      window.scrollTo({ top: target, behavior: reducedMotion ? 'auto' : 'smooth' });
    },
    [useCorridor, reducedMotion],
  );

  const handleEnter = useCallback((): void => {
    if (!useCorridor) {
      scrollToSection('about');
      return;
    }

    const element = corridorRef.current;
    const overlay = portalRef.current;
    if (!element) return;

    const top = window.scrollY + element.getBoundingClientRect().top;

    if (overlay) {
      gsap
        .timeline()
        .fromTo(
          overlay,
          { opacity: 0, scale: 0.3 },
          { opacity: 0.92, scale: 1, duration: reducedMotion ? 0.3 : 0.85, ease: 'power2.in' },
        )
        .to(overlay, {
          opacity: 0,
          scale: 1.8,
          duration: reducedMotion ? 0.3 : 0.9,
          ease: 'power2.out',
        });
    }

    gsap.to(window, {
      duration: reducedMotion ? 0.3 : 1.8,
      scrollTo: { y: top, autoKill: false },
      ease: 'power2.inOut',
    });
  }, [useCorridor, reducedMotion, scrollToSection]);

  // Return to the landing page and close any open project card.
  const handleGoHome = useCallback((): void => {
    setOpenCardId(null);
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [reducedMotion]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setOpenCardId(null);
        return;
      }

      if (openCardId) return;
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;

      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 150 : -150;
      window.scrollBy({ top: step, behavior: reducedMotion ? 'auto' : 'smooth' });
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openCardId, reducedMotion]);

  const nearestCard = useMemo(() => {
    const cameraZ = CORRIDOR.startZ + (CORRIDOR.endZ - CORRIDOR.startZ) * progress;
    let closest = null as (typeof PORTFOLIO_CARDS)[number] | null;
    let bestDistance = Number.POSITIVE_INFINITY;

    for (const card of PORTFOLIO_CARDS) {
      const distance = Math.abs(card.positionZ - cameraZ);
      if (distance < bestDistance) {
        bestDistance = distance;
        closest = card;
      }
    }

    return closest && bestDistance < 95 ? closest : null;
  }, [progress]);

  const openCard = openCardId ? (getCardById(openCardId) ?? null) : null;

  return (
    <div className="app">
      <ErrorBoundary fallback={<ExhibitionView />}>
        <LandingPage
          onEnter={handleEnter}
          onNavigate={scrollToSection}
          reducedMotion={reducedMotion}
        />
      </ErrorBoundary>

      {useCorridor ? (
        <section className="corridor" id="corridor" ref={corridorRef}>
          <div className="corridor__stage">
            {corridorNear && (
              <CorridorScene
                cards={PORTFOLIO_CARDS}
                stateRef={journeyRef}
                activeCardId={openCardId}
                onOpenCard={setOpenCardId}
                quality={quality}
              />
            )}

            <Navigation
              sections={NAV_SECTIONS}
              activeId={nearestCard?.id ?? null}
              progress={progress}
              onSelect={scrollToSection}
              onContact={() => scrollToSection('contact')}
              visible={inCorridor}
            />

            <div className={`hud${inCorridor ? ' hud--visible' : ''}`} aria-live="polite">
              <span className="hud__label">JOURNEY</span>
              <span className="hud__value">{Math.round(progress * 100)}%</span>
              <span className="hud__section">
                {nearestCard ? nearestCard.title : 'CORRIDOR ENTRANCE'}
              </span>
            </div>

            <ContactOverlay visible={progress > 0.92} />
          </div>
        </section>
      ) : (
        <ExhibitionView onNavigate={scrollToSection} />
      )}

      <DetailPanel card={openCard} onClose={() => setOpenCardId(null)} />
      <div className="portal" ref={portalRef} aria-hidden="true" />

      <button
        className="app-home-button"
        type="button"
        onClick={handleGoHome}
        aria-label="Go to home"
      >
        ↑ Go to Home
      </button>
    </div>
  );
};

export default App;
