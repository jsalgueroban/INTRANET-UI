// Progressive enhancement: keep the original image and all interactive DOM intact.
const images = [...document.querySelectorAll('img[data-depth-map]')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const connection = navigator.connection;
const effects = new Map();
let loading;
let pageAway = false;

function shouldAnimate() {
  return !reducedMotion.matches && !connection?.saveData && !document.hidden && !pageAway;
}

async function enhance() {
  if (!images.length || !navigator.gpu || !isSecureContext || !shouldAnimate()) return;
  try {
    loading ??= import('../vendor/img-auto-parallax-0.2.1/index.mjs');
    const { defineImgAutoParallax } = await loading;
    if (!shouldAnimate()) return;
    defineImgAutoParallax();
    for (const image of images) {
      if (effects.has(image)) continue;
      const effect = document.createElement('img-auto-parallax');
      effect.className = `${image.className} depth-image-effect`;
      effect.setAttribute('aria-hidden', 'true');
      effect.setAttribute('disabled', '');
      effect.setAttribute('src-depth', image.dataset.depthMap);
      effect.setAttribute('src', image.getAttribute('src'));
      effect.setAttribute('alt', '');
      effect.setAttribute('trigger', 'page-hover');
      effect.setAttribute('strength', '0.036');
      effect.setAttribute('smoothing', '180');
      effect.setAttribute('idle', 'none');
      effect.setAttribute('defocus', '0');
      // Opaque masks, copy, controls and Christmas pieces stay above this layer.
      image.after(effect);
      effects.set(image, effect);
      effect.disabled = !shouldAnimate();
    }
  } catch {
    // A failed module/GPU must never hide the photograph or block the login.
    loading = undefined;
  }
}

function sync() {
  const active = shouldAnimate();
  for (const effect of effects.values()) effect.disabled = !active;
  if (active) void enhance();
}

reducedMotion.addEventListener('change', sync);
connection?.addEventListener('change', sync);
document.addEventListener('visibilitychange', sync);
window.addEventListener('pagehide', () => { pageAway = true; sync(); });
window.addEventListener('pageshow', () => { pageAway = false; sync(); });

function schedule() {
  if ('requestIdleCallback' in window) requestIdleCallback(() => void enhance(), { timeout: 1500 });
  else setTimeout(() => void enhance(), 250);
}

if (document.readyState === 'complete') schedule();
else window.addEventListener('load', schedule, { once: true });
