{
  const LENGTH = 24;
  const SCROLL = [[3.6, 850, 5], [9.3, 1640, 10.5], [12.2, 2003, 13.3], [15.8, 2795, 17.1], [19.2, 3470, 20.4]];
  const IN = [
    [.1, 'drop', 0, 'bar'], [.35, 'fade', .12, 'logo', 'menu', 'acct'],
    [.15, 'photo', 0, 'hero'], [.5, 'rise', .1, 'usps', 'usp1', 'usp2', 'usp3', 'usp4'],
    [.8, 'wipe', .3, 'title'], [1.15, 'rise', .15, 'sub'], [1.3, 'open', 0, 'finder'], [1.75, 'pop', 0, 'go'], [1.9, 'rise', 0, 'map'],
    [4.4, 'wipe', 0, 'resorts'], [4.6, 'fade', .1, 'prev1', 'next1'], [4.4, 'rise', .14, 'card1', 'card2', 'card3', 'card1b', 'card2b'], [5.3, 'rise', 0, 'allres'],
    [9.8, 'rise', .14, 'deal1'], [9.94, 'photo', .14, 'deal2', 'deal3'],
    [10.7, 'photo', 0, 'team'], [10.9, 'rise', 0, 'story'], [11.4, 'fade', 0, 'teaml'], [12.5, 'photo', .16, 'fam', 'loek'], [11.8, 'pop', 0, 'heart1'], [12.7, 'rise', .18, 'storyt', 'storyb'],
    [16.4, 'wipe', 0, 'accom'], [16.6, 'fade', 0, 'nav2'], [16.5, 'rise', .14, 'acc1', 'acc2', 'acc3'], [17.5, 'rise', 0, 'allacc'],
    [19.6, 'rise', 0, 'ent'], [19.7, 'photo', .16, 'pool', 'kids', 'spot'], [20.3, 'pop', 0, 'heart2'], [20.4, 'rise', .18, 'entt', 'entb'],
  ];
  const CURSOR = [[6.2, 1090, 330], [6.9, 1202, 137], [7.6, 1202, 137], [8.6, 1060, 420]];
  const NEXT = 7.1, STEP = 391;

  const clamp = x => Math.min(1, Math.max(0, x)), part = (t, a, b) => clamp((t - a) / (b - a));
  const out = x => 1 - (1 - x) ** 4, both = x => x < .5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2;
  const back = x => x === 0 ? 0 : 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;
  const bump = (t, at, d) => t < at || t > at + d ? 0 : Math.sin(Math.PI * (t - at) / d);
  const $ = s => document.querySelector(s), stage = $('.stage'), page = $('.page'), track = $('.track'), cursor = $('.cursor'), pins = [...document.querySelectorAll('.pin')];
  for (const [k, i] of [['card1', 3], ['card2', 4]]) {
    const c = $(`[data-k=${k}]`).cloneNode(true); c.dataset.k = k + 'b'; c.style.left = 63 + i * STEP + 'px'; track.append(c);
  }
  const el = {}; document.querySelectorAll('[data-k]').forEach(e => { el[e.dataset.k] = e; });
  const layers = IN.flatMap(([at, kind, gap, ...names]) => names.map((n, i) => {
    const e = el[n], inNav = e.closest('.nav');
    return { n, e, kind, at: at + i * gap, pic: e.firstElementChild, y: inNav ? null : e.offsetTop, h: e.offsetHeight };
  }));
  let H = 825, k = 1;

  const LOOK = {
    fade: p => [p, ''],
    drop: p => [1, `translateY(${(out(p) - 1) * 114}px)`],
    rise: p => [clamp(p * 1.8), `translateY(${(1 - out(p)) * 56}px)`],
    pop: p => [clamp(p * 4), `scale(${back(p)})`],
    photo: p => [clamp(p * 2.2), `translateY(${(1 - out(p)) * 40}px)`],
    wipe: p => [1, `translateY(${(1 - out(p)) * 26}px)`],
    open: p => [clamp(p * 4), ''],
  };

  function draw(t) {
    let y = 0; for (const [a, to, b] of SCROLL) y += (to - y) * both(part(t, a, b));
    y = Math.min(y, 4400 - H);
    page.style.transform = `translate3d(0,${-y}px,0)`;
    stage.style.opacity = part(t, 0, .25) * (1 - part(t, LENGTH - .6, LENGTH - .1));

    for (const l of layers) {
      const near = l.y === null || (l.y < y + H + 900 && l.y + l.h > y - 80), p = part(t, l.at, l.at + 1.1);
      l.e.style.visibility = near ? 'visible' : 'hidden'; if (!near) continue;
      if (!p) { l.e.style.opacity = .001; continue; }
      let [o, move] = LOOK[l.kind](p);
      if (l.n === 'next1') move = `scale(${1 - .16 * bump(t, NEXT, .35)})`;
      if (l.n.startsWith('heart') && p === 1) move = `scale(${1 + .12 * bump((t - l.at) % 1.6, .5, .3) + .08 * bump((t - l.at) % 1.6, .8, .3)})`;
      l.e.style.opacity = o; l.e.style.transform = move;
      if (l.kind === 'wipe') l.e.style.clipPath = p < 1 ? `inset(-4px -4px ${(1 - out(p)) * 100 - 4}% -4px)` : '';
      if (l.kind === 'open') l.e.style.clipPath = p < 1 ? `inset(0 ${(1 - out(p)) * 50}% round 36px)` : '';
      if (l.n === 'hero') l.pic.style.transform = `scale(${1.14 - .14 * out(part(t, 0, 4.4))})`;
      else if (l.kind === 'photo') l.pic.style.transform = `scale(${1.14 - .14 * out(part(t, l.at, l.at + 2.4))})`;
    }

    track.style.transform = `translate3d(${-STEP * both(part(t, NEXT + .1, NEXT + 1.1))}px,0,0)`;
    pins.forEach((e, i) => { const q = t > 5.7 && t < 9.6 ? ((t - 5.7 - i * .2) % 1.5) / 1.1 : 0, on = q > 0 && q < 1; e.style.opacity = on ? .7 * (1 - q) : 0; e.style.transform = `scale(${.3 + 1.3 * clamp(q)})`; });

    let c = CURSOR[0]; let x = c[1], v = c[2];
    for (let i = 1; i < CURSOR.length; i++) { const q = both(part(t, CURSOR[i - 1][0], CURSOR[i][0])); x += (CURSOR[i][1] - x) * q; v += (CURSOR[i][2] - v) * q; }
    const press = bump(t, NEXT - .08, .26);
    cursor.style.opacity = part(t, 6.2, 6.5) * (1 - part(t, 8.2, 8.6));
    cursor.style.transform = `translate3d(${x}px,${v}px,0) scale(${1 - .16 * press})`;
  }

  function fit() { k = innerWidth / 1280; H = innerHeight / k; stage.style.height = H + 'px'; stage.style.transform = `scale(${k})`; draw(t); }
  const jump = new URLSearchParams(location.search).get('t'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let t = jump !== null ? +jump : calm ? 3.2 : 0, last = 0, seen = false, still = jump !== null || calm, busy = false;
  const tick = now => { if (still || !seen) { busy = false; return; } t = (t + Math.min(.1, (now - last) / 1000)) % LENGTH; last = now; draw(t); requestAnimationFrame(tick); };
  const go = () => { if (busy || still || !seen) return; busy = true; last = performance.now(); requestAnimationFrame(tick); };
  addEventListener('resize', fit); fit();
  window.screenAt = s => { still = true; t = s; draw(t); };
  const files = [...document.images].map(i => i.decode().catch(() => {}));
  Promise.race([Promise.all(files), new Promise(r => setTimeout(r, 6000))]).then(() => {
    new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; go(); }, { threshold: .2 }).observe(document.body);
  });
}
