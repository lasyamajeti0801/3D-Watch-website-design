import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { ASSET_MANIFEST } from '../../config/assetManifest';
import { SeamlessVideo } from '../../components/SeamlessVideo/SeamlessVideo';
import { MagneticButton } from '../../components/MagneticButton/MagneticButton';
import { scrollToTarget } from '../../hooks/useSmoothScroll';
import { useMediaQuery, useReducedMotion } from '../../hooks/useMediaPreferences';

gsap.registerPlugin(ScrollTrigger);

const TIMEPIECE_FEATURES = [
  {
    number: '01',
    title: 'Skeleton Dial',
    subtitle: 'Openworked Architecture',
    headline: 'Depth revealed from within.',
    description:
      'A pierced dark dial plate frames overlapping golden gear wheels, faceted hands, and the suspended lower balance assembly.',
  },
  {
    number: '02',
    title: 'Sculpted Case',
    subtitle: 'Rose-Gold-Toned Housing',
    headline: 'Warm metallic poise.',
    description:
      'Curved lugs taper cleanly from a stepped brushed bezel, paired with a tactile fluted winding crown.',
  },
  {
    number: '03',
    title: 'Refined Silhouette',
    subtitle: 'Balanced Proportion',
    headline: 'Every detail intentional.',
    description:
      'Measured geometry meets a deep black patterned leather strap and warm directional highlights above dark veined marble.',
  },
] as const;

