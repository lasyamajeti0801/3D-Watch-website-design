import { ArrowUp, ExternalLink } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brand';
import { scrollToTarget } from '../../hooks/useSmoothScroll';

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-[#D4AF78]/15 pt-16 pb-12 px-6 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#D4AF78]/12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <p className="font-serif-luxury text-2xl sm:text-3xl tracking-[0.34em] uppercase text-[#F5F0E8]">
              {BRAND_CONFIG.name}
            </p>
            <p className="text-xs uppercase tracking-[0.28em] text-[#D4AF78]">
              {BRAND_CONFIG.tagline}
            </p>
            <p className="text-xs leading-relaxed text-[#9A9894] max-w-sm">
              {BRAND_CONFIG.concierge.salonLocation} · {BRAND_CONFIG.concierge.hours}
            </p>
          </div>

          {/* Section Navigation */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF78]">
              Navigation
            </p>
            <ul className="space-y-2 text-xs text-[#9A9894]">
              {[
                { label: 'The Timepiece', href: '#timepiece' },
                { label: 'Anatomy & Movement', href: '#movement' },
                { label: 'Craftsmanship', href: '#craftsmanship' },
                { label: 'Motion Gallery', href: '#gallery' },
                { label: 'Interactive Experience', href: '#experience' },
                { label: 'Private Enquiry', href: '#enquiry' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTarget(link.href);
                    }}
                    className="hover:text-[#F5F0E8] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders & Back to Top */}
          <div className="md:col-span-4 flex flex-col justify-between gap-6">
            <div className="space-y-2.5">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF78]">
                Concierge Placeholders
              </p>
              <p className="text-xs text-[#9A9894]">
                Email: {BRAND_CONFIG.concierge.emailPlaceholder}
              </p>
              <p className="text-xs text-[#9A9894]">
                Telephone: {BRAND_CONFIG.concierge.phonePlaceholder}
              </p>
            </div>

            <div className="flex md:justify-end">
              <button
                type="button"
                onClick={() => scrollToTarget(0)}
                aria-label="Back to top"
                className="inline-flex items-center gap-2.5 border border-[#D4AF78]/30 hover:border-[#D4AF78] px-4 py-2.5 text-[10px] uppercase tracking-[0.26em] text-[#F5F0E8] hover:text-[#D4AF78] transition-colors cursor-pointer"
              >
                <span>Back to Top</span>
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Portfolio Disclosure & Developer Credit */}
        <div className="pt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5 text-xs text-[#9A9894]">
          <p className="leading-relaxed max-w-2xl">
            Portfolio Concept Disclosure: AUREVON is a fictional luxury horology digital showcase created solely for interactive design and engineering demonstration.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
            <span className="text-[#F5F0E8]/90">{BRAND_CONFIG.developer.credit}</span>
            <a
              href={BRAND_CONFIG.developer.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#D4AF78] hover:text-[#F5F0E8] transition-colors"
            >
              <span>{BRAND_CONFIG.developer.cta}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
