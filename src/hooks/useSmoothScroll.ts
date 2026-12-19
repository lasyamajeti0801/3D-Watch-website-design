import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let sharedLenis: Lenis | null = null;

export function getLenis(): Lenis | null {
  return sharedLenis;
}

export function scrollToTarget(
  target: string | number | HTMLElement,
  options?: { immediate?: boolean; offset?: number; duration?: number }
) {
  if (sharedLenis) {
    sharedLenis.scrollTo(target, {
      immediate: options?.immediate ?? false,
      offset: options?.offset ?? 0,
      duration: options?.duration ?? 1.35,
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: options?.immediate ? 'auto' : 'smooth' });
  } else if (typeof target === 'string') {
    const el = document.querySelector(target);
    el?.scrollIntoView({ behavior: options?.immediate ? 'auto' : 'smooth' });
  } else {
    target.scrollIntoView({ behavior: options?.immediate ? 'auto' : 'smooth' });
  }
}

/**
 * Coordinates a single Lenis + GSAP ticker animation loop so there are
 * no competing requestAnimationFrame loops across the application.
 */
export function useSmoothScroll(enabled: boolean) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!enabled) {
      sharedLenis = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.25,
      wheelMultiplier: 0.88,
    });

    lenisRef.current = lenis;
    sharedLenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      if (sharedLenis === lenis) {
        sharedLenis = null;
      }
      lenisRef.current = null;
    };
  }, [enabled]);

  return lenisRef;
}
