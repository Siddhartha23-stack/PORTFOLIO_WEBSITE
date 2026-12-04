import { useEffect, useRef, useState } from 'react';

export const useNearViewport = (
  elementRef: React.RefObject<HTMLElement | null>,
  rootMargin = '300px',
): boolean => {
  const [near, setNear] = useState(false);
  const observedRef = useRef<Element | null>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    observedRef.current = element;

    if (typeof IntersectionObserver === 'undefined') {
      setNear(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setNear(entry.isIntersecting);
      },
      { rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [elementRef, rootMargin]);

  return near;
};