export function Timepiece() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  const [activeFeature, setActiveFeature] = useState(0);
  const [videoPaused, setVideoPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  // Scroll-triggered staggered editorial reveal (never controls video time)
  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        [leftRef.current, rightRef.current],
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 74%',
            once: true,
          },
        }
      );

      if (dividerRef.current) {
        gsap.fromTo(
          dividerRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Gentle feature cadence while unpaused & unhovered
  useEffect(() => {
    if (reducedMotion || hoverPaused) return;
    const timer = window.setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % TIMEPIECE_FEATURES.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [reducedMotion, hoverPaused]);

  const currentFeature = TIMEPIECE_FEATURES[activeFeature];

  return (
    <section
      id="timepiece"
      ref={sectionRef}
      aria-label="Chapter 02 — The Art of Precision"
      className="relative min-h-screen w-full overflow-hidden bg-[#050505] border-t border-[#D4AF78]/12 flex flex-col justify-between py-20 lg:py-14"
    >
      {/* Top & bottom obsidian blends */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 z-10 bg-gradient-to-b from-[#050505] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 z-10 bg-gradient-to-t from-[#050505] to-transparent"
      />

      {/* Desktop Centered Floating Watch Stage (central visual attraction) */}
      {isDesktop && (
        <div
          aria-hidden="true"
          className="pointer-events-none flex absolute inset-0 items-center justify-center z-0"
        >
          <div
            className="relative aspect-video shrink-0"
            style={{ width: 'min(78vh * 1.7778, 66vw)' }}
          >
            <SeamlessVideo
              src={ASSET_MANIFEST.videos.clip2Loop}
              posterSrc={ASSET_MANIFEST.images.k2}
              reducedMotionSrc={ASSET_MANIFEST.images.k2}
              alt="AUREVON watch rising smoothly above a dark marble plinth"
              preload="auto"
              fit="contain"
              maskClassName="mask-watch-stage"
              showPauseControl={false}
              paused={videoPaused}
              onPausedChange={setVideoPaused}
            />
          </div>
        </div>
      )}

      {/* Side protective subtle gradients so flanking text always reads effortlessly */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-[30%] z-10 bg-gradient-to-r from-[#050505] via-[#050505]/75 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[30%] z-10 bg-gradient-to-l from-[#050505] via-[#050505]/75 to-transparent"
      />

      {/* Accessible viewport-anchored pause/play toggle */}
      <button
        type="button"
        onClick={() => setVideoPaused((p) => !p)}
        aria-label={videoPaused ? 'Play timepiece elevation film' : 'Pause timepiece elevation film'}
        aria-pressed={videoPaused}
        title={videoPaused ? 'Play film' : 'Pause film'}
        className="absolute top-24 right-6 z-30 w-9 h-9 rounded-full border border-[#D4AF78]/30 bg-[#050505]/75 backdrop-blur-sm text-[#D4AF78]/85 hover:text-[#F5F0E8] hover:border-[#D4AF78] flex items-center justify-center transition-all duration-300 cursor-pointer"
      >
        {videoPaused ? (
          <Play className="w-3.5 h-3.5 translate-x-[0.5px]" aria-hidden="true" />
        ) : (
          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
        )}
      </button>

      {/* Main Three-Part Editorial Grid (Left Copy · Center Watch · Right Features) */}
      <div className="relative z-20 my-auto mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 lg:gap-6">
        {/* Left-Side Editorial Content */}
        <div
          ref={leftRef}
          className="w-full lg:w-[270px] xl:w-[340px] space-y-5"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-serif-luxury text-4xl xl:text-5xl font-light text-[#D4AF78]/30 leading-none select-none">
              02
            </span>
            <span className="text-[10px] uppercase tracking-[0.36em] text-[#D4AF78]">
              02 / The Timepiece
            </span>
          </div>

          <h2 className="font-serif-luxury text-4xl sm:text-5xl font-light text-[#F5F0E8] leading-[1.06]">
            Designed to transcend.
          </h2>

          <p className="text-sm text-[#9A9894] font-light leading-relaxed">
            Where mechanical artistry meets timeless elegance.
          </p>

          <div
            ref={dividerRef}
            aria-hidden="true"
            className="h-px w-20 bg-gradient-to-r from-[#D4AF78] to-transparent origin-left"
          />

          {/* Synchronized editorial detail for active highlight */}
          <div className="pt-1 min-h-[82px]">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF78] mb-1.5">
              {currentFeature.number} · {currentFeature.subtitle}
            </p>
            <p className="text-xs leading-relaxed text-[#9A9894] font-light">
              {currentFeature.description}
            </p>
          </div>

          <div className="pt-1">
            <MagneticButton
              type="button"
              variant="ghost"
              onClick={() => scrollToTarget('#craftsmanship')}
              className="!px-0 !py-2 text-[#D4AF78] hover:text-[#F5F0E8]"
            >
              <span>Explore Craftsmanship</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>

        {/* Mobile / Portrait Tablet Floating Watch Stage */}
        {!isDesktop && (
          <div className="relative w-full aspect-video overflow-hidden">
            <SeamlessVideo
              src={ASSET_MANIFEST.videos.clip2Loop}
              posterSrc={ASSET_MANIFEST.images.k2}
              reducedMotionSrc={ASSET_MANIFEST.images.k2}
              alt="AUREVON watch rising smoothly above a dark marble plinth"
              preload="auto"
              fit="contain"
              maskClassName="mask-watch-stage"
              showPauseControl={false}
              paused={videoPaused}
              onPausedChange={setVideoPaused}
            />
          </div>
        )}

        {/* Right-Side Interactive Feature Highlights */}
        <div
          ref={rightRef}
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          className="w-full lg:w-[255px] xl:w-[270px] xl:mr-32 space-y-6"
        >
          <p className="text-[10px] uppercase tracking-[0.34em] text-[#9A9894]">
            Signature Attributes
          </p>

          <div className="space-y-4" role="tablist" aria-label="Timepiece highlights">
            {TIMEPIECE_FEATURES.map((feat, idx) => {
              const isActive = idx === activeFeature;
              return (
                <button
                  key={feat.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFeature(idx)}
                  className="group w-full text-left py-2 border-b border-[#D4AF78]/12 transition-colors cursor-pointer focus-visible:outline-none"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`text-[10px] tracking-[0.26em] transition-colors duration-300 ${
                          isActive ? 'text-[#D4AF78]' : 'text-[#9A9894]/70 group-hover:text-[#D4AF78]/80'
                        }`}
                      >
                        {feat.number}
                      </span>
                      <span
                        className={`font-serif-luxury text-xl xl:text-2xl font-light transition-colors duration-300 ${
                          isActive ? 'text-[#F5F0E8]' : 'text-[#9A9894] group-hover:text-[#F5F0E8]'
                        }`}
                      >
                        {feat.title}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`h-px transition-all duration-500 ${
                        isActive ? 'w-8 bg-[#D4AF78]' : 'w-3 bg-[#9A9894]/30 group-hover:w-5 group-hover:bg-[#D4AF78]/60'
                      }`}
                    />
                  </div>
                  <p
                    className={`mt-1 text-[11px] font-light transition-colors duration-300 ${
                      isActive ? 'text-[#D4AF78]/90' : 'text-[#9A9894]/65'
                    }`}
                  >
                    {feat.headline}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="pt-1 flex items-center justify-between text-[10px] uppercase tracking-[0.26em]">
            <button
              type="button"
              onClick={() => scrollToTarget('#craftsmanship')}
              className="group inline-flex items-center gap-2 text-[#9A9894] hover:text-[#F5F0E8] transition-colors cursor-pointer"
            >
              <span>Discover More</span>
              <ArrowRight className="w-3 h-3 text-[#D4AF78] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollToTarget('#movement')}
              className="group inline-flex items-center gap-2 text-[#D4AF78] hover:text-[#F5F0E8] transition-colors cursor-pointer"
            >
              <span>Next: 03</span>
              <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Previous / Next Chapter Navigation */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-8 lg:pt-4 flex items-center justify-between border-t border-[#D4AF78]/10 text-[10px] uppercase tracking-[0.28em]">
        <button
          type="button"
          onClick={() => scrollToTarget('#hero')}
          className="group inline-flex items-center gap-2.5 text-[#9A9894] hover:text-[#F5F0E8] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3 h-3 text-[#D4AF78]/75 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
          <span>Previous · 01 Awakening</span>
        </button>

        <div className="hidden sm:flex xl:hidden items-center gap-2 text-[#9A9894]">
          <button type="button" onClick={() => scrollToTarget('#hero')} className="hover:text-[#F5F0E8] cursor-pointer">01</button>
          <span>/</span>
          <span className="text-[#D4AF78]">02</span>
          <span>/</span>
          <button type="button" onClick={() => scrollToTarget('#movement')} className="hover:text-[#F5F0E8] cursor-pointer">03</button>
        </div>

        <button
          type="button"
          onClick={() => scrollToTarget('#movement')}
          className="group inline-flex items-center gap-2.5 text-[#9A9894] hover:text-[#D4AF78] transition-colors cursor-pointer"
        >
          <span>Next · 03 Movement</span>
          <ArrowRight className="w-3 h-3 text-[#D4AF78]/75 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
