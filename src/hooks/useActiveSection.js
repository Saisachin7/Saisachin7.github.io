import { useState, useEffect } from 'react';

/**
 * Tracks which section ID is currently in view for active navbar highlighting.
 */
export function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;

      for (let i = elements.length - 1; i >= 0; i -= 1) {
        const el = elements[i];
        if (el.offsetTop <= scrollPosition) {
          setActiveSection(el.id);
          return;
        }
      }
      setActiveSection(elements[0].id);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds]);

  return activeSection;
}
