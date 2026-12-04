import { useEffect, useState } from 'react';

/**
 * Tracks window vertical scroll position efficiently using a passive scroll listener.
 * @param {number} threshold - Pixel offset after which `isScrolled` becomes true.
 */
export function useScrollPosition(threshold = 40) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY || window.pageYOffset || 0);
          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return {
    scrollY,
    isScrolled: scrollY > threshold,
  };
}
