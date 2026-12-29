{
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  document.querySelectorAll('[data-slider]').forEach(box => {
    const track = box.querySelector('.track'), cards = [...track.children], [back, next] = box.querySelectorAll('.arrows button'), dots = box.querySelector('.dots');
    cards.forEach(() => dots.append(document.createElement('i'))); let now = 0;
    const left = c => c.offsetLeft - cards[0].offsetLeft, max = () => track.scrollWidth - track.clientWidth;
    const look = () => { const x = track.scrollLeft, end = x >= max() - 2; now = end && x > 2 ? cards.length - 1 : cards.reduce((b, c, i) => Math.abs(left(c) - x) < Math.abs(left(cards[b]) - x) ? i : b, 0);
      cards.forEach((c, i) => { c.classList.toggle('on', i === now); dots.children[i].classList.toggle('on', i === now); }); back.setAttribute('aria-disabled', x <= 2); next.setAttribute('aria-disabled', end); };
    const go = d => { const x = track.scrollLeft, to = d > 0 ? cards.find(c => left(c) > x + 4) : cards.findLast(c => left(c) < x - 4); if (to) track.scrollTo({ left: left(to), behavior: calm }); };
    back.addEventListener('click', () => go(-1)); next.addEventListener('click', () => go(1)); track.addEventListener('scroll', look, { passive: true }); new ResizeObserver(look).observe(track);
  });
  const GLIDE = 1200; let gliding = 0;
  const halt = () => { cancelAnimationFrame(gliding); gliding = 0; };
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(n => addEventListener(n, halt, { passive: true }));
  const glide = to => {
    halt(); const end = () => Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, to.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(to).scrollMarginTop) || 0)));
    if (calm === 'auto') return scrollTo({ top: end(), behavior: 'instant' });
    const from = scrollY, start = performance.now();
    const step = now => { const k = Math.min(1, Math.max(0, (now - start) / GLIDE)), e = k < .5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2; scrollTo({ top: from + (end() - from) * e, behavior: 'instant' }); gliding = k < 1 ? requestAnimationFrame(step) : 0; };
    gliding = requestAnimationFrame(step);
  };
  document.querySelectorAll('a[href^="#"]').forEach(a => { const to = a.hash.length > 1 && document.querySelector(a.hash); if (to) a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); /* or the browser jumps there at once */ if (location.hash !== a.hash) history.pushState(null, '', a.hash); to.focus({ preventScroll: true }); glide(to);
  }); });
}
