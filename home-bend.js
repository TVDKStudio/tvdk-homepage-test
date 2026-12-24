{
  const list = document.querySelector('.turns'), rows = [...list.children], small = matchMedia('(max-width:760px)');
  const pens = rows.map(li => { li.insertAdjacentHTML('beforeend', '<svg class="bend" fill="none" aria-hidden="true"><path pathLength="1"/><path pathLength="1"/></svg>'); return li.lastElementChild.children; });
  const draw = () => {
    if (!small.matches) return; list.classList.add('bent');
    const spots = rows.map(li => { const b = li.getBoundingClientRect(), ask = document.createRange(); ask.selectNode(li.querySelector('.ask .last') || li.querySelector('.ask').firstChild); const q = ask.getBoundingClientRect(), end = q.right - b.left;
      return { end, y: q.top - b.top + q.height * .56, x: Math.min(end - 56, b.width * .33), to: li.querySelector('.say-it').offsetTop - 5 }; });
    spots.forEach(({ end, y, x, to }, i) => { const n = v => v.toFixed(1), h = to - y, mid = y + h * .52;
      pens[i][0].setAttribute('d', `M0 ${n(y + 1)}C${n(end * .3)} ${n(y - 3)} ${n(end * .62)} ${n(y + 3)} ${n(end + 4)} ${n(y - 2)}C${n(end + 30)} ${n(y - 5)} ${n(end + 32)} ${n(mid - 2)} ${n(end - 4)} ${n(mid)}C${n(end - 20)} ${n(mid + 1)} ${n(x + 34)} ${n(mid - 3)} ${n(x + 14)} ${n(mid + 1)}C${n(x + 3)} ${n(mid + 4)} ${n(x)} ${n(to - 9)} ${n(x)} ${n(to)}`);
      pens[i][1].setAttribute('d', `M${n(x - 7)} ${n(to - 9)}C${n(x - 5)} ${n(to - 6)} ${n(x - 2)} ${n(to - 3)} ${n(x)} ${n(to)}C${n(x + 2)} ${n(to - 4)} ${n(x + 5)} ${n(to - 7)} ${n(x + 8)} ${n(to - 9)}`); });
  };
  draw(); document.fonts.ready.then(draw); new ResizeObserver(draw).observe(list);
}
