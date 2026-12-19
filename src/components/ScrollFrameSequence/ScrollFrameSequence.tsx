import { useEffect, useRef, useState } from 'react';
import { ASSET_MANIFEST, type ClipKey } from '../../config/assetManifest';
import {
  getBestLoadedFrame,
  preloadFrameSequence,
  subscribeSequenceProgress,
} from '../../utils/frameCache';
import { useMediaQuery, useReducedMotion } from '../../hooks/useMediaPreferences';

export interface ScrollFrameSequenceProps {
  clip: ClipKey;
  /** Controlled normalized progress (0..1). Prefer progressRef for high-frequency scroll. */
  progress?: number;
  /** Mutable progress ref (0..1) read inside rAF to avoid React re-renders during scroll. */
  progressRef?: React.MutableRefObject<number>;
  /** Play sequence from final frame back to frame 0 */
  reverse?: boolean;
  /** Poster image displayed before first frame decodes */
  posterSrc?: string;
  /** Static image shown when prefers-reduced-motion is active and no manual scrub is used */
  reducedMotionSrc?: string;
  alt: string;
  fit?: 'cover' | 'contain';
  mobileFit?: 'cover' | 'contain';
  objectPosition?: { x: number; y: number };
  mobileObjectPosition?: { x: number; y: number };
  maxDpr?: number;
  className?: string;
  /** Allow manual pointer scrub/drag directly on the canvas */
  interactiveScrub?: boolean;
  onManualProgress?: (nextProgress: number) => void;
  onLoadProgress?: (loaded: number, total: number) => void;
  /** Optional scale multiplier (e.g. zoom inspection) */
  zoom?: number;
  /** Pan offset in percentage (-50..50) when zoomed */
  pan?: { x: number; y: number };
}

