import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useMediaPreferences';

gsap.registerPlugin(ScrollTrigger);

export function BrandPhilosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        textRef.current?.children ?? [],
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          stagger: 0.18,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      aria-label="Brand Philosophy"
      className="relative min-h-[82vh] w-full bg-[#050505] border-t border-[#D4AF78]/15 flex items-center justify-center px-6 sm:px-10 lg:px-14 py-28 overflow-hidden"
    >
      {/* Subtle atmospheric radial luminance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(212,175,120,0.07),transparent_58%)]"
      />

      <div ref={textRef} className="relative z-10 max-w-3xl mx-auto text-center space-y-8">
        <p className="text-[10px] uppercase tracking-[0.42em] text-[#D4AF78]">
          Brand Philosophy
        </p>

        <h2 className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl font-light leading-[1.08] text-[#F5F0E8]">
          Time is measured.
          <br />
          <span className="italic text-[#D4AF78]">Legacy is created.</span>
        </h2>

        <div
          ref={lineRef}
          aria-hidden="true"
          className="mx-auto h-px w-32 bg-gradient-to-r from-transparent via-[#D4AF78] to-transparent origin-center"
        />

        <p className="text-sm sm:text-base font-light leading-loose text-[#9A9894] max-w-2xl mx-auto">
          AUREVON celebrates the meeting of mechanical beauty and contemporary design. An
          exploration of precision, character and the extraordinary details that make every
          moment meaningful.
        </p>
      </div>
    </section>
  );
}
