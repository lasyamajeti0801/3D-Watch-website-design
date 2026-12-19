import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brand';
import { scrollToTarget } from '../../hooks/useSmoothScroll';

interface NavbarProps {
  onOpenEnquiry: () => void;
}

export function Navbar({ onOpenEnquiry }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section with IntersectionObserver
  useEffect(() => {
    const sectionIds = ['hero', 'timepiece', 'movement', 'craftsmanship', 'gallery', 'experience', 'enquiry'];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-35% 0px -45% 0px', threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  // Escape-to-close mobile menu
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavigate = (href: string) => {
    setMobileMenuOpen(false);
    scrollToTarget(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#050505]/82 backdrop-blur-md border-b border-[#D4AF78]/15 py-3.5'
            : 'bg-gradient-to-b from-[#050505]/75 to-transparent py-5'
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 flex items-center justify-between">
          {/* Left: Brand wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('#hero');
            }}
            className="font-serif-luxury text-xl sm:text-2xl tracking-[0.34em] uppercase text-[#F5F0E8] hover:text-[#D4AF78] transition-colors duration-300"
            aria-label={`${BRAND_CONFIG.name} — Return to top`}
          >
            {BRAND_CONFIG.name}
          </a>

          {/* Center: Desktop Section Links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center lg:gap-6 xl:gap-10">
            {BRAND_CONFIG.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.href);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative py-1.5 whitespace-nowrap text-[11px] uppercase tracking-[0.22em] xl:tracking-[0.24em] transition-colors duration-300 ${
                    isActive ? 'text-[#D4AF78]' : 'text-[#F5F0E8]/75 hover:text-[#F5F0E8]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-px bg-[#D4AF78] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Private Enquiry + Menu Trigger */}
          <div className="flex items-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap text-[11px] uppercase tracking-[0.22em] xl:tracking-[0.24em] text-[#D4AF78] hover:text-[#F5F0E8] border border-[#D4AF78]/35 hover:border-[#D4AF78] px-4 py-2 transition-all duration-300 cursor-pointer"
            >
              <span>Private Enquiry</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="aurevon-fullscreen-menu"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="p-2 text-[#F5F0E8] hover:text-[#D4AF78] transition-colors duration-300 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Minimal Luxury Menu Overlay */}
      <div
        id="aurevon-fullscreen-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={`fixed inset-0 z-50 bg-[#050505]/97 backdrop-blur-lg flex flex-col justify-between px-6 sm:px-14 py-8 transition-all duration-500 ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-serif-luxury text-xl tracking-[0.34em] uppercase text-[#F5F0E8]">
            {BRAND_CONFIG.name}
          </span>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="p-2 text-[#F5F0E8] hover:text-[#D4AF78] transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav aria-label="Fullscreen menu" className="my-auto flex flex-col gap-5 sm:gap-7 max-w-2xl">
          {[
            { id: 'hero', label: '00 — Prelude', href: '#hero' },
            { id: 'timepiece', label: '01 — The Timepiece', href: '#timepiece' },
            { id: 'movement', label: '02 — Anatomy & Movement', href: '#movement' },
            { id: 'craftsmanship', label: '03 — Craftsmanship', href: '#craftsmanship' },
            { id: 'gallery', label: '04 — Motion Gallery', href: '#gallery' },
            { id: 'experience', label: '05 — Interactive Inspection', href: '#experience' },
            { id: 'philosophy', label: '06 — Philosophy', href: '#philosophy' },
            { id: 'enquiry', label: '07 — Private Enquiry', href: '#enquiry' },
          ].map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavigate(item.href);
              }}
              className="group flex items-baseline justify-between border-b border-[#D4AF78]/12 pb-3 text-left"
            >
              <span className="font-serif-luxury text-2xl sm:text-4xl font-light tracking-[0.06em] text-[#F5F0E8] group-hover:text-[#D4AF78] transition-colors duration-300">
                {item.label}
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#D4AF78]/50 group-hover:text-[#D4AF78] group-hover:translate-x-1 transition-all duration-300" />
            </a>
          ))}
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#D4AF78]/15 pt-6 text-xs text-[#9A9894]">
          <p className="tracking-[0.2em] uppercase">{BRAND_CONFIG.tagline}</p>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenEnquiry();
            }}
            className="text-left sm:text-right uppercase tracking-[0.24em] text-[#D4AF78] hover:text-[#F5F0E8] transition-colors cursor-pointer"
          >
            Request Private Viewing →
          </button>
        </div>
      </div>
    </>
  );
}
