import { useRef, useState } from 'react';
import { Maximize2, Pause, Play } from 'lucide-react';
import { VIDEO_GALLERY_ITEMS } from '../../config/brand';
import { SeamlessVideo } from '../SeamlessVideo/SeamlessVideo';

export function VideoGallery() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const activeClip = VIDEO_GALLERY_ITEMS[selectedIndex];

  const handleSelectClip = (idx: number) => {
    setSelectedIndex(idx);
    setPaused(false);
  };

  const handleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen?.().catch(() => {});
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Main Continuous Cinematic Video Stage */}
      <div
        ref={containerRef}
        className="lg:col-span-8 relative bg-[#050505] border border-[#D4AF78]/20 overflow-hidden"
      >
        <div className="relative aspect-video w-full bg-[#050505]">
          <SeamlessVideo
            src={activeClip.src}
            posterSrc={activeClip.poster}
            reducedMotionSrc={activeClip.poster}
            alt={`${activeClip.title} — ${activeClip.description}`}
            preload="auto"
            fit="contain"
            maskClassName={activeClip.id === 'clip3' ? 'mask-exploded-stage' : 'mask-watch-stage'}
            showPauseControl={false}
            paused={paused}
            onPausedChange={setPaused}
          />
        </div>

        {/* Minimal Luxury Caption & Accessible Pause/Fullscreen Strip (no progress bar or play overlay) */}
        <div className="bg-[#090909] border-t border-[#D4AF78]/15 px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#D4AF78] shrink-0">
              {activeClip.index}
            </span>
            <span className="h-3 w-px bg-[#D4AF78]/25 shrink-0" aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#F5F0E8]/90 truncate">
              {activeClip.title} · {activeClip.subtitle}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? `Play ${activeClip.title}` : `Pause ${activeClip.title}`}
              aria-pressed={paused}
              className="p-1.5 text-[#9A9894] hover:text-[#D4AF78] transition-colors cursor-pointer"
            >
              {paused ? (
                <Play className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Pause className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={handleFullscreen}
              aria-label="Toggle fullscreen video"
              className="p-1.5 text-[#9A9894] hover:text-[#D4AF78] transition-colors cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Clip Selector Cards */}
      <div className="lg:col-span-4 flex flex-col gap-4">
        {VIDEO_GALLERY_ITEMS.map((item, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectClip(idx)}
              aria-pressed={isSelected}
              className={`text-left p-5 border transition-all duration-300 cursor-pointer ${
                isSelected
                  ? 'border-[#D4AF78]/70 bg-[#101010]'
                  : 'border-[#D4AF78]/15 bg-[#080808] hover:border-[#D4AF78]/40'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF78]">
                  {item.durationHint}
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#9A9894]">
                  {isSelected ? 'Playing' : 'Select'}
                </span>
              </div>
              <h3 className="font-serif-luxury text-2xl font-light text-[#F5F0E8] mb-1.5">
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed text-[#9A9894]">{item.description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
