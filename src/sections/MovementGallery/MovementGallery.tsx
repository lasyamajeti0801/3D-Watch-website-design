import { VideoGallery } from '../../components/VideoGallery/VideoGallery';

export function MovementGallery() {
  return (
    <section
      id="gallery"
      aria-label="Movement Gallery — Beauty in Motion"
      className="relative w-full bg-[#080808] border-t border-[#D4AF78]/15 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="max-w-2xl mb-12 sm:mb-16">
          <p className="text-[10px] uppercase tracking-[0.38em] text-[#D4AF78] mb-3">
            Movement Gallery
          </p>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl font-light text-[#F5F0E8] mb-4">
            Beauty in motion.
          </h2>
          <p className="text-sm text-[#9A9894] font-light leading-relaxed">
            Explore the three curated motion studies — from dark-to-light emergence and elevated plinth poise to full mechanical separation.
          </p>
        </div>

        <VideoGallery />
      </div>
    </section>
  );
}
