import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useMediaPreferences';

export interface SeamlessVideoProps {
  src: string;
  posterSrc: string;
  reducedMotionSrc?: string;
  alt: string;
  preload?: 'auto' | 'metadata' | 'none';
  fit?: 'cover' | 'contain';
  objectPosition?: string;
  className?: string;
  mediaClassName?: string;
  maskClassName?: string;
  /** Play immediately on mount (e.g. Hero) without waiting for intersection */
  immediate?: boolean;
  /** IntersectionObserver rootMargin for starting playback slightly before entering */
  rootMargin?: string;
  /** Show a discreet accessible pause/play control */
  showPauseControl?: boolean;
  pauseControlClassName?: string;
  /** Optional external pause state control */
  paused?: boolean;
  onPausedChange?: (paused: boolean) => void;
  /** Fires on timeupdate with normalized playback progress (0..1) */
  onProgress?: (normalizedTime: number) => void;
  /** Optional ref to expose the underlying video element */
  videoRefExternal?: React.RefObject<HTMLVideoElement | null>;
}

/**
 * GIF-like continuous HTML5 MP4 video player:
 * - autoPlay, muted, loop, playsInline with zero native controls or progress bars
 * - Persistent poster fallback until the first video frame is ready (zero black flash)
 * - IntersectionObserver auto-play on enter & auto-pause offscreen
 * - Graceful autoplay-restriction handling and reduced-motion support
 * - Accessible, non-intrusive pause/play toggle
 */
