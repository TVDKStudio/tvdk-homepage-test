{
  const page = document.querySelector('.page');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const groups = ['.short figure', '.help h2', '.serve>div', '#work .top', '#work .track>li', '#quotes .top', '#quotes .deck', '#about h2, #about>p', '#contact .card'].map(q => [...page.querySelectorAll(q)]);
    groups.forEach(g => g.forEach((el, i) => { el.dataset.in = ''; el.style.setProperty('--i', Math.min(i, 3)); }));
    const photos = page.querySelector('.photos'), all = [...groups.flat(), photos]; page.classList.add('move');
    const cards = [...page.querySelectorAll('.track>li')];
    const show = el => { (cards.includes(el) ? cards : [el]).forEach(x => { x.classList.add('in'); seen.unobserve(x); }); };
    const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting || e.boundingClientRect.top < 0) show(e.target); }), { rootMargin: '0px 200px -12% 200px' });
    all.forEach(el => seen.observe(el));
    page.addEventListener('focusin', e => { const s = e.target.closest('section'); if (s) all.filter(el => s.contains(el)).forEach(show); });
    addEventListener('beforeprint', () => all.forEach(show));
    const end = document.getElementById('contact'); let near = false, due = 0;
    const drift = () => { due = 0; const r = end.getBoundingClientRect(), at = (r.top + r.height / 2 - innerHeight / 2) / (innerHeight / 2 + r.height / 2); end.style.setProperty('--drift', `${(-Math.max(-1, Math.min(1, at)) * r.height * .1).toFixed(1)}px`); };
    new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near) drift(); }).observe(end);
    addEventListener('scroll', () => { if (near && !due) due = requestAnimationFrame(drift); }, { passive: true });
  }
}
