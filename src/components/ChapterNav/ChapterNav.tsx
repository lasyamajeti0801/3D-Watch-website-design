import { useEffect, useState } from 'react';
import { scrollToTarget } from '../../hooks/useSmoothScroll';

export interface ChapterItem {
  id: string;
  number: string;
  label: string;
  target: string;
}

export const CINEMATIC_CHAPTERS: ChapterItem[] = [
  { id: 'hero', number: '01', label: 'Awakening', target: '#hero' },
  { id: 'timepiece', number: '02', label: 'Timepiece', target: '#timepiece' },
  { id: 'movement', number: '03', label: 'Movement', target: '#movement' },
];

/**
 * Minimal vertical chapter navigation along the outer right edge on desktop (xl+).
 * Highlights the active chapter in champagne gold with an animated indicator hairline.
 */
export function ChapterNav() {
  const [activeId, setActiveId] = useState<string>('hero');
  const [inChapterZone, setInChapterZone] = useState<boolean>(true);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    CINEMATIC_CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(ch.id);
            }
          });
        },
        { rootMargin: '-40% 0px -40% 0px', threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    const onScroll = () => {
      const movementEl = document.getElementById('movement');
      if (!movementEl) return;
      const rect = movementEl.getBoundingClientRect();
      setInChapterZone(rect.bottom > window.innerHeight * 0.25);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observers.forEach((o) => o.disconnect());
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Cinematic chapters"
      className={`hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-5 transition-opacity duration-500 ${
        inChapterZone ? 'opacity-100' : 'opacity-40 hover:opacity-100'
      }`}
    >
      <div className="w-px h-8 bg-gradient-to-b from-transparent to-[#D4AF78]/40 mr-1" aria-hidden="true" />

      {CINEMATIC_CHAPTERS.map((ch) => {
        const isActive = ch.id === activeId;
        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => scrollToTarget(ch.target)}
            aria-current={isActive ? 'step' : undefined}
            aria-label={`Chapter ${ch.number} — ${ch.label}`}
            className="group flex items-center gap-2.5 cursor-pointer py-0.5 focus-visible:outline-none"
          >
            <span
              className={`text-[9.5px] uppercase tracking-[0.22em] transition-all duration-300 ${
                isActive
                  ? 'text-[#D4AF78] opacity-100'
                  : 'text-[#9A9894] opacity-70 group-hover:opacity-100 group-hover:text-[#F5F0E8]'
              }`}
            >
              {ch.number} — {ch.label}
            </span>

            <span
              aria-hidden="true"
              className={`h-[1.5px] transition-all duration-500 ease-out ${
                isActive
                  ? 'w-6 bg-[#D4AF78] shadow-[0_0_8px_rgba(212,175,120,0.45)]'
                  : 'w-2.5 bg-[#9A9894]/45 group-hover:w-5 group-hover:bg-[#D4AF78]/80'
              }`}
            />
          </button>
        );
      })}

      <div className="w-px h-8 bg-gradient-to-t from-transparent to-[#D4AF78]/40 mr-1" aria-hidden="true" />
    </nav>
  );
}