export function SeamlessVideo({
  src,
  posterSrc,
  reducedMotionSrc,
  alt,
  preload = 'auto',
  fit = 'contain',
  objectPosition = '50% 50%',
  className = '',
  mediaClassName = '',
  maskClassName = '',
  immediate = false,
  rootMargin = '140px 0px',
  showPauseControl = true,
  pauseControlClassName = 'bottom-4 right-4',
  paused: controlledPaused,
  onPausedChange,
  onProgress,
  videoRefExternal,
}: SeamlessVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const internalVideoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();

  const [hasFrame, setHasFrame] = useState(false);
  const [internalPaused, setInternalPaused] = useState(false);
  const [manualReducedPlay, setManualReducedPlay] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const inViewRef = useRef(immediate);

  const userPaused = controlledPaused ?? internalPaused;

  const setPausedState = useCallback(
    (next: boolean) => {
      if (controlledPaused === undefined) {
        setInternalPaused(next);
      }
      onPausedChange?.(next);
    },
    [controlledPaused, onPausedChange]
  );

  const getVideoEl = useCallback(
    () => videoRefExternal?.current ?? internalVideoRef.current,
    [videoRefExternal]
  );

  const setVideoRefs = (el: HTMLVideoElement | null) => {
    internalVideoRef.current = el;
    if (videoRefExternal && 'current' in videoRefExternal) {
      (videoRefExternal as React.MutableRefObject<HTMLVideoElement | null>).current = el;
    }
  };

  const attemptPlay = useCallback(() => {
    const vid = getVideoEl();
    if (!vid) return;
    if (userPaused) return;
    if (reducedMotion && !manualReducedPlay) return;
    if (!inViewRef.current || document.hidden) return;

    const promise = vid.play();
    if (promise && typeof promise.then === 'function') {
      promise
        .then(() => {
          setAutoplayBlocked(false);
        })
        .catch(() => {
          setAutoplayBlocked(true);
        });
    }
  }, [getVideoEl, userPaused, reducedMotion, manualReducedPlay]);

  // Reset frame-ready flag only when src changes
  useEffect(() => {
    setHasFrame(false);
    setAutoplayBlocked(false);
  }, [src]);

  // Observe viewport visibility and page visibility
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          inViewRef.current = entry.isIntersecting;
          const vid = getVideoEl();
          if (!vid) return;
          if (entry.isIntersecting) {
            attemptPlay();
          } else if (!vid.paused) {
            vid.pause();
          }
        });
      },
      { rootMargin, threshold: 0.02 }
    );

    obs.observe(el);

    const onVisibility = () => {
      const vid = getVideoEl();
      if (!vid) return;
      if (document.hidden) {
        if (!vid.paused) vid.pause();
      } else if (inViewRef.current) {
        attemptPlay();
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      obs.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [attemptPlay, getVideoEl, rootMargin]);

  // Trigger initial play when src/preferences permit
  useEffect(() => {
    if (immediate) {
      inViewRef.current = true;
    }
    attemptPlay();
  }, [src, attemptPlay, immediate]);

  // If browser blocked autoplay, retry cleanly on first user interaction
  useEffect(() => {
    if (!autoplayBlocked) return;
    const unlock = () => {
      attemptPlay();
    };
    window.addEventListener('pointerdown', unlock, { once: true, passive: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [autoplayBlocked, attemptPlay]);

  // Sync external controlled paused prop with video element
  useEffect(() => {
    const vid = getVideoEl();
    if (!vid) return;
    if (userPaused) {
      if (!vid.paused) vid.pause();
    } else if (inViewRef.current && (!reducedMotion || manualReducedPlay)) {
      attemptPlay();
    }
  }, [userPaused, getVideoEl, attemptPlay, reducedMotion, manualReducedPlay]);

  const handleTogglePause = () => {
    const vid = getVideoEl();
    if (reducedMotion && !manualReducedPlay) {
      setManualReducedPlay(true);
      setPausedState(false);
      window.requestAnimationFrame(() => attemptPlay());
      return;
    }

    if (!vid) return;
    if (vid.paused || userPaused) {
      setPausedState(false);
      inViewRef.current = true;
      const p = vid.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => setAutoplayBlocked(true));
      }
    } else {
      setPausedState(true);
      vid.pause();
    }
  };

  const showStaticOnly = (reducedMotion && !manualReducedPlay) || autoplayBlocked;
  const isCurrentlyPaused = reducedMotion ? !manualReducedPlay || userPaused : userPaused;
  const fitClass = fit === 'cover' ? 'object-cover' : 'object-contain';

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden bg-transparent ${className}`}
    >
      <div className={`relative w-full h-full ${maskClassName}`}>
        {/* Persistent poster / reduced-motion base so there is never a black flash */}
        <img
          src={showStaticOnly ? reducedMotionSrc || posterSrc : posterSrc}
          alt={alt}
          style={{ objectPosition }}
          className={`pointer-events-none select-none absolute inset-0 w-full h-full ${fitClass} transition-opacity duration-500 ${
            !showStaticOnly && hasFrame ? 'opacity-0' : 'opacity-100'
          } ${mediaClassName}`}
        />

        {!(reducedMotion && !manualReducedPlay) && (
          <video
            ref={setVideoRefs}
            src={src}
            poster={posterSrc}
            autoPlay
            muted
            loop
            playsInline
            preload={preload}
            disablePictureInPicture
            controls={false}
            aria-label={alt}
            style={{ objectPosition }}
            onLoadedData={() => {
              setHasFrame(true);
              attemptPlay();
            }}
            onCanPlay={() => {
              setHasFrame(true);
              attemptPlay();
            }}
            onPlaying={() => setHasFrame(true)}
            onTimeUpdate={(e) => {
              if (!onProgress) return;
              const v = e.currentTarget;
              if (v.duration > 0) {
                onProgress(v.currentTime / v.duration);
              }
            }}
            className={`pointer-events-none select-none block w-full h-full ${fitClass} transition-opacity duration-500 ${
              hasFrame && !autoplayBlocked ? 'opacity-100' : 'opacity-0'
            } ${mediaClassName}`}
          />
        )}
      </div>

      {showPauseControl && (
        <button
          type="button"
          onClick={handleTogglePause}
          aria-label={isCurrentlyPaused ? `Play ${alt}` : `Pause ${alt}`}
          aria-pressed={isCurrentlyPaused}
          title={isCurrentlyPaused ? 'Play animation' : 'Pause animation'}
          className={`pointer-events-auto absolute z-30 w-8 h-8 rounded-full border border-[#D4AF78]/30 bg-[#050505]/70 backdrop-blur-sm text-[#D4AF78]/85 hover:text-[#F5F0E8] hover:border-[#D4AF78] flex items-center justify-center transition-all duration-300 cursor-pointer ${pauseControlClassName}`}
        >
          {isCurrentlyPaused ? (
            <Play className="w-3.5 h-3.5 translate-x-[0.5px]" aria-hidden="true" />
          ) : (
            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  );
}
