// Animated "neural" background: slow-drifting nodes, linked when close to each other.
// Pauses when the tab is hidden; draws a single still frame when reduced motion is requested.

const LINK_DISTANCE = 130;

export function startBackground(canvas, reducedMotionQuery) {
  const context = canvas.getContext('2d');
  if (!context) return;

  let width = 0;
  let height = 0;
  let nodes = [];
  let frame = 0;
  let particleRgb = '255, 255, 255';

  const readTheme = () => {
    particleRgb = getComputedStyle(document.documentElement).getPropertyValue('--particle').trim() || '255, 255, 255';
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(110, Math.round((width * height) / 15000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      radius: Math.random() * 1.2 + 0.4,
      phase: Math.random() * Math.PI * 2,
    }));
  };

  const draw = (time = 0) => {
    context.clearRect(0, 0, width, height);
    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const distance = Math.hypot(dx, dy);
        if (distance < LINK_DISTANCE) {
          context.strokeStyle = `rgba(${particleRgb}, ${0.07 * (1 - distance / LINK_DISTANCE)})`;
          context.lineWidth = 0.6;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
      }
    }
    for (const node of nodes) {
      const twinkle = 0.35 + 0.3 * Math.sin(time / 1400 + node.phase);
      context.fillStyle = `rgba(${particleRgb}, ${twinkle})`;
      context.beginPath();
      context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      context.fill();
    }
  };

  const step = (time) => {
    for (const node of nodes) {
      node.x += node.vx;
      node.y += node.vy;
      if (node.x < -20) node.x = width + 20;
      if (node.x > width + 20) node.x = -20;
      if (node.y < -20) node.y = height + 20;
      if (node.y > height + 20) node.y = -20;
    }
    draw(time);
    frame = requestAnimationFrame(step);
  };

  const start = () => {
    cancelAnimationFrame(frame);
    if (reducedMotionQuery.matches || document.hidden) {
      draw();
      return;
    }
    frame = requestAnimationFrame(step);
  };

  readTheme();
  resize();
  start();

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { resize(); start(); }, 150);
  });
  document.addEventListener('visibilitychange', start);
  reducedMotionQuery.addEventListener?.('change', start);
  new MutationObserver(() => { readTheme(); if (reducedMotionQuery.matches) draw(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}
