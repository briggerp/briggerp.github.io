import { useEffect, useState } from 'react';

/**
 * Returns the id of the section that crosses the upper part of the screen. The last
 * section may be too short to get there, so it counts once it is fully in view.
 */
export function useActiveSection(ids: readonly string[], enabled: boolean) {
  const [active, setActive] = useState<string>();
  const [atEnd, setAtEnd] = useState(false);
  const last = ids[ids.length - 1];

  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((current) => (current === entry.target.id ? undefined : current));
        }
      },
      { rootMargin: '-30% 0px -69% 0px' },
    );
    for (const id of ids) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }

    const endObserver = new IntersectionObserver(
      ([entry]) => setAtEnd(entry.intersectionRatio >= 0.95),
      { threshold: 0.95 },
    );
    const end = document.getElementById(last);
    if (end) endObserver.observe(end);

    return () => {
      observer.disconnect();
      endObserver.disconnect();
    };
  }, [ids, last, enabled]);

  return atEnd ? last : active;
}
