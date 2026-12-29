{
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, hero = document.getElementById('hero'); let seenIt = false;
  try { seenIt = sessionStorage.getItem('tvdk-sketch') && !new URLSearchParams(location.search).has('play'); sessionStorage.setItem('tvdk-sketch', '1'); } catch {}
  if (!still && !seenIt) hero.classList.add('play');
  const about = document.getElementById('about');
  if (!still && 'IntersectionObserver' in window) {
    about.classList.add('ink'); const go = () => { about.classList.add('go'); watch.disconnect(); };
    const watch = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting || e.boundingClientRect.top < 0)) go(); }, { rootMargin: '0px 0px -15% 0px' });
    watch.observe(about.querySelector('.fan')); addEventListener('beforeprint', go);
  }
  const SPEED = 26;
  const view = document.getElementById('view'), list = view.firstElementChild, clients = [...list.children];
  let off = 0, before = 0, on = 0, over = false, busy = performance.now() + 3000, seen = false, drag = null;
  if (!still) {
    clients.forEach(c => { const d = c.cloneNode(true); d.setAttribute('aria-hidden', 'true'); d.querySelector('img').alt = ''; list.append(d); });
    const glide = now => { on = 0; if (!seen) return; const dt = Math.min(.05, (now - before) / 1000); before = now;
      if (hero.querySelector('.sheet')) busy = now + 3000;
      if (Math.abs(view.scrollLeft - off) > 2) off = view.scrollLeft;
      if (!over && !drag && now > busy) { off += dt * SPEED; const loop = list.children[clients.length].offsetLeft - list.children[0].offsetLeft; if (off >= loop + parseFloat(getComputedStyle(list).paddingLeft)) off -= loop; /* past the empty start, so nobody sees the seam */ view.scrollLeft = off; }
      on = requestAnimationFrame(glide); };
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !on) { before = performance.now(); on = requestAnimationFrame(glide); } }).observe(view);
  }
  const rest = () => { busy = performance.now() + 2500; };
  view.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') over = true; }); view.addEventListener('pointerleave', () => { over = false; });
  view.addEventListener('focus', () => { over = view.matches(':focus-visible'); }); view.addEventListener('blur', () => { over = false; });
  ['touchstart', 'touchmove', 'touchend', 'wheel'].forEach(n => view.addEventListener(n, rest, { passive: true }));
  view.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; drag = [e.clientX, view.scrollLeft]; view.setPointerCapture(e.pointerId); view.classList.add('drag'); });
  view.addEventListener('pointermove', e => { if (drag) view.scrollLeft = drag[1] + drag[0] - e.clientX; }); ['pointerup', 'pointercancel'].forEach(n => view.addEventListener(n, () => { drag = null; view.classList.remove('drag'); }));

  document.querySelectorAll('a[href="#"]').forEach(a => a.addEventListener('click', e => e.preventDefault()));
}
