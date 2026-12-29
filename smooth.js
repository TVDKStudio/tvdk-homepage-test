{
  const SOFT = 6;
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let to = 0, at = 0, raf = 0, last = 0;
    const max = () => document.documentElement.scrollHeight - innerHeight, stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const inner = el => { for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) if (el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY)) return true; return false; };
    const step = now => {
      raf = 0; if (Math.abs(scrollY - at) > 3) return;
      const dt = Math.min(.1, Math.max(0, (now - last) / 1000)); last = now; to = Math.min(to, max()); at += (to - at) * (1 - Math.exp(-SOFT * dt)); if (Math.abs(to - at) < .5) at = to;
      scrollTo({ top: at, behavior: 'instant' }); if (at !== to) raf = requestAnimationFrame(step);
    };
    addEventListener('wheel', e => {
      if (e.defaultPrevented || !e.cancelable || e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || document.querySelector('dialog[open]') || inner(e.target)) return;
      const by = e.deltaY * (e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? innerHeight : 1);
      if (!raf) { at = to = scrollY; if (by < 0 ? at <= 0 : at >= max() - 1) return; last = performance.now(); }
      e.preventDefault(); to = Math.max(0, Math.min(max(), to + by)); raf ||= requestAnimationFrame(step);
    }, { passive: false });
    ['pointerdown', 'keydown'].forEach(n => addEventListener(n, stop, { passive: true }));
  }
}
