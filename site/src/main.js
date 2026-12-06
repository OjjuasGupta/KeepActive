const root = document.documentElement;
root.classList.add('js');

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const mobileQuery = matchMedia('(max-width: 820px)');

/* ---------- Page chrome ---------- */

function setupNav() {
  const nav = document.querySelector('.nav');
  const update = () => nav.classList.toggle('is-scrolled', scrollY > 24);
  addEventListener('scroll', update, { passive: true });
  update();
}

function setupReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: '0px 0px -12% 0px' });
  items.forEach(el => io.observe(el));
}

function setupTilt() {
  if (reduceMotion.matches || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  for (const card of document.querySelectorAll('[data-tilt]')) {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--ry', `${px * 8}deg`);
      card.style.setProperty('--rx', `${-py * 8}deg`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--rx', '0deg');
    });
  }
}

/* ---------- 3D stage (runs in a worker when the browser supports it) ---------- */

const shots = document.querySelector('.shots');
const keyframes = [...document.querySelectorAll('[data-scene]')];
const parse = s => s.trim().split(/\s+/).map(Number);
const values = el => parse((mobileQuery.matches && el.dataset.sceneM) || el.dataset.scene);
const smoothstep = (x, min, max) => {
  if (x <= min) return 0;
  if (x >= max) return 1;
  x = (x - min) / (max - min);
  return x * x * (3 - 2 * x);
};
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

const pointer = { tx: 0, ty: 0 };
addEventListener('pointermove', e => {
  pointer.tx = (e.clientX / innerWidth) * 2 - 1;
  pointer.ty = (e.clientY / innerHeight) * 2 - 1;
}, { passive: true });

function sample() {
  const focus = innerHeight / 2;
  const anchors = keyframes.map(el => {
    const r = el.getBoundingClientRect();
    return { at: r.top + r.height / 2, v: values(el) };
  });
  if (focus <= anchors[0].at) return anchors[0].v;
  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i], b = anchors[i + 1];
    if (focus <= b.at) {
      const t = smoothstep((focus - a.at) / (b.at - a.at), 0.18, 0.82);
      return a.v.map((v, k) => v + (b.v[k] - v) * t);
    }
  }
  return anchors[anchors.length - 1].v;
}

function readInput() {
  const canvas = document.getElementById('stage');
  return {
    sample: sample(),
    ptx: pointer.tx,
    pty: pointer.ty,
    still: reduceMotion.matches,
    mobile: mobileQuery.matches,
    hidden: document.hidden,
    w: innerWidth,
    h: canvas.clientHeight || innerHeight,
    dpr: devicePixelRatio || 1
  };
}

function updateShots() {
  if (!shots || mobileQuery.matches) return;
  const r = shots.getBoundingClientRect();
  const p = clamp((innerHeight / 2 - (r.top + r.height / 2)) / innerHeight, -1, 1);
  shots.style.setProperty('--p', p.toFixed(3));
}

async function runOnMainThread() {
  const { createStage } = await import('./stage-core.js');
  createStage(
    document.getElementById('stage'),
    () => { updateShots(); return readInput(); },
    () => root.classList.add('no-webgl')
  );
}

function runInWorker() {
  const canvas = document.getElementById('stage');
  let offscreen;
  try {
    offscreen = canvas.transferControlToOffscreen();
  } catch {
    runOnMainThread();
    return;
  }
  let worker;
  try {
    worker = new Worker(new URL('./stage-worker.js', import.meta.url), { type: 'module' });
  } catch {
    // The canvas is already transferred; give the page a fresh one.
    const fresh = canvas.cloneNode(false);
    canvas.replaceWith(fresh);
    runOnMainThread();
    return;
  }
  let stopped = false;
  const fallBack = () => {
    if (stopped) return;
    stopped = true;
    worker.terminate();
    const fresh = canvas.cloneNode(false);
    canvas.replaceWith(fresh);
    runOnMainThread();
  };
  worker.addEventListener('error', fallBack);
  worker.addEventListener('messageerror', fallBack);
  worker.addEventListener('message', e => { if (e.data && e.data.type === 'fallback') fallBack(); });
  worker.postMessage({ type: 'init', canvas: offscreen, input: readInput() }, [offscreen]);
  const pump = () => {
    if (stopped) return;
    if (!document.hidden) {
      updateShots();
      worker.postMessage({ type: 'input', input: readInput() });
    }
    requestAnimationFrame(pump);
  };
  requestAnimationFrame(pump);
}

setupNav();
setupReveal();
setupTilt();

// The WebGL hero is decorative: let text and layout paint first, then start it when idle.
const startStage = () => {
  const go = () => {
    if (typeof Worker !== 'undefined' && 'transferControlToOffscreen' in HTMLCanvasElement.prototype) runInWorker();
    else runOnMainThread();
  };
  if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 1500 });
  else setTimeout(go, 200);
};
if (document.readyState === 'complete') startStage();
else addEventListener('load', startStage, { once: true });
