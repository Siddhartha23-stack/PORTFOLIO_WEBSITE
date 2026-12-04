import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../utils/gsap';
import { progressToZ } from '../utils/corridor';
import type { JourneyState } from '../types';

interface JourneyScrollOptions {
  triggerRef: React.RefObject<HTMLElement | null>;
  stateRef: React.RefObject<JourneyState | null>;
  onProgress: (progress: number) => void;
  onToggle?: (active: boolean) => void;
  enabled: boolean;
}

export const useJourneyScroll = ({
  triggerRef,
  stateRef,
  onProgress,
  onToggle,
  enabled,
}: JourneyScrollOptions): void => {
  const callbackRef = useRef(onProgress);
  const toggleRef = useRef(onToggle);
  callbackRef.current = onProgress;
  toggleRef.current = onToggle;

  useEffect(() => {
    if (!enabled) return;
    const triggerElement = triggerRef.current;
    if (!triggerElement) return;

    const context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: triggerElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const state = stateRef.current;
          if (!state) return;
          state.progress = self.progress;
          state.targetZ = progressToZ(self.progress);
          callbackRef.current(self.progress);
        },
        onToggle: (self) => toggleRef.current?.(self.isActive),
      });
    }, triggerElement);

    ScrollTrigger.refresh();

    return () => {
      context.revert();
    };
  }, [enabled, triggerRef, stateRef]);
};