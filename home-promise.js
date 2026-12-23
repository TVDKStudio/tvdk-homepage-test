{
  const box = document.querySelector('.promise');
  if (box && !matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const parts = [box.querySelector('h2'), ...box.querySelectorAll('.turns li')]; box.classList.add('pen');
    const go = el => { el.classList.add('go'); eye.unobserve(el); };
    const eye = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting || e.boundingClientRect.top < 0) go(e.target); }), { rootMargin: '0px 0px -18% 0px' });
    parts.forEach(el => eye.observe(el)); addEventListener('beforeprint', () => parts.forEach(go));
  }
}