export function ScrollFrameSequence({
  clip,
  progress = 0,
  progressRef,
  reverse = false,
  posterSrc,
  reducedMotionSrc,
  alt,
  fit = 'contain',
  mobileFit = 'contain',
  objectPosition = { x: 0.5, y: 0.5 },
  mobileObjectPosition = { x: 0.5, y: 0.5 },
  maxDpr = 2,
  className = '',
  interactiveScrub = false,
  onManualProgress,
  onLoadProgress,
  zoom = 1,
  pan = { x: 0, y: 0 },
}: ScrollFrameSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const [hasFirstFrame, setHasFirstFrame] = useState(false);

  const internalProgressRef = useRef(progress);
  const smoothedProgressRef = useRef(progress);
  const isVisibleRef = useRef(true);
  const lastDrawnRef = useRef<{
    resolvedIndex: number;
    width: number;
    height: number;
    zoom: number;
    panX: number;
    panY: number;
    fitMode: string;
  }>({
    resolvedIndex: -1,
    width: 0,
    height: 0,
    zoom: 1,
    panX: 0,
    panY: 0,
    fitMode: '',
  });
  const dirtyRef = useRef(true);
  const dragStateRef = useRef<{ active: boolean; startX: number; startProgress: number }>({
    active: false,
    startX: 0,
    startProgress: 0,
  });

  useEffect(() => {
    internalProgressRef.current = progress;
    dirtyRef.current = true;
  }, [progress]);

  useEffect(() => {
    dirtyRef.current = true;
  }, [zoom, pan.x, pan.y, fit, mobileFit, isMobile, reverse]);

  // Preload sequence and listen for newly decoded frames
  useEffect(() => {
    preloadFrameSequence(clip, { reverseOrder: reverse });
    const unsub = subscribeSequenceProgress(clip, (loaded, total) => {
      onLoadProgress?.(loaded, total);
      dirtyRef.current = true;
    });
    return unsub;
  }, [clip, reverse, onLoadProgress]);

  // Canvas resize observer
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      const nextW = Math.max(1, Math.round(rect.width * dpr));
      const nextH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
        dirtyRef.current = true;
      }
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(container);
    return () => ro.disconnect();
  }, [maxDpr]);

  // Track container visibility so offscreen sequences consume zero GPU/rAF work
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;
          if (entry.isIntersecting) dirtyRef.current = true;
        });
      },
      { rootMargin: '250px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Coordinated rAF draw loop — smooths progress & skips redraws when frame & transform match
  useEffect(() => {
    if (reducedMotion && !interactiveScrub) return;

    let rafId = 0;
    const totalFrames = ASSET_MANIFEST.frames[clip].count;

    const render = () => {
      const canvas = canvasRef.current;
      if (canvas && isVisibleRef.current) {
        const targetP = Math.max(
          0,
          Math.min(1, progressRef ? progressRef.current : internalProgressRef.current)
        );

        // Micro-damping eliminates stepped wheel/slider frame jumps
        const delta = targetP - smoothedProgressRef.current;
        if (Math.abs(delta) < 0.0006) {
          smoothedProgressRef.current = targetP;
        } else {
          smoothedProgressRef.current += delta * 0.3;
        }

        const mappedP = reverse
          ? 1 - smoothedProgressRef.current
          : smoothedProgressRef.current;
        const targetIndex = Math.round(mappedP * (totalFrames - 1));
        const { frame, resolvedIndex } = getBestLoadedFrame(clip, targetIndex);

        const activeFit = isMobile ? mobileFit : fit;
        const activePos = isMobile ? mobileObjectPosition : objectPosition;
        const last = lastDrawnRef.current;

        const changed =
          dirtyRef.current ||
          resolvedIndex !== last.resolvedIndex ||
          canvas.width !== last.width ||
          canvas.height !== last.height ||
          zoom !== last.zoom ||
          pan.x !== last.panX ||
          pan.y !== last.panY ||
          activeFit !== last.fitMode;

        if (changed && frame) {
          const ctx = canvas.getContext('2d', { alpha: false });
          if (ctx) {
            const cw = canvas.width;
            const ch = canvas.height;
            const iw = frame instanceof HTMLImageElement ? frame.naturalWidth || 1600 : frame.width;
            const ih = frame instanceof HTMLImageElement ? frame.naturalHeight || 900 : frame.height;

            ctx.fillStyle = '#050505';
            ctx.fillRect(0, 0, cw, ch);

            const scale =
              activeFit === 'cover'
                ? Math.max(cw / iw, ch / ih)
                : Math.min(cw / iw, ch / ih);

            const drawW = iw * scale * zoom;
            const drawH = ih * scale * zoom;

            const baseX = (cw - drawW) * activePos.x;
            const baseY = (ch - drawH) * activePos.y;
            const offsetX = (pan.x / 100) * cw;
            const offsetY = (pan.y / 100) * ch;

            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(frame, baseX + offsetX, baseY + offsetY, drawW, drawH);

            // Seamlessly cover the corner star mark using surrounding background colors
            const rx = Math.floor(baseX + offsetX + drawW * 0.883);
            const ry = Math.floor(baseY + offsetY + drawH * 0.793);
            const rw = Math.ceil(drawW * 0.047);
            const rh = Math.ceil(drawH * 0.082);
            if (rx >= 0 && ry >= 0 && rx + rw <= cw && ry + rh <= ch && rw > 4 && rh > 4) {
              const imgData = ctx.getImageData(rx, ry, rw, rh);
              const d = imgData.data;
              const cxMid = rw * 0.5;
              const cyMid = rh * 0.5;
              for (let py = 1; py < rh - 1; py++) {
                const ny = Math.abs((py - cyMid) / cyMid);
                const maxDx = Math.pow(Math.max(0, 1 - Math.pow(ny, 0.75)), 1.35) * (rw * 0.48);
                const xStart = Math.max(1, Math.floor(cxMid - maxDx));
                const xEnd = Math.min(rw - 2, Math.ceil(cxMid + maxDx));
                if (xEnd <= xStart) continue;
                const li = (py * rw + (xStart - 1)) * 4;
                const ri = (py * rw + (xEnd + 1)) * 4;
                const span = xEnd - xStart + 2;
                for (let px = xStart; px <= xEnd; px++) {
                  const t = (px - xStart + 1) / span;
                  const idx = (py * rw + px) * 4;
                  d[idx] = Math.round(d[li] * (1 - t) + d[ri] * t);
                  d[idx + 1] = Math.round(d[li + 1] * (1 - t) + d[ri + 1] * t);
                  d[idx + 2] = Math.round(d[li + 2] * (1 - t) + d[ri + 2] * t);
                }
              }
              ctx.putImageData(imgData, rx, ry);
            }

            lastDrawnRef.current = {
              resolvedIndex,
              width: cw,
              height: ch,
              zoom,
              panX: pan.x,
              panY: pan.y,
              fitMode: activeFit,
            };
            dirtyRef.current = false;
            if (!hasFirstFrame) setHasFirstFrame(true);
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [
    clip,
    reverse,
    progressRef,
    fit,
    mobileFit,
    objectPosition,
    mobileObjectPosition,
    isMobile,
    zoom,
    pan.x,
    pan.y,
    reducedMotion,
    interactiveScrub,
    hasFirstFrame,
  ]);

  // Pointer drag-to-scrub support (preserves vertical page scroll on touch)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactiveScrub || !onManualProgress) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startProgress: progressRef ? progressRef.current : internalProgressRef.current,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactiveScrub || !dragStateRef.current.active || !onManualProgress) return;
    const width = containerRef.current?.clientWidth || 600;
    const delta = (e.clientX - dragStateRef.current.startX) / (width * 0.65);
    const next = Math.max(0, Math.min(1, dragStateRef.current.startProgress + delta));
    onManualProgress(next);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if pointer was already released
    }
  };

  const staticFallback = reducedMotionSrc || posterSrc || ASSET_MANIFEST.frames[clip].files[0];

  if (reducedMotion && !interactiveScrub) {
    return (
      <div
        ref={containerRef}
        className={`relative w-full h-full overflow-hidden bg-[#050505] ${className}`}
        role="img"
        aria-label={alt}
      >
        <img
          src={staticFallback}
          alt={alt}
          className={`w-full h-full ${
            (isMobile ? mobileFit : fit) === 'cover' ? 'object-cover' : 'object-contain'
          }`}
        />
        <div className="watch-edge-vignette absolute inset-0" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={interactiveScrub ? { touchAction: 'pan-y' } : undefined}
      className={`relative w-full h-full overflow-hidden bg-[#050505] ${
        interactiveScrub ? 'cursor-grab active:cursor-grabbing select-none' : ''
      } ${className}`}
    >
      {posterSrc && (
        <img
          src={posterSrc}
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 w-full h-full transition-opacity duration-700 ease-out ${
            hasFirstFrame ? 'opacity-0' : 'opacity-100'
          } ${(isMobile ? mobileFit : fit) === 'cover' ? 'object-cover' : 'object-contain'}`}
        />
      )}
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={alt}
        className="block w-full h-full"
      />
      <div className="watch-edge-vignette absolute inset-0" aria-hidden="true" />
    </div>
  );
}
