import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';
import { ASSET_MANIFEST } from '../../config/assetManifest';
import { BRAND_CONFIG } from '../../config/brand';
import { MagneticButton } from '../../components/MagneticButton/MagneticButton';
import { SeamlessVideo } from '../../components/SeamlessVideo/SeamlessVideo';
import { scrollToTarget } from '../../hooks/useSmoothScroll';
import { useMediaQuery, useReducedMotion } from '../../hooks/useMediaPreferences';

interface HeroProps {
  ready: boolean;
}

export function Hero({ ready }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const watchStageRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const chapterMetaRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subcopyRef = useRef<HTMLParagraphElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);
  const bottomNavRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useReducedMotion();
  const isDesktopPointer = useMediaQuery('(min-width: 1024px) and (hover: hover)');
  const [heroPaused, setHeroPaused] = useState(false);

  // Masked editorial typography & golden hairline reveal on load
  useEffect(() => {
    if (!ready || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        chapterMetaRef.current,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          delay: 0.12,
          ease: 'power3.out',
        }
      );

      gsap.fromTo(
        dividerRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.05,
          delay: 0.24,
          ease: 'power3.out',
        }
      );

      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 24, clipPath: 'inset(0 0 100% 0)' },
        {
          opacity: 1,
          y: 0,
          clipPath: 'inset(0 0 0% 0)',
          duration: 1.15,
          delay: 0.3,
          ease: 'power3.out',
        }
      );

      gsap.fromTo(
        [subcopyRef.current, ctasRef.current, bottomNavRef.current],
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          stagger: 0.12,
          delay: 0.56,
          ease: 'power3.out',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready, reducedMotion]);

  // Subtle GPU-accelerated desktop mouse-follow parallax without moving the watch toward text
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!isDesktopPointer || reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    if (watchStageRef.current) {
      watchStageRef.current.style.transform = `translate3d(${nx * 10}px, ${ny * -8}px, 0)`;
    }
    if (glowRef.current) {
      glowRef.current.style.transform = `translate3d(${nx * 32}px, ${ny * 24}px, 0)`;
    }
  };

  const handleMouseLeave = () => {
    if (watchStageRef.current) {
      watchStageRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
    if (glowRef.current) {
      glowRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Chapter 01 — The Awakening"
      className="relative min-h-screen w-full overflow-hidden bg-[#050505] hero-split-layout pb-14 lg:pb-0"
    >
      {/* Subtle atmospheric golden aura behind the right watch stage */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -translate-y-1/2 right-[8%] w-[440px] h-[440px] rounded-full bg-[#D4AF78]/[0.05] blur-[115px] transition-transform duration-700 ease-out"
      />

      {/* Right-aligned (desktop/landscape tablet) / Top-stacked (mobile/portrait) Watch Stage */}
      <div className="hero-watch-stage">
        <div
          ref={watchStageRef}
          className="hero-watch-frame relative transition-transform duration-700 ease-out will-change-transform"
        >
          <SeamlessVideo
            src={ASSET_MANIFEST.videos.clip1Loop}
            posterSrc={ASSET_MANIFEST.images.k2}
            reducedMotionSrc={ASSET_MANIFEST.images.k2}
            alt="AUREVON rose-gold skeleton timepiece illuminated in directional golden light"
            preload="auto"
            fit="contain"
            immediate={true}
            maskClassName="mask-watch-stage"
            showPauseControl={false}
            paused={heroPaused}
            onPausedChange={setHeroPaused}
          />
        </div>
      </div>

      {/* Viewport-anchored accessible pause/play control */}
      <button
        type="button"
        onClick={() => setHeroPaused((p) => !p)}
        aria-label={heroPaused ? 'Play hero timepiece film' : 'Pause hero timepiece film'}
        aria-pressed={heroPaused}
        title={heroPaused ? 'Play film' : 'Pause film'}
        className="absolute top-24 right-6 z-30 w-9 h-9 rounded-full border border-[#D4AF78]/30 bg-[#050505]/75 backdrop-blur-sm text-[#D4AF78]/85 hover:text-[#F5F0E8] hover:border-[#D4AF78] flex items-center justify-center transition-all duration-300 cursor-pointer"
      >
        {heroPaused ? (
          <Play className="w-3.5 h-3.5 translate-x-[0.5px]" aria-hidden="true" />
        ) : (
          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
        )}
      </button>

      {/* Left-only protective text readability gradient (keeps the watch completely unobscured) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-[46%] z-10 bg-gradient-to-r from-[#050505] via-[#050505]/82 to-transparent"
      />

      {/* Seamless bottom blend into Chapter 02 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 z-10 bg-gradient-to-t from-[#050505] to-transparent"
      />

      {/* Subtle Vertical Editorial Signature on Ultra-Wide Desktop Left Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden 2xl:flex absolute left-5 top-1/2 -translate-y-1/2 z-20 flex-col items-center gap-4"
      >
        <span className="h-10 w-px bg-gradient-to-b from-transparent to-[#D4AF78]/45" />
        <span
          className="text-[9px] uppercase tracking-[0.38em] text-[#9A9894]/70 whitespace-nowrap"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          Chapter 01 · The Awakening
        </span>
        <span className="h-10 w-px bg-gradient-to-t from-transparent to-[#D4AF78]/45" />
      </div>

      {/* Left Editorial Copy Column */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-2 sm:pt-4 lg:pt-0">
        <div className="hero-copy-col relative">
          {/* Editorial Chapter Marker */}
          <div ref={chapterMetaRef} className="mb-4 sm:mb-5">
            <div className="flex items-baseline gap-3 mb-2">
              <span className="font-serif-luxury text-3xl sm:text-4xl font-light text-[#D4AF78]/35 leading-none select-none">
                01
              </span>
              <span className="text-[10px] uppercase tracking-[0.36em] text-[#D4AF78]">
                Chapter 01 / The Awakening
              </span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.38em] text-[#9A9894]">
              {BRAND_CONFIG.name} · {BRAND_CONFIG.tagline}
            </p>
          </div>

          <div
            ref={dividerRef}
            aria-hidden="true"
            className="h-px w-16 bg-gradient-to-r from-[#D4AF78]/75 to-transparent origin-left mb-5 sm:mb-6"
          />

          <h1
            ref={headlineRef}
            className="font-serif-luxury text-4xl sm:text-5xl lg:text-[4.2rem] xl:text-[4.5rem] font-light leading-[1.04] tracking-[0.02em] text-[#F5F0E8] mb-4 sm:mb-5"
          >
            Beyond the measure of time.
          </h1>

          <p
            ref={subcopyRef}
            className="text-sm sm:text-base font-light leading-relaxed text-[#9A9894] max-w-md mb-7 sm:mb-10"
          >
            An expression of precision, artistry and timeless ambition.
          </p>

          <div ref={ctasRef} className="flex flex-wrap items-center gap-4">
            <MagneticButton
              type="button"
              variant="primary"
              onClick={() => scrollToTarget('#timepiece')}
            >
              <span>Discover the Timepiece</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              type="button"
              variant="secondary"
              onClick={() => scrollToTarget('#movement')}
            >
              <span>Explore the Movement</span>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Bottom Chapter Progression & Scroll Indicator */}
      <div
        ref={bottomNavRef}
        className="relative lg:absolute lg:inset-x-0 lg:bottom-7 z-20 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-8 lg:pt-0 flex items-center justify-between pointer-events-none"
      >
        <button
          type="button"
          onClick={() => scrollToTarget('#timepiece')}
          className="pointer-events-auto group inline-flex items-center gap-2.5 text-[10px] uppercase tracking-[0.28em] text-[#9A9894] hover:text-[#D4AF78] transition-colors cursor-pointer"
        >
          <span>Next · 02 The Timepiece</span>
          <ArrowRight
            className="w-3 h-3 text-[#D4AF78]/75 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>

        <div className="hidden lg:flex flex-col items-center gap-2 text-[#9A9894]">
          <span className="text-[9px] uppercase tracking-[0.38em]">Scroll</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#D4AF78]/80 animate-bounce" aria-hidden="true" />
        </div>

        <div className="flex xl:hidden items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#9A9894] pointer-events-auto">
          <span className="text-[#D4AF78]">01</span>
          <span>/</span>
          <button type="button" onClick={() => scrollToTarget('#timepiece')} className="hover:text-[#F5F0E8] cursor-pointer">02</button>
          <span>/</span>
          <button type="button" onClick={() => scrollToTarget('#movement')} className="hover:text-[#F5F0E8] cursor-pointer">03</button>
        </div>

        <div className="hidden xl:block w-36" aria-hidden="true" />
      </div>
    </section>
  );
}
