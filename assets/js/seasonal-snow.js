let sprites;
function snowSprites() {
  if (sprites) return sprites;
  sprites = ['powder', 'flake', 'clump'].map(kind => {
    const image = document.createElement('canvas');
    image.width = image.height = 48;
    const ctx = image.getContext('2d');
    if (!ctx) return image;
    ctx.translate(24, 24);
    ctx.shadowColor = 'rgba(21,76,112,.45)';
    ctx.shadowBlur = 3;
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#e3f5ff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (kind === 'flake') {
      for (let arm = 0; arm < 6; arm++) {
        const a = arm * Math.PI / 3, x = Math.cos(a) * 14, y = Math.sin(a) * 14;
        ctx.moveTo(0, 0);
        ctx.lineTo(x, y);
        for (const side of [-1, 1]) {
          ctx.moveTo(x * .6 + Math.cos(a + side) * 4, y * .6 + Math.sin(a + side) * 4);
          ctx.lineTo(x * .6, y * .6);
        }
      }
      ctx.stroke();
    } else if (kind === 'clump') {
      ctx.moveTo(-12, -4);
      ctx.bezierCurveTo(-13, -10, -7, -13, -3, -10);
      ctx.bezierCurveTo(2, -15, 9, -11, 9, -6);
      ctx.bezierCurveTo(15, -5, 15, 2, 10, 5);
      ctx.bezierCurveTo(11, 12, 4, 14, 0, 10);
      ctx.bezierCurveTo(-6, 14, -12, 8, -9, 4);
      ctx.bezierCurveTo(-15, 3, -16, -2, -12, -4);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(116,160,186,.22)';
      ctx.lineWidth = .8;
      ctx.stroke();
    } else {
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(116,160,186,.3)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    return image;
  });
  return sprites;
}

