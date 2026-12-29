{
  const FOLLOW = .42;
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const root = document.documentElement, rnd = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) - .5; };
    const curve = p => { let d = `M${p[0].map(v => v.toFixed(1))}`; for (let i = 1; i < p.length - 1; i++) d += `Q${p[i].map(v => v.toFixed(1))} ${((p[i][0] + p[i + 1][0]) / 2).toFixed(1)} ${((p[i][1] + p[i + 1][1]) / 2).toFixed(1)}`; return d; };
    const blot = s => curve(Array.from({ length: 21 }, (_, i) => { const a = i * 1.02 + s, r = 1 + i * .4; return [Math.cos(a) * r + rnd(s + i) * 2.4, Math.sin(a) * r * .92 + rnd(s + i * 3.1) * 2.4]; }));
    const ring = s => curve(Array.from({ length: 19 }, (_, i) => { const a = i / 16 * Math.PI * 2 + s, r = 16 + rnd(s + i) * 1.8 + i * .08; return [Math.cos(a) * r, Math.sin(a) * r * .94]; }));
    const blots = [1, 5, 9].map(blot), rings = [2, 6, 10].map(ring), box = document.createElement('div');
    box.className = 'ink-dot'; box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<svg viewBox="-24 -24 48 48" width="48" height="48" fill="none" stroke-linecap="round" stroke-linejoin="round"><g class="blot"><path stroke="#fff" stroke-width="5"/><path stroke="#14248f" stroke-width="1.7"/></g><g class="ring"><path stroke="#fff" stroke-width="4.4" stroke-opacity=".8"/><path stroke="#14248f" stroke-width="1.8" pathLength="1"/></g></svg>';
    const css = document.createElement('style');
    css.textContent = `.has-dot,.has-dot *{cursor:none!important}.has-dot dialog,.has-dot dialog *{cursor:auto!important}.has-dot dialog button{cursor:pointer!important}
.ink-dot{position:fixed;z-index:99;left:-24px;top:-24px;pointer-events:none;opacity:0;transition:opacity .15s}.ink-dot.on{opacity:1}.ink-dot svg{display:block}
.ink-dot g{transition:transform .25s cubic-bezier(.2,.8,.2,1),opacity .2s}.ink-dot .ring{opacity:0;transform:scale(.5)}.ink-dot .ring path+path{stroke-dasharray:1.02 2;stroke-dashoffset:1.02;transition:stroke-dashoffset .35s ease-out}
.ink-dot.link .blot{transform:scale(.4)}.ink-dot.link .ring{opacity:1;transform:none}.ink-dot.link .ring path+path{stroke-dashoffset:0}.ink-dot.down .blot{transform:scale(.75)}.ink-dot.link.down .ring{transform:scale(.85)}
@media print{.ink-dot{display:none}}`;
    const [b1, b2, r1, r2] = box.querySelectorAll('path'); let x = 0, y = 0, tx = 0, ty = 0, raf = 0, frame = -1;
    const show = () => { b1.setAttribute('d', blots[frame % 3]); b2.setAttribute('d', blots[frame % 3]); r1.setAttribute('d', rings[frame % 3]); r2.setAttribute('d', rings[frame % 3]); };
    const tick = now => { x += (tx - x) * FOLLOW; y += (ty - y) * FOLLOW; const f = Math.floor(now / 170); if (f !== frame) { frame = f; show(); }
      box.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; raf = Math.abs(tx - x) + Math.abs(ty - y) > .1 ? requestAnimationFrame(tick) : 0; };
    const hide = () => { box.classList.remove('on'); root.classList.remove('has-dot'); };
    addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return hide();
      if (!box.isConnected) { document.head.append(css); document.body.append(box); }
      tx = e.clientX; ty = e.clientY; if (!box.classList.contains('on')) { x = tx; y = ty; }
      root.classList.add('has-dot'); const t = e.target.closest ? e.target : root;
      box.classList.toggle('on', !t.closest('dialog,iframe')); box.classList.toggle('link', !!t.closest('a,button,[role=button],summary,.track>li:has(.open),.deck>[data-at="1"],.deck>[data-at="-1"]'));
      raf ||= requestAnimationFrame(tick);
    }, { passive: true });
    addEventListener('pointerover', e => { if (e.target.closest?.('iframe')) hide(); }); root.addEventListener('pointerleave', hide);
    addEventListener('pointerdown', () => box.classList.add('down')); ['pointerup', 'pointercancel', 'dragend'].forEach(n => addEventListener(n, () => box.classList.remove('down')));
  }
}
