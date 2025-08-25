/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef, type RefObject } from 'react';

export const useIntersectionObserver = (
  callback: () => void,
  dependencies: unknown[] = [],
): RefObject<HTMLDivElement | null> => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver((entries) => {
      const firstEntry = entries[0];
      if (firstEntry.isIntersecting) {
        callback();
      }
    });

    const currentRef = ref.current;
    observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
      observer.disconnect();
    };
  }, dependencies);

  return ref;
};
