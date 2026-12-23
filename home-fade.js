{
  const hero = document.getElementById('hero'), FADE = 190, GONE = 36, LIFT = 14;
  const parts = [...hero.querySelectorAll('nav, .me, h1, .lead, .cta, .facts, .doodles .pen, .logos')]; let spots = null, raf = 0;
  const measure = () => { parts.forEach(e => { e.style.opacity = e.style.transform = ''; });
    spots = parts.map(e => { const r = e.getBoundingClientRect(), gone = Math.max(60, r.top + scrollY + r.height / 2 - GONE); return { e, gone, from: Math.max(0, gone - FADE), full: +getComputedStyle(e).opacity }; }); };
  const frame = () => { raf = 0; if (hero.querySelector('.sheet')) return void (raf = requestAnimationFrame(frame));
    if (!spots) measure();
    spots.forEach(({ e, gone, from, full }) => { let k = Math.min(1, Math.max(0, (scrollY - from) / (gone - from))); k = k * k * (3 - 2 * k);
      e.style.opacity = k ? full * (1 - k) : ''; e.style.transform = k ? `translateY(${k * LIFT}px)` : ''; }); };
  const ask = () => { raf ||= requestAnimationFrame(frame); };
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    addEventListener('scroll', ask, { passive: true }); let wide = innerWidth;
    addEventListener('resize', () => { if (innerWidth !== wide) { wide = innerWidth; spots = null; ask(); } });
    if (scrollY) ask(); }
}
