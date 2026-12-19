import { ASSET_MANIFEST, type ClipKey } from '../config/assetManifest';

type DecodedFrame = HTMLImageElement | ImageBitmap;

interface SequenceState {
  frames: Array<DecodedFrame | null>;
  loadedCount: number;
  totalCount: number;
  loadingPromise: Promise<void> | null;
  isComplete: boolean;
}

const sequences = new Map<ClipKey, SequenceState>();
const progressListeners = new Map<ClipKey, Set<(loaded: number, total: number) => void>>();

function getOrCreateState(clip: ClipKey): SequenceState {
  let state = sequences.get(clip);
  if (!state) {
    const totalCount = ASSET_MANIFEST.frames[clip].count;
    state = {
      frames: new Array<DecodedFrame | null>(totalCount).fill(null),
      loadedCount: 0,
      totalCount,
      loadingPromise: null,
      isComplete: false,
    };
    sequences.set(clip, state);
  }
  return state;
}

function notifyProgress(clip: ClipKey, loaded: number, total: number) {
  const listeners = progressListeners.get(clip);
  if (!listeners) return;
  listeners.forEach((cb) => cb(loaded, total));
}

export function subscribeSequenceProgress(
  clip: ClipKey,
  callback: (loaded: number, total: number) => void
): () => void {
  let set = progressListeners.get(clip);
  if (!set) {
    set = new Set();
    progressListeners.set(clip, set);
  }
  set.add(callback);
  const state = getOrCreateState(clip);
  callback(state.loadedCount, state.totalCount);
  return () => {
    set?.delete(callback);
  };
}

function loadImageElement(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = async () => {
      try {
        if (typeof img.decode === 'function') {
          await img.decode();
        }
      } catch {
        // Fallback to standard decoded image element
      }
      resolve(img);
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * Loads a frame sequence progressively with bounded concurrency.
 * Prioritizes evenly spaced keyframes first so rapid scrubbing immediately
 * has crisp visual coverage before filling intermediate frames.
 */
export function preloadFrameSequence(
  clip: ClipKey,
  options?: { concurrency?: number; reverseOrder?: boolean }
): Promise<void> {
  const state = getOrCreateState(clip);
  if (state.isComplete) return Promise.resolve();
  if (state.loadingPromise) return state.loadingPromise;

  const files = ASSET_MANIFEST.frames[clip].files;
  const total = files.length;
  const concurrency = options?.concurrency ?? 6;

  // Build priority order:
  // 1. Keyframes (every 8th frame, plus first & last)
  // 2. Remaining frames (optionally reversed for clip1 dark-to-light start)
  const priorityIndices: number[] = [];
  const seen = new Set<number>();

  const pushIndex = (idx: number) => {
    if (idx >= 0 && idx < total && !seen.has(idx)) {
      seen.add(idx);
      priorityIndices.push(idx);
    }
  };

  if (options?.reverseOrder) {
    pushIndex(total - 1);
    pushIndex(0);
    for (let i = total - 1; i >= 0; i -= 6) pushIndex(i);
    for (let i = total - 1; i >= 0; i--) pushIndex(i);
  } else {
    pushIndex(0);
    pushIndex(total - 1);
    for (let i = 0; i < total; i += 6) pushIndex(i);
    for (let i = 0; i < total; i++) pushIndex(i);
  }

  let cursor = 0;

  const worker = async () => {
    while (cursor < priorityIndices.length) {
      const idx = priorityIndices[cursor++];
      if (state.frames[idx]) continue;
      const img = await loadImageElement(files[idx]);
      if (img) {
        state.frames[idx] = img;
      }
      state.loadedCount++;
      notifyProgress(clip, state.loadedCount, total);
    }
  };

  state.loadingPromise = Promise.all(
    Array.from({ length: Math.min(concurrency, total) }, () => worker())
  ).then(() => {
    state.isComplete = true;
    notifyProgress(clip, state.totalCount, state.totalCount);
  });

  return state.loadingPromise;
}

/**
 * Returns the exact frame if decoded, or the closest loaded neighbor so
 * canvas rendering never shows a blank or flickering frame.
 */
export function getBestLoadedFrame(
  clip: ClipKey,
  targetIndex: number
): { frame: DecodedFrame | null; resolvedIndex: number } {
  const state = getOrCreateState(clip);
  const clamped = Math.max(0, Math.min(state.totalCount - 1, Math.round(targetIndex)));
  const exact = state.frames[clamped];
  if (exact) {
    return { frame: exact, resolvedIndex: clamped };
  }

  for (let offset = 1; offset < state.totalCount; offset++) {
    const forward = clamped + offset;
    if (forward < state.totalCount && state.frames[forward]) {
      return { frame: state.frames[forward], resolvedIndex: forward };
    }
    const backward = clamped - offset;
    if (backward >= 0 && state.frames[backward]) {
      return { frame: state.frames[backward], resolvedIndex: backward };
    }
  }

  return { frame: null, resolvedIndex: -1 };
}

export function getSequenceStats(clip: ClipKey) {
  const state = getOrCreateState(clip);
  return {
    loaded: state.loadedCount,
    total: state.totalCount,
    isComplete: state.isComplete,
  };
}

export function preloadStaticImage(src: string): Promise<HTMLImageElement | null> {
  return loadImageElement(src);
}
