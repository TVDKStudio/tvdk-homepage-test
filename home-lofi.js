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
  document.querySelectorAll('a[href^="#"]').forEach(a => { const to = a.hash.length > 1 && document.querySelector(a.hash); if (to) a.addEventListener('click', () => { to.scrollIntoView({ behavior: calm }); to.focus({ preventScroll: true }); }); });
}
