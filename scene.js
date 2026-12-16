/* Lightweight animated starfield — no 3D library required. */
(() => {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, stars = [], pointer = { x: 0, y: 0 };
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.width = innerWidth * dpr;
    h = canvas.height = innerHeight * dpr;
    canvas.style.width = innerWidth + 'px';
    canvas.style.height = innerHeight + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: Math.min(150, Math.floor(innerWidth / 8)) }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: Math.random() * 1.2 + .2, a: Math.random() * .65 + .15,
      speed: Math.random() * .18 + .025, phase: Math.random() * 6.28
    }));
  }
  function draw(time = 0) {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const s of stars) {
      const driftX = reduceMotion ? 0 : pointer.x * .008;
      const driftY = reduceMotion ? 0 : pointer.y * .008;
      const alpha = s.a * (.72 + Math.sin(time * .0008 + s.phase) * .28);
      ctx.beginPath();
      ctx.arc(s.x + driftX, s.y + driftY, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(116,220,255,${alpha})`;
      ctx.fill();
      if (!reduceMotion) s.y -= s.speed * .15;
      if (s.y < -2) s.y = innerHeight + 2;
    }
    if (!reduceMotion) requestAnimationFrame(draw);
  }
  addEventListener('resize', resize);
  addEventListener('pointermove', e => { pointer.x = e.clientX - innerWidth / 2; pointer.y = e.clientY - innerHeight / 2; });
  resize(); draw();
})();