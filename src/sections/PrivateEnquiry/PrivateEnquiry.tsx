import { ArrowUpRight } from 'lucide-react';
import { ASSET_MANIFEST } from '../../config/assetManifest';
import { MagneticButton } from '../../components/MagneticButton/MagneticButton';
import type { EnquiryMode } from '../../components/EnquiryModal/EnquiryModal';

interface PrivateEnquiryProps {
  onOpenModal: (mode: EnquiryMode) => void;
}

export function PrivateEnquiry({ onOpenModal }: PrivateEnquiryProps) {
  return (
    <section
      id="enquiry"
      aria-label="Private Enquiry"
      className="relative w-full bg-[#050505] border-t border-[#D4AF78]/15 overflow-hidden py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Dramatic Assembled Watch Visual */}
        <div className="lg:col-span-6 relative border border-[#D4AF78]/15 overflow-hidden bg-[#050505]">
          <div className="aspect-[16/10] w-full overflow-hidden">
            <img
              src={ASSET_MANIFEST.images.k2}
              alt="Assembled AUREVON timepiece bathed in warm directional rim light"
              loading="lazy"
              className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
          <div className="watch-edge-vignette absolute inset-0" aria-hidden="true" />
        </div>

        {/* Conversion Copy & CTAs */}
        <div className="lg:col-span-6 lg:pl-8 space-y-7">
          <p className="text-[10px] uppercase tracking-[0.38em] text-[#D4AF78]">
            Private Salon & Concierge
          </p>

          <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-light text-[#F5F0E8] leading-[1.08]">
            Make every moment extraordinary.
          </h2>

          <p className="text-sm sm:text-base text-[#9A9894] font-light leading-relaxed max-w-lg">
            Experience the AUREVON presentation in detail or submit a demonstration concierge enquiry to explore how interactive digital storytelling elevates luxury horology.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <MagneticButton
              type="button"
              variant="primary"
              onClick={() => onOpenModal('Private Viewing')}
            >
              <span>Request a Private Viewing</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              type="button"
              variant="secondary"
              onClick={() => onOpenModal('Concierge Consultation')}
            >
              <span>Speak with a Concierge</span>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
