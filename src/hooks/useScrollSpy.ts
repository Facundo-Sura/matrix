'use client';

import { useState, useEffect, useCallback } from 'react';

interface UseScrollSpyOptions {
  sections: string[];
  offset?: number;
}

export function useScrollSpy({ sections, offset = 100 }: UseScrollSpyOptions): string {
  const [activeSection, setActiveSection] = useState<string>(sections[0] || '');

  const handleScroll = useCallback(() => {
    const scrollPosition = window.scrollY + offset;

    // Check each section's position
    for (const section of sections) {
      const element = document.getElementById(section);
      if (element) {
        const { offsetTop, offsetHeight } = element;
        
        if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    }
  }, [sections, offset]);

  useEffect(() => {
    // Initial check
    handleScroll();

    // Add scroll listener with throttle
    let ticking = false;
    const handleScrollThrottled = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScrollThrottled, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScrollThrottled);
    };
  }, [handleScroll]);

  return activeSection;
}
