import { useEffect, useState } from 'react';
import { ASSET_MANIFEST } from '../../config/assetManifest';
import { BRAND_CONFIG } from '../../config/brand';
import { preloadFrameSequence, preloadStaticImage } from '../../utils/frameCache';
import { useReducedMotion } from '../../hooks/useMediaPreferences';

interface PreloaderProps {
  onComplete: () => void;
}

const warmedVideoUrls = new Set<string>();

function preloadVideoAsset(src: string): Promise<void> {
  if (warmedVideoUrls.has(src)) return Promise.resolve();
  warmedVideoUrls.add(src);

  return new Promise((resolve) => {
    const vid = document.createElement('video');
    vid.preload = 'auto';
    vid.muted = true;
    vid.playsInline = true;
    const done = () => {
      vid.removeEventListener('canplaythrough', done);
      vid.removeEventListener('loadeddata', done);
      vid.removeEventListener('error', done);
      resolve();
    };
    vid.addEventListener('canplaythrough', done, { once: true });
    vid.addEventListener('loadeddata', done, { once: true });
    vid.addEventListener('error', done, { once: true });
    vid.src = src;
    vid.load();
    window.setTimeout(done, 4000);
  });
}

/**
 * Prioritizes critical Hero assets (k2 illuminated poster + clip1Loop video readiness)
 * before entry, then sequentially preloads clip2Loop and clip3Loop in the background
 * before downstream sections enter the viewport.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let finished = false;
    let cancelled = false;
    const weights = {
      poster: 0,
      video: 0,
    };

    const warmSubsequentMedia = async () => {
      await preloadVideoAsset(ASSET_MANIFEST.videos.clip2Loop);
      if (cancelled) return;
      await preloadVideoAsset(ASSET_MANIFEST.videos.clip3Loop);
      if (cancelled) return;
      preloadFrameSequence('clip2', { concurrency: 3 });
      preloadFrameSequence('clip3', { concurrency: 3 });
    };

    const syncProgress = () => {
      if (cancelled) return;
      const total = Math.round(weights.poster * 35 + weights.video * 65);
      setProgress((prev) => Math.max(prev, Math.min(100, total)));

      if (weights.poster >= 1 && weights.video >= 1 && !finished) {
        finished = true;
        void warmSubsequentMedia();

        setExiting(true);
        window.setTimeout(
          () => {
            if (!cancelled) onComplete();
          },
          reducedMotion ? 80 : 480
        );
      }
    };

    preloadStaticImage(ASSET_MANIFEST.images.k2).then(() => {
      weights.poster = 1;
      syncProgress();
    });

    const video = document.createElement('video');
    video.preload = 'auto';
    video.muted = true;
    video.playsInline = true;

    const markVideoReady = () => {
      weights.video = 1;
      syncProgress();
    };

    const onProgress = () => {
      if (video.buffered.length > 0 && video.duration > 0) {
        const ratio = Math.min(0.95, video.buffered.end(0) / Math.min(video.duration, 2.5));
        weights.video = Math.max(weights.video, ratio);
        syncProgress();
      }
    };

    video.addEventListener('canplay', markVideoReady, { once: true });
    video.addEventListener('loadeddata', markVideoReady, { once: true });
    video.addEventListener('progress', onProgress);
    video.addEventListener('error', markVideoReady, { once: true });
    video.src = ASSET_MANIFEST.videos.clip1Loop;
    video.load();

    const safetyTimer = window.setTimeout(() => {
      if (!finished && !cancelled) {
        finished = true;
        void warmSubsequentMedia();
        setProgress(100);
        setExiting(true);
        window.setTimeout(() => {
          if (!cancelled) onComplete();
        }, reducedMotion ? 50 : 420);
      }
    }, 3200);

    return () => {
      cancelled = true;
      video.removeEventListener('canplay', markVideoReady);
      video.removeEventListener('loadeddata', markVideoReady);
      video.removeEventListener('progress', onProgress);
      video.removeEventListener('error', markVideoReady);
      window.clearTimeout(safetyTimer);
    };
  }, [onComplete, reducedMotion]);

  const circumference = 2 * Math.PI * 52;
  const strokeDashoffset = circumference * (1 - progress / 100);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${BRAND_CONFIG.name}, ${progress} percent`}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] transition-opacity duration-700 ease-out ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center">
        <div className="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center mb-8">
          <svg
            viewBox="0 0 120 120"
            className="w-full h-full -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="rgba(212, 175, 120, 0.14)"
              strokeWidth="1"
            />
            <circle
              cx="60"
              cy="60"
              r="44"
              fill="none"
              stroke="rgba(154, 152, 148, 0.18)"
              strokeWidth="1"
              strokeDasharray="1 10.5"
            />
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="#D4AF78"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-[stroke-dashoffset] duration-150 ease-out"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-sans-luxury text-xs tracking-[0.3em] text-[#D4AF78] tabular-nums">
              {String(progress).padStart(2, '0')}%
            </span>
          </div>
        </div>

        <h1 className="font-serif-luxury text-3xl sm:text-4xl tracking-[0.42em] font-light text-[#F5F0E8] uppercase pl-[0.42em]">
          {BRAND_CONFIG.name}
        </h1>
        <p className="mt-3 text-[11px] uppercase tracking-[0.35em] text-[#9A9894]">
          {BRAND_CONFIG.tagline}
        </p>

        <div className="mt-8 w-48 sm:w-56 h-px bg-[#D4AF78]/15 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#A67C52] via-[#D4AF78] to-[#F5F0E8] transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
