import { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, MoveHorizontal, Info } from 'lucide-react';
import { ASSET_MANIFEST, type ClipKey } from '../../config/assetManifest';
import { INTERACTIVE_HOTSPOTS } from '../../config/brand';
import { ScrollFrameSequence } from '../../components/ScrollFrameSequence/ScrollFrameSequence';

export function ProductExperience() {
  const [activeClip, setActiveClip] = useState<ClipKey>('clip2');
  const [scrubProgress, setScrubProgress] = useState(0.75);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>(INTERACTIVE_HOTSPOTS[0].id);

  const selectedHotspot =
    INTERACTIVE_HOTSPOTS.find((h) => h.id === selectedHotspotId) ?? INTERACTIVE_HOTSPOTS[0];

  const handleReset = () => {
    setZoomLevel(1);
    setPan({ x: 0, y: 0 });
    setScrubProgress(activeClip === 'clip2' ? 0.75 : 0.45);
  };

  const handleClipSwitch = (clip: ClipKey) => {
    setActiveClip(clip);
    setZoomLevel(1);
    setPan({ x: 0, y: 0 });
    setScrubProgress(clip === 'clip2' ? 0.75 : 0.45);
  };

  const handleZoomToggle = () => {
    setZoomLevel((z) => {
      const next = z === 1 ? 1.55 : z === 1.55 ? 2.1 : 1;
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  return (
    <section
      id="experience"
      aria-label="Interactive Product Experience"
      className="relative w-full bg-[#050505] border-t border-[#D4AF78]/15 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-[10px] uppercase tracking-[0.38em] text-[#D4AF78] mb-3">
              Interactive Frame Inspection
            </p>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl font-light text-[#F5F0E8] mb-3">
              A closer look.
            </h2>
            <p className="text-sm text-[#9A9894] font-light">
              Drag horizontally across the canvas to scrub through the high-resolution sequence, zoom in on visible details, or inspect architectural hotspots.
            </p>
          </div>

          {/* Sequence Mode Switcher */}
          <div className="flex items-center gap-2 border border-[#D4AF78]/20 p-1 bg-[#0B0B0B] self-start">
            <button
              type="button"
              onClick={() => handleClipSwitch('clip2')}
              aria-pressed={activeClip === 'clip2'}
              className={`px-4 py-2 text-[10px] uppercase tracking-[0.24em] transition-colors cursor-pointer ${
                activeClip === 'clip2'
                  ? 'bg-[#D4AF78] text-[#050505] font-medium'
                  : 'text-[#9A9894] hover:text-[#F5F0E8]'
              }`}
            >
              Elevation Sequence
            </button>
            <button
              type="button"
              onClick={() => handleClipSwitch('clip3')}
              aria-pressed={activeClip === 'clip3'}
              className={`px-4 py-2 text-[10px] uppercase tracking-[0.24em] transition-colors cursor-pointer ${
                activeClip === 'clip3'
                  ? 'bg-[#D4AF78] text-[#050505] font-medium'
                  : 'text-[#9A9894] hover:text-[#F5F0E8]'
              }`}
            >
              Exploded Sequence
            </button>
          </div>
        </div>

        {/* Main Interactive Canvas + Hotspot Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Inspection Viewport */}
          <div className="lg:col-span-8 relative border border-[#D4AF78]/20 bg-[#050505] overflow-hidden flex flex-col">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <ScrollFrameSequence
                clip={activeClip}
                progress={scrubProgress}
                interactiveScrub={true}
                onManualProgress={setScrubProgress}
                zoom={zoomLevel}
                pan={pan}
                posterSrc={
                  activeClip === 'clip2' ? ASSET_MANIFEST.images.k2 : ASSET_MANIFEST.images.k3
                }
                alt="Interactive scrubbable view of the AUREVON skeleton timepiece"
                fit="contain"
              />

              {/* Accessible Hotspots (visible on Elevation Sequence when unzoomed) */}
              {activeClip === 'clip2' && zoomLevel === 1 && (
                <div className="absolute inset-0 pointer-events-none">
                  {INTERACTIVE_HOTSPOTS.map((spot, idx) => {
                    const isSelected = spot.id === selectedHotspotId;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setSelectedHotspotId(spot.id)}
                        aria-label={`Inspect ${spot.label}`}
                        aria-pressed={isSelected}
                        style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                        className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full border flex items-center justify-center text-[10px] font-medium transition-all duration-300 cursor-pointer ${
                          isSelected
                            ? 'bg-[#D4AF78] text-[#050505] border-[#F5F0E8] scale-110 shadow-[0_0_16px_rgba(212,175,120,0.65)]'
                            : 'bg-[#050505]/75 text-[#D4AF78] border-[#D4AF78]/60 hover:border-[#F5F0E8] hover:scale-105'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Subtle Drag Instruction Pill */}
              <div className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-2 bg-[#050505]/75 backdrop-blur-sm border border-[#D4AF78]/20 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[#F5F0E8]/85">
                <MoveHorizontal className="w-3.5 h-3.5 text-[#D4AF78]" aria-hidden="true" />
                <span>Drag to scrub frames</span>
              </div>
            </div>

            {/* Bottom Toolbar */}
            <div className="border-t border-[#D4AF78]/15 bg-[#0A0A0A] px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex-1 min-w-[180px] max-w-sm">
                <label
                  htmlFor="experience-scrub-slider"
                  className="sr-only"
                >
                  Scrub inspection sequence
                </label>
                <input
                  id="experience-scrub-slider"
                  type="range"
                  min={0}
                  max={1}
                  step={0.005}
                  value={scrubProgress}
                  onChange={(e) => setScrubProgress(parseFloat(e.target.value))}
                  className="luxury-slider w-full"
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleZoomToggle}
                  className="inline-flex items-center gap-2 border border-[#D4AF78]/25 hover:border-[#D4AF78] px-3.5 py-2 text-[10px] uppercase tracking-[0.22em] text-[#F5F0E8] transition-colors cursor-pointer"
                >
                  {zoomLevel > 1 ? (
                    <ZoomOut className="w-3.5 h-3.5 text-[#D4AF78]" aria-hidden="true" />
                  ) : (
                    <ZoomIn className="w-3.5 h-3.5 text-[#D4AF78]" aria-hidden="true" />
                  )}
                  <span>Zoom {zoomLevel.toFixed(1)}×</span>
                </button>

                {zoomLevel > 1 && (
                  <div className="hidden sm:flex items-center gap-1" aria-label="Pan controls">
                    <button
                      type="button"
                      onClick={() => setPan((p) => ({ ...p, x: Math.min(18, p.x + 6) }))}
                      aria-label="Pan left"
                      className="px-2 py-2 border border-[#D4AF78]/20 text-[10px] text-[#9A9894] hover:text-[#F5F0E8] cursor-pointer"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => setPan((p) => ({ ...p, x: Math.max(-18, p.x - 6) }))}
                      aria-label="Pan right"
                      className="px-2 py-2 border border-[#D4AF78]/20 text-[10px] text-[#9A9894] hover:text-[#F5F0E8] cursor-pointer"
                    >
                      →
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 border border-[#D4AF78]/25 hover:border-[#D4AF78] px-3.5 py-2 text-[10px] uppercase tracking-[0.22em] text-[#9A9894] hover:text-[#F5F0E8] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset View</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Hotspot & Architectural Inspection Panel */}
          <div className="lg:col-span-4 border border-[#D4AF78]/20 bg-[#0A0A0A] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-[#D4AF78] mb-4">
                Visible Feature Index
              </p>

              <div className="space-y-2 mb-8">
                {INTERACTIVE_HOTSPOTS.map((spot, idx) => {
                  const isSelected = spot.id === selectedHotspotId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => {
                        setActiveClip('clip2');
                        setZoomLevel(1);
                        setPan({ x: 0, y: 0 });
                        setScrubProgress(0.75);
                        setSelectedHotspotId(spot.id);
                      }}
                      className={`w-full text-left px-4 py-3 border transition-all duration-200 flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? 'border-[#D4AF78]/65 bg-[#121212] text-[#F5F0E8]'
                          : 'border-[#D4AF78]/10 bg-transparent text-[#9A9894] hover:border-[#D4AF78]/35 hover:text-[#F5F0E8]'
                      }`}
                    >
                      <span className="text-xs tracking-wide">{spot.label}</span>
                      <span className="text-[10px] tracking-[0.25em] text-[#D4AF78]">
                        0{idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-[#D4AF78]/15 pt-6 space-y-2.5">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#D4AF78]">
                  Selected Detail
                </p>
                <h3 className="font-serif-luxury text-2xl font-light text-[#F5F0E8]">
                  {selectedHotspot.label}
                </h3>
                <p className="text-xs text-[#F5F0E8]/85 leading-relaxed">
                  {selectedHotspot.summary}
                </p>
                <p className="text-xs text-[#9A9894] leading-relaxed">
                  {selectedHotspot.detail}
                </p>
              </div>
            </div>

            <div className="border-t border-[#D4AF78]/12 pt-4 flex items-start gap-2.5 text-[11px] text-[#9A9894] leading-relaxed">
              <Info className="w-3.5 h-3.5 text-[#D4AF78] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Driven by high-resolution rendered frame sequences for photorealistic lighting fidelity rather than synthetic free-orbit 3D geometry.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