export function createSeasonalSnow(isActive) {
  const particles = [];
  let canvas;
  let context;
  let dpr = 1;
  let frame = 0;
  let previous = 0;
  let lastTrail;
  let pendingMotion;
  let dirty;
  const random = (min, max) => min + Math.random() * (max - min);
  const limit = () => innerWidth <= 620 ? 100 : 160;
  function surface() {
    if (canvas) return true;
    canvas = document.createElement('canvas');
    canvas.className = 'season-snow';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.setAttribute('data-christmas-decoration', '');
    dpr = Math.min(devicePixelRatio || 1, 1.25, Math.sqrt(2000000 / (innerWidth * innerHeight)));
    canvas.width = Math.round(innerWidth * dpr);
    canvas.height = Math.round(innerHeight * dpr);
    canvas.style.width = `${innerWidth}px`;
    canvas.style.height = `${innerHeight}px`;
    context = canvas.getContext('2d');
    if (!context) { canvas = undefined; return false; }
    snowSprites();
    if (typeof canvas.showPopover === 'function') canvas.setAttribute('popover', 'manual');
    document.body.append(canvas);
    if (canvas.hasAttribute('popover')) canvas.showPopover();
    return true;
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
    particles.length = 0;
    lastTrail = pendingMotion = dirty = undefined;
    canvas?.remove();
    canvas = context = undefined;
  }
  function add(x, y, burst = false, driftX = 0, driftY = 0) {
    const angle = random(0, Math.PI * 2);
    const speed = burst ? random(70, 290) : random(10, 42);
    particles.push({x, y,
      vx: Math.cos(angle) * speed + driftX * (burst ? .1 : .035),
      vy: Math.sin(angle) * speed + (burst ? -55 : 9) + driftY * .025,
      radius: burst ? random(2.2, 6.2) : random(1.5, 3.6),
      age: 0, life: burst ? random(.9, 1.65) : random(.5, 1.05),
      gravity: burst ? 190 : 52, sprite: Math.random() > .55 ? 1 : 0,
      rotation: angle, spin: random(-2, 2)
    });
    if (particles.length > limit()) particles.splice(0, particles.length - limit());
  }
  function emitTrail(motion) {
    const point = {x: motion.worldX, y: motion.worldY};
    if (!lastTrail) { lastTrail = point; return; }
    const distance = Math.hypot(point.x - lastTrail.x, point.y - lastTrail.y);
    if (distance < 9) return;
    const count = Math.min(6, Math.floor(distance / 9));
    for (let i = 0; i < count; i++) {
      const t = (i + 1) / count;
      const x = lastTrail.x + (point.x - lastTrail.x) * t;
      const y = lastTrail.y + (point.y - lastTrail.y) * t;
      add(x + random(-5, 5), y + random(-5, 5), false, motion.vx, motion.vy);
      add(x + random(-9, 9), y + random(-9, 9), false, motion.vx, motion.vy);
    }
    lastTrail = point;
  }
  function step(now) {
    if (!isActive()) { stop(); return; }
    const elapsed = Math.max(.001, (now - previous) / 1000);
    const dt = Math.min(.04, elapsed), drag = Math.exp(-dt * .8);
    previous = now;
    if (pendingMotion) { emitTrail(pendingMotion); pendingMotion = undefined; }
    if (!particles.length && !canvas) { frame = 0; return; }
    if (!surface()) { stop(); return; }
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (dirty) context.clearRect(dirty.x, dirty.y, dirty.width, dirty.height);
    let left = innerWidth, top = innerHeight, right = 0, bottom = 0;
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.age += elapsed;
      if (p.age >= p.life) { particles.splice(i, 1); continue; }
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rotation += p.spin * dt;
      p.vx *= drag;
      const size = p.radius * 3.43, half = size / 2;
      if (p.x < -size || p.x > innerWidth + size || p.y < -size || p.y > innerHeight + size) continue;
      const cos = Math.cos(p.rotation), sin = Math.sin(p.rotation);
      const opacity = 1 - p.age / p.life;
      context.setTransform(dpr * cos, dpr * sin, -dpr * sin, dpr * cos, p.x * dpr, p.y * dpr);
      context.globalAlpha = opacity * opacity;
      context.drawImage(sprites[p.sprite], -half, -half, size, size);
      const padding = size + 2;
      left = Math.min(left, p.x - padding);
      top = Math.min(top, p.y - padding);
      right = Math.max(right, p.x + padding);
      bottom = Math.max(bottom, p.y + padding);
    }
    const x = Math.max(0, Math.floor(left)), y = Math.max(0, Math.floor(top));
    dirty = {x, y, width: Math.max(0, Math.min(innerWidth, Math.ceil(right)) - x), height: Math.max(0, Math.min(innerHeight, Math.ceil(bottom)) - y)};
    if (particles.length) frame = requestAnimationFrame(step);
    else stop();
  }
  function wake() {
    if (!frame) { previous = performance.now(); frame = requestAnimationFrame(step); }
  }
  function trail(event) {
    const motion = event.detail;
    if (!isActive() || !['dragging', 'thrown'].includes(motion.mode)) { lastTrail = pendingMotion = undefined; return; }
    pendingMotion = motion;
    wake();
  }
  function burst(event) {
    if (!isActive()) return;
    const {x, y, vx, vy} = event.detail;
    const count = innerWidth <= 620 ? 65 : 100;
    for (let i = 0; i < count; i++) add(x + random(-13, 13), y + random(-13, 13), true, vx, vy);
    lastTrail = pendingMotion = undefined;
    wake();
  }
  function buttonShed(rect) {
    if (!isActive()) return;
    if (canvas?.hasAttribute('popover')) { canvas.hidePopover(); canvas.showPopover(); }
    const count = innerWidth <= 620 ? 8 : 10;
    const piles = [.19, .46, .79];
    for (let i = 0; i < count; i++) {
      const x = rect.x + rect.width * (piles[i % piles.length] + random(-.035, .035));
      add(x, rect.y - random(2, 7), false);
      const p = particles[particles.length - 1];
      p.vx = random(-13, 13);
      p.vy = random(15, 32);
      p.radius = i % 3 === 0 ? random(2.4, 3.3) : random(1.2, 2.1);
      p.life = random(.85, 1.15);
      p.gravity = 420;
      p.sprite = 2;
      p.spin = random(-1, 1);
    }
    wake();
  }
  window.addEventListener('resize', stop, {passive: true});
  return {stop, trail, burst, buttonShed};
}
