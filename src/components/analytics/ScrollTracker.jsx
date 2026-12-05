'use client';

import { useEffect } from 'react';

export default function ScrollTracker() {
  useEffect(() => {
    const thresholds = [25, 50, 75, 90];
    const triggeredThresholds = new Set();

    const handleScroll = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (scrollableHeight <= 0) return;

      const scrollPercentage = Math.round(
        (window.scrollY / scrollableHeight) * 100
      );

      thresholds.forEach((threshold) => {
        if (
          scrollPercentage >= threshold &&
          !triggeredThresholds.has(threshold)
        ) {
          triggeredThresholds.add(threshold);

          window.dataLayer = window.dataLayer || [];

          window.dataLayer.push({
            event: `scroll_${threshold}`,
            scroll_percentage: threshold,
            page_path: window.location.pathname,
            page_title: document.title,
          });
        }
      });
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return null;
}
