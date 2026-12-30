let activeCanvas = null;
let rafId = null;

export function triggerCelebration(accentColor = '#e5c158', originElement = null) {
  if (typeof window === 'undefined') return;

  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  if (activeCanvas && activeCanvas.parentNode) {
    activeCanvas.parentNode.removeChild(activeCanvas);
  }

  const canvas = document.createElement('canvas');
  canvas.id = 'celebration-canvas';
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  document.body.appendChild(canvas);
  activeCanvas = canvas;

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  let originX = window.innerWidth / 2;
  let originY = window.innerHeight * 0.42;
  if (originElement && typeof originElement.getBoundingClientRect === 'function') {
    const rect = originElement.getBoundingClientRect();
    originX = rect.left + rect.width / 2;
    originY = rect.top + rect.height / 2;
  }

  const palette = ['#d6dee6', '#94a0ab', '#c89b54', '#f8fafc', accentColor];
  const sparks = [];
  const count = 64;

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
    const speed = 2.5 + Math.random() * 6.5;
    sparks.push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.2,
      length: 5 + Math.random() * 9,
      width: 1.2 + Math.random() * 1.4,
      color: palette[i % palette.length],
      alpha: 0.95
    });
  }

  const rings = [
    { r: 8, maxR: 150, speed: 3.4, color: '#e5c158', alpha: 0.85 },
    { r: 4, maxR: 110, speed: 2.5, color: accentColor, alpha: 0.75 }
  ];

  let frame = 0;
  function tick() {
    frame++;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    let alive = 0;

    // Precision expanding metallic rings
    for (const ring of rings) {
      if (ring.alpha > 0.02 && ring.r < ring.maxR) {
        alive++;
        ring.r += ring.speed;
        ring.alpha *= 0.95;
        ctx.save();
        ctx.globalAlpha = ring.alpha;
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(originX, originY, ring.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Fine metallic sparks with viscous drag
    for (const s of sparks) {
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.08;
      s.vx *= 0.96;
      s.vy *= 0.96;
      if (frame > 24) {
        s.alpha = Math.max(0, s.alpha - 0.022);
      }

      if (s.alpha > 0.02) {
        alive++;
        const angle = Math.atan2(s.vy, s.vx);
        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.width;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - Math.cos(angle) * s.length, s.y - Math.sin(angle) * s.length);
        ctx.stroke();
        ctx.restore();
      }
    }

    if (alive > 0 && frame < 130) {
      rafId = requestAnimationFrame(tick);
    } else {
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
      if (activeCanvas === canvas) activeCanvas = null;
      rafId = null;
    }
  }

  rafId = requestAnimationFrame(tick);
}
