{
  const LENGTH = 24;
  const SCROLL = [[3.2, 900, 5.6], [8.2, 1664, 9.4], [11.2, 2146, 12.3], [13.9, 2336, 14.7], [16, 2950, 17.2], [19.5, 3638, 20.7]];
  const BAR = 900, GAP = 14, STICK = 18;
  const LIT = [[0, 503, 114], [8.8, 625, 89], [11.7, 736, 140], [14.2, 903, 124], [19.35, 1047, 111]];
  const IN = [
    [.1, 'drop', 0, 'head'], [.5, 'fade', .12, 'logo', 'hmenu', 'hbtn', 'strip1', 'strip2'],
    [.6, 'fade', 0, 'crumbs'], [.75, 'wipe', 0, 'title'], [.95, 'rise', .13, 'lead', 'rating', 'cta'], [1.45, 'pop', 0, 'faces'], [.5, 'photo', 0, 'photo'], [1.6, 'pop', 0, 'play'],
    [4.5, 'rise', .1, 'vsub', 'vtitle', 'vtabs'], [4.8, 'rise', 0, 'vblock'], [4.95, 'photo', 0, 'vphoto'], [5.2, 'rise', .15, 'vtext', 'vbtn'],
    [8.7, 'rise', 0, 'mtitle'], [8.85, 'rise', .14, 'm1', 'm2', 'm3'],
    [9.1, 'photo', 0, 'hphoto'], [9.2, 'rise', 0, 'hblock'], [9.6, 'rise', 0, 'htext'],
    [11.7, 'rise', 0, 'wblock'], [11.85, 'photo', 0, 'wphoto'], [12.1, 'rise', .15, 'wtext', 'wbtn'],
    [16.5, 'rise', .1, 'ssub', 'stitle'], [16.7, 'rise', .16, 's1', 's2', 's3'],
    [19.9, 'rise', 0, 'ftitle'], [20, 'rise', .14, 'f1', 'f2', 'f3'], [20.8, 'rise', 0, 'more'],
  ];
  const CURSOR = [[18, 900, 430], [19, 1104, 40], [19.8, 1104, 40], [20.8, 1000, 330]];
  const CLICK = 19.25;

  const clamp = x => Math.min(1, Math.max(0, x)), part = (t, a, b) => clamp((t - a) / (b - a));
  const out = x => 1 - (1 - x) ** 4, both = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
  const back = x => x === 0 ? 0 : 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;
  const bump = (t, at, d) => t < at || t > at + d ? 0 : Math.sin(Math.PI * (t - at) / d);
  const $ = s => document.querySelector(s), stage = $('.stage'), page = $('.page'), head = $('.head'), sub = $('.sub'), pill = $('.pill'), ring = $('.ring'), cursor = $('.cursor');

  const layers = IN.flatMap(([at, kind, gap, ...names]) => names.map((n, i) => {
    const e = $(`[data-k=${n}]`);
    return { n, e, kind, at: at + i * gap, pic: e.firstElementChild, y: e.closest('.head') ? null : e.offsetTop, h: e.offsetHeight };
  }));
  let H = 890, k = 1;

  const LOOK = {
    fade: p => [p, ''],
    drop: p => [clamp(p * 3), `translateY(${(out(p) - 1) * 60}px)`],
    rise: p => [clamp(p * 1.8), `translateY(${(1 - out(p)) * 50}px)`],
    pop: p => [clamp(p * 4), `scale(${back(p)})`],
    photo: p => [clamp(p * 2.2), `translateY(${(1 - out(p)) * 40}px)`],
    wipe: p => [1, `translateY(${(1 - out(p)) * 26}px)`],
  };

  function draw(t) {
    let y = 0; for (const [a, to, b] of SCROLL) y += (to - y) * both(part(t, a, b));
    page.style.transform = `translate3d(0,${-y}px,0)`;
    stage.style.opacity = part(t, 0, .25) * (1 - part(t, LENGTH - .6, LENGTH - .1));

    const bar = Math.max(0, BAR - y), top = Math.min(Math.max(STICK, 99 - y), bar - GAP - 80);
    sub.style.transform = `translate3d(0,${bar}px,0)`; sub.style.visibility = bar < H ? 'visible' : 'hidden';
    head.style.transform = `translate3d(0,${top - 99}px,0)`; head.style.visibility = top > -130 ? 'visible' : 'hidden';
    let x = LIT[0][1], w = LIT[0][2]; for (const [at, l, wide] of LIT.slice(1)) { const q = both(part(t, at, at + .5)); x += (l - x) * q; w += (wide - w) * q; }
    pill.style.transform = `translate3d(${x}px,0,0)`; pill.style.width = w + 'px';

    for (const l of layers) {
      const near = l.y === null || (l.y < y + H + 900 && l.y + l.h > y - 80), p = part(t, l.at, l.at + 1.1);
      l.e.style.visibility = near ? '' : 'hidden'; if (!near) continue;
      if (!p) { l.e.style.opacity = .001; continue; }
      const [o, move] = LOOK[l.kind](p);
      l.e.style.opacity = o; l.e.style.transform = move;
      if (l.kind === 'wipe') l.e.style.clipPath = p < 1 ? `inset(-4px -4px ${(1 - out(p)) * 100 - 4}% -4px)` : '';
      if (l.kind === 'photo') l.pic.style.transform = `scale(${1.12 - .12 * out(part(t, l.at, l.at + 2.8))})`;
    }

    const q = t > 2 && t < 5 ? ((t - 2) % 1.5) / 1.3 : 0, on = q > 0 && q < 1;
    ring.style.opacity = on ? .55 * (1 - q) : 0; ring.style.transform = `scale(${1 + 1.1 * clamp(q)})`;

    let c = CURSOR[0][1], v = CURSOR[0][2];
    for (let i = 1; i < CURSOR.length; i++) { const m = both(part(t, CURSOR[i - 1][0], CURSOR[i][0])); c += (CURSOR[i][1] - c) * m; v += (CURSOR[i][2] - v) * m; }
    cursor.style.opacity = part(t, 18, 18.3) * (1 - part(t, 20.4, 20.8));
    cursor.style.transform = `translate3d(${c}px,${v}px,0) scale(${1 - .16 * bump(t, CLICK - .08, .26)})`;
  }

  function fit() { k = innerWidth / 1280; H = innerHeight / k; stage.style.height = H + 'px'; stage.style.transform = `scale(${k})`; draw(t); }
  const jump = new URLSearchParams(location.search).get('t'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let t = jump !== null ? +jump : calm ? 3 : 0, last = 0, seen = false, still = jump !== null || calm, busy = false;
  const tick = now => { if (still || !seen) { busy = false; return; } t = (t + Math.min(.1, (now - last) / 1000)) % LENGTH; last = now; draw(t); requestAnimationFrame(tick); };
  const go = () => { if (busy || still || !seen) return; busy = true; last = performance.now(); requestAnimationFrame(tick); };
  addEventListener('resize', fit); fit();
  window.screenAt = s => { still = true; t = s; draw(t); };
  const files = [...document.images].map(i => i.decode().catch(() => {}));
  Promise.race([Promise.all(files), new Promise(r => setTimeout(r, 6000))]).then(() => {
    new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; go(); }, { threshold: .2 }).observe(document.body);
  });
}
