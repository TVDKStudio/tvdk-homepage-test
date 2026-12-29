const root = document.documentElement;
if (root.classList.contains('intro')) {
  const stage = document.getElementById('hero'), $ = q => stage.querySelector(q), canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
  canvas.className = 'sheet'; canvas.setAttribute('aria-hidden', 'true'); stage.prepend(canvas);
  const INK = ['#14248f', '#182ba3', '#1c33b2', '#213bbf'], SOFT = ['#5b74dc', '#6f86e2', '#4a64d6'];
  const clamp = x => Math.min(1, Math.max(0, x)), io = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2, step = (u, a, d) => io(clamp((u - a) / d));
  const rnd = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }, nz = n => rnd(n) * 2 - 1;
  let f = 0;
  function pen(p, w, c, part = 1) {
    const n = Math.max(2, Math.ceil(p.length * part)); if (part <= 0) return; ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(...p[0]);
    for (let i = 1; i < n - 1; i++) ctx.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); ctx.lineTo(...p[n - 1]); ctx.stroke();
  }
  const line = (x0, y0, x1, y1, w, c, sd, part = 1) => { const n = Math.max(3, Math.hypot(x1 - x0, y1 - y0) / 22 | 0), a = Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2;
    pen(Array.from({ length: n + 1 }, (_, i) => { const o = nz(sd + i * 3.3) * 1.1 + nz(sd + i + f * 71) * .4; return [x0 + (x1 - x0) * i / n + Math.cos(a) * o, y0 + (y1 - y0) * i / n + Math.sin(a) * o]; }), w, c, part); };
  function round(w, h, r, sd, wob) {
    r = Math.min(r, w / 2, h / 2); const p = [], side = (x0, y0, x1, y1) => { const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 26)); for (let i = 0; i < n; i++) p.push([x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n]); }, turn = (cx, cy, a) => { for (let i = 0; i < 5; i++) { const q = a + i / 5 * Math.PI / 2; p.push([cx + Math.cos(q) * r, cy + Math.sin(q) * r]); } };
    const X = w / 2, Y = h / 2; side(-X + r, -Y, X - r, -Y); turn(X - r, -Y + r, -Math.PI / 2); side(X, -Y + r, X, Y - r); turn(X - r, Y - r, 0); side(X - r, Y, -X + r, Y); turn(-X + r, Y - r, Math.PI / 2); side(-X, Y - r, -X, -Y + r); turn(-X + r, -Y + r, Math.PI);
    return p.map(([x, y], i) => [x + (nz(sd + i * 1.7) * .8 + nz(sd + i + f * 53) * .35) * wob, y + (nz(sd + i * 2.9 + 9) * .8 + nz(sd + i * 1.3 + f * 37) * .35) * wob]);
  }
  function outline(w, h, r, lw, c, sd, part = 1) {
    for (let k = 0; k < 2; k++) { const p = round(w, h, r, sd + k * 40, 1.25), s = Math.floor(rnd(sd + k) * p.length), q = Array.from({ length: p.length + 3 }, (_, i) => p[(s + i) % p.length]); pen(q, lw * (k ? .6 : 1), c, k ? part * 1.4 - .4 : part); }
  }
  function scribble(w, h, r, dark, sd, part) {
    if (part <= 0) return; ctx.save(); const p = round(w - 2, h - 2, r, sd, .8), P = new Path2D(); p.forEach((q, i) => i ? P.lineTo(...q) : P.moveTo(...q)); P.closePath(); ctx.clip(P);
    const long = w / h > 3 && dark, a = long ? -.04 : -.72, gap = dark ? 2.9 : 5.6, L = Math.hypot(w, h) / 2, ca = Math.cos(a), sa = Math.sin(a), reach = Math.abs(w / 2 * sa) + Math.abs(h / 2 * ca), n = Math.ceil(reach * 2 / gap) + 1;
    for (let i = 0; i < n * part; i++) {
      const o = -reach + i * gap + nz(sd + i * 4.1) * gap * .45, s = sd + i * 9.7, d = nz(s) * .035, x = -sa * o, y = ca * o, e0 = L * (long || dark ? 1 : .86 + rnd(s + 1) * .2), e1 = L * (long || dark ? 1 : .86 + rnd(s + 2) * .2), c2 = Math.cos(a + d), s2 = Math.sin(a + d), b = nz(s + f * 17) * .5;
      const last = clamp(n * part - i); pen([[x - c2 * e0, y - s2 * e0 + b], [x + nz(s + 5) * 1.6, y + nz(s + 6) * 1.6], [x - c2 * e0 + c2 * (e0 + e1) * last, y - s2 * e0 + s2 * (e0 + e1) * last - b]], dark ? 3 + rnd(s + 3) * .9 : 1.5 + rnd(s + 3) * .7, (dark ? INK : SOFT)[Math.floor(rnd(s + 4) * (dark ? 4 : 3))]);
    }
    ctx.restore();
  }
  const lift = (w, h, r) => { ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, Math.min(r, w / 2, h / 2)); ctx.fill(); ctx.restore(); };
  const STROKES = [ // half the width of the stroke, then its middle line, in the units of the logo
    [62, [1396, 690], [1815, 690]], [60, [1605, 730], [1605, 902]], [70, [1915, 628], [2088, 900]], [72, [2090, 890], [2262, 628]],
    [58, [2442, 634], [2442, 896]], [64, [2440, 688], [2640, 688], [2700, 694], [2745, 710], [2775, 738], [2785, 768], [2776, 800], [2750, 826], [2705, 845], [2640, 852], [2440, 852]], [60, [2995, 636], [2995, 900]], [74, [3290, 636], [3085, 772]], [74, [3090, 730], [3318, 905]]];
  let scrawled = false;
  function scrawl(svg) {
    if (scrawled) return; scrawled = true; const TIME = 1500, NS = 'http://www.w3.org/2000/svg', PEN = 64, mask = document.createElementNS(NS, 'mask'), logo = svg.querySelector('path');
    mask.id = 'scrawl'; mask.setAttribute('maskUnits', 'userSpaceOnUse'); [['x', 1370], ['y', 600], ['width', 2020], ['height', 334]].forEach(a => mask.setAttribute(...a));
    const lines = STROKES.map(([half, ...pts], s) => { const out = []; let side = 1, left = 0;
      for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l;
        for (; left <= l; left += 17) { const h = half + nz(s * 50 + out.length) * 7, o = side * h, k = left + side * 9; out.push([a[0] + ux * k - uy * o, a[1] + uy * k + ux * o]); side = -side; } left -= l; }
      return { out, long: out.length }; });
    const all = lines.reduce((n, l) => n + l.long, 0); let from = 0, last;
    lines.forEach(({ out, long }) => { const e = document.createElementNS(NS, 'path'), time = long / all * TIME;
      Object.entries({ d: 'M' + out.map(q => q.map(v => v.toFixed(0)).join(' ')).join('L'), fill: 'none', stroke: '#fff', 'stroke-width': PEN, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', pathLength: 1 }).forEach(a => e.setAttribute(...a)); e.style.strokeDasharray = '1.02 2'; mask.append(e);
      last = e.animate([{ strokeDashoffset: 1.02, opacity: 0 }, { opacity: 1, offset: .02 }, { strokeDashoffset: 0, opacity: 1 }], { duration: time, delay: from, fill: 'both', easing: 'linear' }); from += time; });
    svg.prepend(mask); logo.setAttribute('mask', 'url(#scrawl)'); const done = () => { logo.removeAttribute('mask'); mask.remove(); }; last.finished.then(done, done);
  }
  const DRAW = .9, PLAY = 4.4, RUSH = 7;
  const S = { gather: [0, .13], menu: [.07, .34], frame: [.11, .37], colour: [.35, .48], text: [.44, .58], logos: [.56, .76], click: [.54, .76], fly: [.76, .93] };
  const DRAWN = [[.46, .70], [.50, .80], [.56, .86], [.91, 1]];
  const B = [
    ['dark', 132, 46, [.14, .46, -6], [.02, .53, 8], 0],
    ['line', 190, 8, [-.34, .42, -10], [-.66, .18, -8]], ['line', 170, 8, [.46, .32, 12], [.10, .24, 4]], ['line', 150, 8, [.17, .82, 6], [.74, .17, -12]], ['line', 160, 8, [-.92, .32, -12], [.04, -.72, 4]], ['line', 140, 8, [.94, .24, 14], [-.02, .67, 5]],
    ['light', 270, 190, [-.78, -.08, -7], [-.52, .37, -7], 5], ['light', 230, 156, [-.62, .64, 8], [-.56, -.78, 8], 4], ['light', 200, 136, [-.25, .74, -6], [-.52, .72, -6], 3],
    ['light', 190, 130, [.42, .70, -8], [.46, .70, -8], 3], ['light', 250, 170, [.80, -.12, 6], [.54, .37, 6], 4], ['light', 240, 160, [.82, .58, 7], [.56, -.80, 7], 4]
  ];
  const MENU = [[[-.36, -.60, 5], [-.48, -.38, 5]], [[-.13, -.74, -5], [-.20, -.50, -5]], [[.10, -.58, 6], [.08, -.36, 6]], [[.38, -.66, -6], [.38, -.50, 6]]];
  const LINKS = [[6, 7], [8, 0], [10, 11], [7, 8], [0, 9], [9, 11]], CUR = [[0, 0], [2, 30], [10, 23], [17, 38], [24, 35], [17, 20], [28, 18]].flatMap((p, i, a) => { const q = a[(i + 1) % a.length]; return [0, 1, 2].map(k => [p[0] + (q[0] - p[0]) * k / 3, p[1] + (q[1] - p[1]) * k / 3]); });
  const at = (p, [a, b], from = 0, to = 1) => { const l = b - a; return clamp((p - a - l * from) / (l * (to - from))); };
  let W = 0, H = 0, tall = 0, dpr = 1, wide = true, page = [], R = {}, M = [], unit = 1, lift0 = 0, tip = {}, navNow = 0;
  const head = $('h1'), main = $('.cta .btn'), see = $('.see'), lead = $('.lead'), facts = $('.facts'), logos = $('.logos'), view = $('.view'), nav = $('nav'), NAV = [...nav.querySelectorAll('a')];
  const art = [...stage.querySelectorAll('.doodles .pen')].map(e => ({ e, paths: [...e.querySelectorAll('path')] })), moved = [head, main, see, lead, facts, logos, ...NAV], burger = $('.menu'); if (burger) moved.push(burger);
  function measure() {
    moved.forEach(e => e.style.transform = 'none');
    const o = stage.getBoundingClientRect(), rel = q => ({ x: q.left - o.left, y: q.top - o.top, w: q.width, h: q.height }), of = e => rel(e.getBoundingClientRect());
    W = o.width; tall = o.height; H = Math.min(tall, innerHeight); dpr = Math.min(2, devicePixelRatio || 1); canvas.width = W * dpr; canvas.height = tall * dpr;
    const rg = document.createRange(), text = e => { rg.selectNodeContents(e); return rel(rg.getBoundingClientRect()); };
    R = { head: text(head), main: of(main), nav: of(nav), logos: of(view) }; M = NAV.map(of);
    rg.selectNodeContents(lead); const rows = []; for (const q of rg.getClientRects()) { const l = rel(q), m = rows.find(z => Math.abs(z.y - l.y) < 6); if (m) { const e = Math.max(m.x + m.w, l.x + l.w); m.x = Math.min(m.x, l.x); m.w = e - m.x; } else rows.push(l); }
    wide = W >= 900; unit = Math.min(1.12, Math.max(.52, Math.min(W / 1300, H / 760)));
    page = [[R.main.x, R.main.y, R.main.w, R.main.h, R.main.h / 2, 0]];
    for (let i = 0; i < 5; i++) { const l = rows[Math.min(i, rows.length - 1)]; page.push([l.x + 4, l.y + l.h / 2 - 4, l.w - 8, 8, 4, 0]); }
    const pic = i => { const e = art[i].e, q = of(e), c = getComputedStyle(e), w = parseFloat(c.width), h = parseFloat(c.height); return [q.x + (q.w - w) / 2, q.y + (q.h - h) / 2, w, h, w * .065, parseFloat(c.rotate) || 0]; };
    const third = i => { const w = (R.logos.w - 32) / 3; return [R.logos.x + i * (w + 16), R.logos.y - 4, w, R.logos.h + 8, 12, 0]; };
    page.push(pic(0), pic(1), third(0), third(1), pic(2), third(2));
    const c = pic(3), k = c[2] / 140; tip = { x: c[0] + 52 * k, y: c[1] + 40 * k, z: k * 2.05 };
    lift0 = H / 2 + 8 - (R.head.y + R.head.h / 2);
  }
  let mx = 0, my = 0, px = 0, py = 0;
  const snapAt = (p, i) => io(at(p, S.frame, i * .022, .6 + i * .022));
  function draw(p, t, born) {
    f = Math.floor(t * 5) % 3; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, tall); ctx.lineCap = ctx.lineJoin = 'round';
    const near = io(at(p, S.gather)), snap = io(at(p, S.frame)), paint = at(p, S.colour), words = at(p, S.text), shown = at(p, S.logos), press = at(p, S.click, .72, 1);
    const zoom = 1 + .12 * (1 - snap) * (wide ? 1 : .3); head.style.transform = `translateY(${lift0 * (1 - snap)}px) scale(${zoom})`;
    const show = (e, k) => { e.style.opacity = k; e.style.transform = `translateY(${(1 - k) * 12}px)`; };
    show(lead, io(at(p, S.text, .15, .8))); show(facts, io(at(p, S.text, .55, 1))); show(see, io(at(p, S.text, .3, .9))); show(logos, io(at(p, S.logos, .3, 1))); if (shown < 1) view.scrollLeft = 0;
    const solid = io(at(p, S.colour, .2, .8)); main.style.opacity = solid; main.style.transform = `scale(${1 - Math.sin(press * Math.PI) * .06})`;
    const drawn = DRAWN.map(s => at(p, s));
    art.forEach(({ paths }, i) => { const n = paths.length; paths.forEach((e, j) => { const k = io(clamp(drawn[i] * (1 + (n - 1) * .45) - j * .45)); e.style.strokeDasharray = '1.02 2'; e.style.strokeDashoffset = 1.02 * (1 - k); e.style.opacity = i === 3 && j === 0 ? drawn[3] : k > .01 ? 1 : 0; if (i === 3 && j === 0) e.style.strokeDashoffset = 0; }); });

    const spread = 1.16 - .16 * near;
    const box = B.map(([, w, h, a, b], i) => {
      const [fx, fy, rot] = wide ? a : b, s = snapAt(p, i), e = 1 - s, deep = .5 + rnd(i + 3), X = W / 2 + fx * W / 2 * spread, Y = H / 2 + fy * H / 2 * spread + 18, u = unit, from = [X - w * u / 2, Y - h * u / 2, w * u, h * u, B[i][0] === 'dark' ? h * u / 2 : 12 * u, rot * (1.3 - .3 * near)], v = from.map((q, k) => q + (page[i][k] - q) * s);
      v[0] += (Math.sin(t * .9 + i * 1.7) * 4 - px * 22 * deep) * e; v[1] += (Math.cos(t * .75 + i * 2.3) * 5 - py * 16 * deep) * e; v[5] += Math.sin(t * .6 + i) * 1.2 * e;
      return { x: v[0] + v[2] / 2, y: v[1] + v[3] / 2, w: v[2], h: v[3], r: v[4], rot: v[5] * Math.PI / 180 };
    });
    const g = at(p, [.20, .32]), gone = at(p, [.42, .52]); if (g > 0 && gone < 1) { ctx.globalAlpha = 1 - gone; const m = R.logos.x, y = R.nav.y + R.nav.h, q = R.head, l1 = R.logos.y - 4; [[m, 0, m, tall], [W - m, 0, W - m, tall], [0, y, W, y], [0, l1, W, l1], ...(wide ? [[q.x, 0, q.x, tall], [q.x + q.w, 0, q.x + q.w, tall]] : [])].forEach((l, i) => { line(...l, 1, SOFT[0], 600 + i * 31, clamp(g * 1.7 - i * .14)); }); ctx.globalAlpha = 1; }
    LINKS.forEach(([a, b], j) => { const k = Math.min(clamp(born * 3 - 1.7 - j * .1), 1) * clamp((p - .02 - j * .012) / .04 + (j < 3 ? 1 : 0)) * (1 - at(p, [.14, .19])); if (k <= 0) return; const m = box[a], q = box[b], n = Math.hypot(q.x - m.x, q.y - m.y) / 11 | 0; for (let i = 0; i < n * k; i++) { const c = i / n, d = (i + .45) / n; line(m.x + (q.x - m.x) * c, m.y + (q.y - m.y) * c, m.x + (q.x - m.x) * d, m.y + (q.y - m.y) * d, 1.8, INK[2], 700 + j * 50 + i); } });
    const leaves = { 6: clamp(drawn[0] * 2.2), 7: clamp(drawn[1] * 2.2), 10: clamp(drawn[2] * 2.2), 8: clamp(shown * 1.8), 9: clamp(shown * 1.8 - .15), 11: clamp(shown * 1.8 - .3) };
    B.forEach(([kind, , , , , rows], i) => {
      const b = box[i], sd = i * 97, come = clamp(born * 2.2 - i * .065), out = leaves[i] || 0; if (come <= 0 || b.w < 6 || b.h < 4) return;
      const c = clamp(paint * 1.9 - i * .05) * (1 - out);
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.rot);
      if (kind === 'line') { const k = Math.min(come, 1 - clamp(words * 2.2 - (i - 1) * .18)); if (k > 0) { line(-b.w / 2, -1, b.w / 2, 0, 2.6, SOFT[2], sd, k); line(-b.w / 2 + 2, 2, b.w / 2 - 6, 2.2, 1.8, SOFT[0], sd + 7, k); } }
      else {
        if (come > .8 && out < 1) lift(b.w, b.h, b.r);
        if (i === 0) ctx.globalAlpha = 1 - solid; else scribble(b.w, b.h, b.r, false, sd, c);
        if (rows) { const k = clamp(come * 2 - 1) * (1 - clamp(snapAt(p, i) * 4)); if (k > 0) for (let q = 0; q < rows; q++) { const l = (b.w - 36 * unit) * (q === rows - 1 ? .5 : .8 + rnd(sd + q) * .2), n = Math.round(l / 5), y = (q - (rows - 1) / 2) * 27 * unit, gap = 4 + Math.floor(rnd(sd + q * 7) * 5); let run = [];
          for (let m = 0; m <= n; m++) { if (m % (gap + 3) === gap) { if (run.length > 2) pen(run, 1.7, INK[q % 3], k); run = []; continue; } run.push([-b.w / 2 + 18 * unit + m * 5, y + (m % 2 ? -1 : 1) * (2 + rnd(sd + q * 31 + m) * 3.2) + nz(f + m + q) * .3]); } if (run.length > 2) pen(run, 1.7, INK[q % 3], k); } }
        if (out < 1) outline(b.w, b.h, b.r, kind === 'dark' ? 2 : 2.2 - .7 * snap, INK[i % 3], sd, Math.min(come, 1 - out));
      }
      ctx.restore();
    });
    const clean = 1 - clamp((snap - .9) / .1); if (clean > 0) { const q = R.head, w = q.w * zoom * .94, h = q.h * zoom * .74, cy = q.y + q.h / 2 + lift0 * (1 - snap); ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.globalAlpha = clean; ctx.shadowColor = '#000'; ctx.shadowBlur = 26 * dpr; for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.roundRect(W / 2 - w / 2, cy - h / 2, w, h, 20); ctx.fill(); } ctx.restore(); }
    if (burger) burger.style.opacity = Math.max(navNow, io(at(p, S.menu, .7, 1)));
    NAV.forEach((e, i) => {
      const q = M[i]; if (!q.w) return; if (i === 0) { const k = Math.max(navNow, at(p, S.menu, .5, 1)); e.style.opacity = k ? 1 : 0; if (k && !navNow) scrawl(e.querySelector('svg')); return; }
      const go = e.matches('.btn'), [fx, fy, rot] = MENU[i - 1][wide ? 0 : 1], s = Math.max(navNow, io(at(p, S.menu, i * .07, .72 + i * .07))), l = 1 - s, sd = 1200 + i * 83, come = clamp(born * 2.2 - i * .16);
      const cx = q.x + q.w / 2, cy = q.y + q.h / 2, z = 1 + (wide ? 1.5 * unit - .72 : .16) * l, dx = (W / 2 + fx * W / 2 * spread - cx) * l + (Math.sin(t * .8 + i * 2.1) * 3 - px * 16) * l, dy = (H / 2 + 8 + fy * H / 2 - cy) * l + (Math.cos(t * .7 + i * 1.6) * 4 - py * 12) * l, r = (rot + Math.sin(t * .6 + i)) * l;
      const real = go ? Math.max(navNow, solid) : clamp((s - .88) / .12);
      e.style.transform = l ? `translate(${dx}px,${dy}px) rotate(${r}deg) scale(${z})` : 'none'; e.style.opacity = real;
      if (real === 1 || come <= 0) return;
      const w = q.w * z, h = q.h * z, word = go ? w - 40 * z : w;
      ctx.save(); ctx.translate(cx + dx, cy + dy); ctx.rotate(r * Math.PI / 180); ctx.globalAlpha = 1 - real;
      if (go) { if (come > .8) lift(w, h, h / 2); outline(w, h, h / 2, 2.3, INK[0], sd, come); }
      const k = clamp(come * 2 - 1);
      if (k > 0) {
        const n = Math.max(6, Math.round(word / 5.5)), y = m => (m % 2 ? -1 : 1) * (m < 2 ? 7 : 2.4 + rnd(sd + m) * 3) * z * l + nz(sd + m + f * 9) * .35;
        const gap = go ? [Math.round(n * .42), Math.round(n * .58)] : [-1, -1], runs = [[], []]; for (let m = 0; m <= n; m++) if (m <= gap[0] || !go) runs[0].push([-word / 2 + word * m / n, y(m)]); else if (m >= gap[1]) runs[1].push([-word / 2 + word * m / n, y(m)]);
        runs.forEach(u => { if (u.length > 2) pen(u, 2 + .5 * s, INK[i % 3], k); }); }
      ctx.restore();
    });
    const bt = box[0], cm = io(at(p, S.click, 0, .72)), go = io(at(p, S.fly)), a = 1 - drawn[3];
    if (cm > 0 && a > 0) { const x0 = bt.x + bt.w * .36 + W * .42 * (1 - cm), y0 = bt.y + 8 + H * .4 * (1 - cm) - Math.sin(cm * Math.PI) * 40, X = x0 + (tip.x - x0) * go, Y = y0 + (tip.y - y0) * go - Math.sin(go * Math.PI) * 46, z = (1 + (tip.z - 1) * go) * (1 - Math.sin(press * Math.PI) * .14);
      ctx.save(); ctx.translate(X, Y); ctx.scale(z, z); const P = new Path2D(); CUR.forEach((q, i) => i ? P.lineTo(...q) : P.moveTo(...q)); P.closePath(); ctx.globalCompositeOperation = 'destination-out'; ctx.lineWidth = 8 / z; ctx.globalAlpha = a; ctx.stroke(P); ctx.fill(P); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = INK[0]; ctx.globalAlpha = a * (1 - go); ctx.fill(P); ctx.globalAlpha = a; pen(CUR.concat(CUR.slice(0, 2)).map(([a, b], i) => [a + nz(i + f * 13) * .4, b + nz(i * 3 + f * 7) * .4]), (2.4 - .6 * go) / z, INK[0]); ctx.restore(); }
  }
  let p = 0, t = 0, born = 0, last = 0, raf = 0, speed = 1, over = false, key = '';
  function finish() {
    over = true; cancelAnimationFrame(raf); canvas.remove(); watch.disconnect(); moved.forEach(e => e.removeAttribute('style')); art.forEach(a => a.paths.forEach(e => { e.style.strokeDasharray = e.style.strokeDashoffset = e.style.opacity = ''; }));
  }
  function tick(now) {
    raf = 0; if (over) return; const dt = Math.min(.5, (now - last) / 1000) * speed; last = now;
    t += dt; born = Math.min(1, born + dt / DRAW); if (born > .8) p = Math.min(1, p + dt / PLAY); px += (mx - px) * .08; py += (my - py) * .08;
    if (p === 1) return finish(); const k = p.toFixed(4) + navNow + Math.floor(t * 12) + born; if (k !== key) { key = k; draw(p, t, born); } raf = requestAnimationFrame(tick);
  }
  const fit = () => { if (over) return; measure(); draw(p, t, born); };
  const watch = new ResizeObserver(() => { if (raf) fit(); });
  ['pointerdown', 'keydown', 'wheel', 'touchmove'].forEach(n => addEventListener(n, () => { speed = RUSH; }, { passive: true }));
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; } });
  nav.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) navNow = 1; }); nav.addEventListener('focusout', () => { navNow = 0; });
  Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]).then(() => { fit(); root.classList.remove('intro'); try { sessionStorage.setItem('tvdk-intro', '1'); } catch {} last = performance.now(); raf = requestAnimationFrame(tick); watch.observe(stage); document.fonts.ready.then(fit); });
}
