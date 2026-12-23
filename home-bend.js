{
  const list = document.querySelector('.turns'), rows = [...list.children], small = matchMedia('(max-width:760px)');
  const pens = rows.map(li => { li.insertAdjacentHTML('beforeend', '<svg class="bend" fill="none" aria-hidden="true"><path pathLength="1"/><path pathLength="1"/></svg>'); return li.lastElementChild.children; });
  const text = el => { const r = document.createRange(); r.selectNodeContents(el); return r; };
  const draw = () => {
    if (!small.matches) return;
    const spots = rows.map(li => { const b = li.getBoundingClientRect(), ask = document.createRange(); ask.selectNode(li.querySelector('.ask').firstChild);
      const q = ask.getBoundingClientRect(), l = text(li.querySelector('.service')).getBoundingClientRect();
      const shift = l.top - li.querySelector('.say-it').getBoundingClientRect().top + li.querySelector('.say-it').offsetTop;
      return { end: q.right - b.left, y: q.top - b.top + q.height * .56, tip: l.right - b.left + 10, to: shift + l.height * .52 }; });
    spots.forEach(({ end, y, tip, to }, i) => { const n = v => v.toFixed(1), h = to - y, back = Math.max(end + 2, tip + 16), turn = Math.max(end + 30, back + 22);
      pens[i][0].setAttribute('d', `M0 ${n(y + 1)}C${n(end * .3)} ${n(y - 3)} ${n(end * .62)} ${n(y + 3)} ${n(end + 4)} ${n(y - 2)}C${n(turn)} ${n(y - 5)} ${n(turn + 8)} ${n(y + h * .55)} ${n(back)} ${n(to - 3)}C${n(back - Math.min(12, (back - tip) * .4))} ${n(to)} ${n(tip + Math.min(14, (back - tip) * .5))} ${n(to + 1)} ${n(tip)} ${n(to)}`);
      pens[i][1].setAttribute('d', `M${n(tip + 9)} ${n(to - 7)}C${n(tip + 6)} ${n(to - 4)} ${n(tip + 3)} ${n(to - 2)} ${n(tip)} ${n(to)}C${n(tip + 4)} ${n(to + 2)} ${n(tip + 7)} ${n(to + 4)} ${n(tip + 10)} ${n(to + 7)}`); });
    list.classList.add('bent');
  };
  draw(); document.fonts.ready.then(draw); new ResizeObserver(draw).observe(list);
}
