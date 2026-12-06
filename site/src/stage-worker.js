// Runs the WebGL hero off the main thread. The page sends scroll/pointer state;
// anything that goes wrong asks the page to fall back to rendering on the main thread.
import { createStage } from './stage-core.js';

let latest = null;

self.onmessage = e => {
  const m = e.data;
  if (m.type === 'input') {
    latest = m.input;
    return;
  }
  if (m.type === 'init') {
    latest = m.input;
    if (typeof requestAnimationFrame !== 'function') {
      postMessage({ type: 'fallback' });
      return;
    }
    try {
      createStage(m.canvas, () => latest, () => postMessage({ type: 'fallback' }));
    } catch {
      postMessage({ type: 'fallback' });
    }
  }
};
