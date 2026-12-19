import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { ASSET_MANIFEST } from '../../config/assetManifest';
import { SeamlessVideo } from '../../components/SeamlessVideo/SeamlessVideo';
import { MagneticButton } from '../../components/MagneticButton/MagneticButton';
import { scrollToTarget } from '../../hooks/useSmoothScroll';
import { useReducedMotion } from '../../hooks/useMediaPreferences';

gsap.registerPlugin(ScrollTrigger);

const VISIBLE_COMPONENTS = [
  {
    number: '01',
    name: 'Crystal',
    detail: 'Domed transparent crystal crowning the openworked dial without visual distortion.',
  },
  {
    number: '02',
    name: 'Skeleton Dial',
    detail: 'Pierced dark bridge with tapered metallic hands and perimeter minute track.',
  },
  {
    number: '03',
    name: 'Mechanical Movement',
    detail: 'Interlocking golden gear train, sculpted dark bridges, and lower balance assembly.',
  },
  {
    number: '04',
    name: 'Case',
    detail: 'Rose-gold-toned middle housing with curved lugs, fluted crown, and brushed caseback.',
  },
  {
    number: '05',
    name: 'Strap',
    detail: 'Deep black patterned leather strap with stitched edges and matching pin buckle.',
  },
] as const;

