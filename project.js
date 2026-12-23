{
  const page = document.querySelector('.page');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    page.querySelectorAll('.steps li, #contact .card').forEach(el => { el.dataset.in = ''; });
    const all = [...page.querySelectorAll('[data-in]')]; page.classList.add('move');
    const show = el => { el.classList.add('in'); seen.unobserve(el); };
    const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting || e.boundingClientRect.top < 0) show(e.target); }), { rootMargin: '0px 0px -10% 0px' });
    all.forEach(el => seen.observe(el));
    page.addEventListener('focusin', e => { const el = e.target.closest('[data-in]'); if (el) show(el); });
    addEventListener('beforeprint', () => all.forEach(show));
  }
  document.querySelectorAll('a[href="#"]').forEach(a => a.addEventListener('click', e => e.preventDefault()));
}
