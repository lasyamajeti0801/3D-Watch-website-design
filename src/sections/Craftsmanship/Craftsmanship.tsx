import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ASSET_MANIFEST } from '../../config/assetManifest';
import { useMediaQuery, useReducedMotion } from '../../hooks/useMediaPreferences';

gsap.registerPlugin(ScrollTrigger);

interface EditorialBlock {
  number: string;
  tag: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  imageStyle: string;
  reverse?: boolean;
}

const CRAFT_ITEMS: EditorialBlock[] = [
  {
    number: '01',
    tag: 'The Case & Silhouette',
    title: 'Warm rose-gold tones shaped with restraint.',
    body: 'Curved lugs taper naturally from a stepped metallic bezel, framing the timepiece in balanced proportion and warm brushed highlights.',
    image: ASSET_MANIFEST.images.k2,
    imageAlt: 'Macro perspective of the rose-gold-toned bezel and sculpted lugs resting on dark stone',
    imageStyle: 'scale-125 object-[45%_32%]',
  },
  {
    number: '02',
    tag: 'Skeleton Architecture',
    title: 'Openworked depth, illuminated from within.',
    body: 'Across the pierced dark dial plate, interlocking golden gears, ruby-toned pivot bearings, and the lower balance cage remain unobstructed.',
    image: ASSET_MANIFEST.images.k3,
    imageAlt: 'Close view of the openworked skeleton dial and exposed golden mechanical wheel train',
    imageStyle: 'scale-150 object-[47%_46%]',
    reverse: true,
  },
  {
    number: '03',
    tag: 'Strap & Finishing',
    title: 'Tactile dark leather meets brushed metalwork.',
    body: 'A deep black patterned leather strap with crisp perimeter stitching joins a matching rose-gold-toned buckle and fluted winding crown.',
    image: ASSET_MANIFEST.images.k4,
    imageAlt: 'Detail of the separated case, fluted crown, brushed caseback, and dark textured leather strap',
    imageStyle: 'scale-[1.35] object-[78%_52%]',
  },
];

export function Craftsmanship() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>('.craft-reveal');
      blocks.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      if (isDesktop) {
        const parallaxImages = gsap.utils.toArray<HTMLElement>('.craft-parallax');
        parallaxImages.forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: img.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, isDesktop]);

  return (
    <section
      id="craftsmanship"
      ref={sectionRef}
      aria-label="Craftsmanship"
      className="relative w-full bg-[#050505] border-t border-[#D4AF78]/15 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Editorial Intro */}
        <div className="craft-reveal max-w-2xl mb-16 sm:mb-24">
          <p className="text-[10px] uppercase tracking-[0.38em] text-[#D4AF78] mb-3">
            Craftsmanship
          </p>
          <h2 className="font-serif-luxury text-4xl sm:text-6xl font-light text-[#F5F0E8] leading-[1.08]">
            Every detail tells a story.
          </h2>
          <div className="mt-6 h-px w-28 bg-gradient-to-r from-[#D4AF78] to-transparent" />
        </div>

        {/* Full-Width Sculptural Silhouette Lead Image */}
        <div className="craft-reveal relative mb-20 sm:mb-28 border border-[#D4AF78]/15 overflow-hidden bg-[#050505]">
          <div className="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden">
            <img
              src={ASSET_MANIFEST.images.k3}
              alt="Full sculptural silhouette of the AUREVON skeleton timepiece in warm directional lighting"
              loading="lazy"
              className="craft-parallax w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
          <div className="watch-edge-vignette absolute inset-0" aria-hidden="true" />
          <div className="relative sm:absolute sm:bottom-6 sm:left-8 z-10 p-5 sm:p-0 max-w-md">
            <p className="text-[10px] uppercase tracking-[0.32em] text-[#D4AF78] mb-1">
              Sculptural Poise
            </p>
            <p className="text-xs sm:text-sm text-[#F5F0E8]/90 font-light">
              Balanced contrast between warm rose-gold-toned surfaces, dark openworked bridges, and obsidian negative space.
            </p>
          </div>
        </div>

        {/* Alternating Asymmetric Editorial Chapters */}
        <div className="space-y-20 sm:space-y-28">
          {CRAFT_ITEMS.map((item) => (
            <article
              key={item.number}
              className="craft-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
            >
              <div
                className={`lg:col-span-7 relative overflow-hidden border border-[#D4AF78]/15 bg-[#080808] group ${
                  item.reverse ? 'lg:order-2' : ''
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className={`craft-parallax w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${item.imageStyle}`}
                  />
                </div>
                <div className="watch-edge-vignette absolute inset-0" aria-hidden="true" />
              </div>

              <div
                className={`lg:col-span-5 space-y-4 ${
                  item.reverse ? 'lg:order-1 lg:pr-6' : 'lg:pl-6'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-[11px] tracking-[0.3em] text-[#D4AF78] uppercase">
                    {item.number}
                  </span>
                  <span className="h-px w-8 bg-[#D4AF78]/40" aria-hidden="true" />
                  <span className="text-[10px] tracking-[0.28em] text-[#9A9894] uppercase">
                    {item.tag}
                  </span>
                </div>

                <h3 className="font-serif-luxury text-3xl sm:text-4xl font-light text-[#F5F0E8] leading-tight">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#9A9894] font-light max-w-md">
                  {item.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