export function ExplodedView() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const componentsListRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [lockedByUser, setLockedByUser] = useState(false);
  const [videoPaused, setVideoPaused] = useState(false);

  const activeIndexRef = useRef(0);
  const lockedRef = useRef(false);
  lockedRef.current = lockedByUser;
  const reducedMotion = useReducedMotion();

  // Staggered editorial & technical component reveals (never scrubs video time)
  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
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

      const items = componentsListRef.current?.querySelectorAll('.exploded-comp-item');
      if (items?.length) {
        gsap.fromTo(
          items,
          { opacity: 0, x: 18 },
          {
            opacity: 1,
            x: 0,
            duration: 0.85,
            stagger: 0.1,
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

  // Gently highlight the visible component matching the forward-reverse dismantling cycle
  const handleVideoProgress = useCallback((normalizedTime: number) => {
    if (lockedRef.current) return;
    const cycle = normalizedTime <= 0.5 ? normalizedTime * 2 : (1 - normalizedTime) * 2;
    const nextIdx = Math.min(
      VISIBLE_COMPONENTS.length - 1,
      Math.max(0, Math.floor(cycle * VISIBLE_COMPONENTS.length))
    );
    if (nextIdx !== activeIndexRef.current) {
      activeIndexRef.current = nextIdx;
      setActiveIndex(nextIdx);
    }
  }, []);

  const handleSelectComponent = (idx: number) => {
    activeIndexRef.current = idx;
    setActiveIndex(idx);
    setLockedByUser(true);
  };

  return (
    <section
      id="movement"
      ref={sectionRef}
      aria-label="Chapter 03 — Anatomy of Perfection"
      className="relative min-h-screen w-full bg-[#050505] border-t border-[#D4AF78]/15 flex flex-col justify-between py-20 lg:py-14 overflow-hidden"
    >
      {/* Main Three-Part Composition (Left Editorial · Center Exploded Video · Right Components) */}
      <div className="my-auto mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-[225px_minmax(0,1fr)_235px] xl:grid-cols-[245px_minmax(0,1fr)_255px] items-center gap-10 lg:gap-5 xl:gap-7 xl:pr-44">
        {/* Left-Side Editorial Content */}
        <div ref={leftRef} className="space-y-5">
          <div className="flex items-baseline gap-3">
            <span className="font-serif-luxury text-4xl xl:text-5xl font-light text-[#D4AF78]/30 leading-none select-none">
              03
            </span>
            <span className="text-[10px] uppercase tracking-[0.36em] text-[#D4AF78]">
              03 / The Movement
            </span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-4xl xl:text-[2.85rem] font-light text-[#F5F0E8] leading-[1.08]">
            Complexity.
            <br />
            <span className="text-[#F5F0E8]/90">Beautifully revealed.</span>
          </h2>

          <p className="text-sm text-[#9A9894] font-light leading-relaxed">
            Discover the extraordinary artistry hidden within.
          </p>

          <div
            ref={dividerRef}
            aria-hidden="true"
            className="h-px w-20 bg-gradient-to-r from-[#D4AF78] to-transparent origin-left"
          />

          <p className="text-xs text-[#9A9894]/85 font-light leading-relaxed">
            Every visible layer separates in continuous motion—from curved crystal and skeleton bridge to exposed golden wheel train and leather strap.
          </p>

          <div className="pt-1">
            <MagneticButton
              type="button"
              variant="ghost"
              onClick={() => scrollToTarget('#experience')}
              className="!px-0 !py-2 text-[#D4AF78] hover:text-[#F5F0E8]"
            >
              <span>Explore the Details</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </MagneticButton>
          </div>
        </div>

        {/* Center Exploded Mechanical Watch Animation (all parts inside viewport) */}
        <div className="relative w-full">
          <div className="relative aspect-video w-full overflow-hidden bg-[#050505]">
            <SeamlessVideo
              src={ASSET_MANIFEST.videos.clip3Loop}
              posterSrc={ASSET_MANIFEST.images.k3}
              reducedMotionSrc={ASSET_MANIFEST.images.k4}
              alt="Continuous mechanical dismantling and reassembly of the AUREVON skeleton timepiece"
              preload="auto"
              fit="contain"
              maskClassName="mask-exploded-stage"
              showPauseControl={false}
              paused={videoPaused}
              onPausedChange={setVideoPaused}
              onProgress={handleVideoProgress}
            />
          </div>
        </div>

        {/* Right-Side Visible Component Descriptions with Technical Annotation Lines */}
        <div
          ref={componentsListRef}
          onMouseLeave={() => setLockedByUser(false)}
          className="space-y-3"
        >
          <p className="text-[10px] uppercase tracking-[0.34em] text-[#9A9894] mb-3">
            Visible Architecture
          </p>

          <div className="space-y-2.5" role="list" aria-label="Exploded timepiece components">
            {VISIBLE_COMPONENTS.map((comp, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={comp.number}
                  type="button"
                  role="listitem"
                  onClick={() => handleSelectComponent(idx)}
                  onMouseEnter={() => handleSelectComponent(idx)}
                  className="exploded-comp-item group relative w-full text-left py-2 border-b border-[#D4AF78]/12 transition-colors cursor-pointer focus-visible:outline-none"
                >
                  <div className="flex items-center gap-3">
                    {/* Animated technical annotation hairline reaching toward the watch stage */}
                    <span
                      aria-hidden="true"
                      className={`hidden lg:block h-px transition-all duration-500 ease-out shrink-0 ${
                        isActive
                          ? 'w-7 bg-[#D4AF78]'
                          : 'w-2.5 bg-[#9A9894]/30 group-hover:w-5 group-hover:bg-[#D4AF78]/65'
                      }`}
                    />
                    <span
                      className={`text-[10px] tracking-[0.26em] transition-colors duration-300 ${
                        isActive ? 'text-[#D4AF78]' : 'text-[#9A9894]/65'
                      }`}
                    >
                      {comp.number}
                    </span>
                    <span
                      className={`font-serif-luxury text-lg xl:text-xl font-light transition-colors duration-300 ${
                        isActive ? 'text-[#F5F0E8]' : 'text-[#9A9894] group-hover:text-[#F5F0E8]'
                      }`}
                    >
                      {comp.name}
                    </span>
                  </div>

                  <p
                    className={`mt-1 lg:pl-10 text-[11px] leading-relaxed font-light transition-all duration-300 ${
                      isActive ? 'text-[#9A9894] opacity-100' : 'text-[#9A9894]/60 opacity-80'
                    }`}
                  >
                    {comp.detail}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="pt-2 flex items-center justify-between text-[10px] uppercase tracking-[0.26em]">
            <button
              type="button"
              onClick={() => scrollToTarget('#experience')}
              className="group inline-flex items-center gap-2 text-[#D4AF78] hover:text-[#F5F0E8] transition-colors cursor-pointer"
            >
              <span>Discover More</span>
              <ArrowRight
                className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Accessible viewport-anchored pause/play toggle */}
      <button
        type="button"
        onClick={() => setVideoPaused((p) => !p)}
        aria-label={videoPaused ? 'Play exploded movement film' : 'Pause exploded movement film'}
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

      {/* Bottom Previous / Next Chapter Navigation */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-8 lg:pt-4 flex items-center justify-between border-t border-[#D4AF78]/10 text-[10px] uppercase tracking-[0.28em]">
        <button
          type="button"
          onClick={() => scrollToTarget('#timepiece')}
          className="group inline-flex items-center gap-2.5 text-[#9A9894] hover:text-[#F5F0E8] transition-colors cursor-pointer"
        >
          <ArrowLeft
            className="w-3 h-3 text-[#D4AF78]/75 transition-transform duration-300 group-hover:-translate-x-1"
            aria-hidden="true"
          />
          <span>Previous · 02 Timepiece</span>
        </button>

        <div className="hidden sm:flex xl:hidden items-center gap-2 text-[#9A9894]">
          <button type="button" onClick={() => scrollToTarget('#hero')} className="hover:text-[#F5F0E8] cursor-pointer">01</button>
          <span>/</span>
          <button type="button" onClick={() => scrollToTarget('#timepiece')} className="hover:text-[#F5F0E8] cursor-pointer">02</button>
          <span>/</span>
          <span className="text-[#D4AF78]">03</span>
        </div>

        <button
          type="button"
          onClick={() => scrollToTarget('#craftsmanship')}
          className="group inline-flex items-center gap-2.5 text-[#9A9894] hover:text-[#D4AF78] transition-colors cursor-pointer"
        >
          <span>Next · Craftsmanship</span>
          <ArrowRight
            className="w-3 h-3 text-[#D4AF78]/75 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </section>
  );
}
