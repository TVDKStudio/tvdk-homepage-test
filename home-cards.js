{
  const track = document.querySelector('#work .track'), cards = [...track.children], calm = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  let from = null, moved = false, timer = 0;
  const settle = () => { clearTimeout(timer); track.style.scrollSnapType = ''; };
  track.addEventListener('dragstart', e => e.preventDefault());
  track.addEventListener('pointerdown', e => { moved = false; if (e.pointerType !== 'mouse' || e.button) return; settle(); from = [e.clientX, track.scrollLeft]; });
  addEventListener('pointermove', e => {
    if (!from) return; const d = from[0] - e.clientX; if (!moved && Math.abs(d) < 6) return;
    if (!moved) { moved = true; track.setPointerCapture(e.pointerId); track.classList.add('drag'); track.style.scrollSnapType = 'none'; }
    track.scrollLeft = from[1] + d;
  });
  const end = () => {
    if (!from) return; const way = track.scrollLeft - from[1]; from = null; if (!moved) return; track.classList.remove('drag');
    const left = c => c.offsetLeft - cards[0].offsetLeft, max = track.scrollWidth - track.clientWidth, x = track.scrollLeft;
    const to = Math.min(max, left((way > 0 ? cards.find(c => left(c) > x - 40) : cards.findLast(c => left(c) < x + 40)) || cards.at(way > 0 ? -1 : 0)));
    track.scrollTo({ left: to, behavior: calm }); timer = setTimeout(settle, 700);
  };
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
  track.addEventListener('wheel', () => { if (!from) settle(); }, { passive: true });
  track.addEventListener('click', e => { if (moved || e.target.closest('a[href="#"]')) e.preventDefault(); moved = false; }, true);
}
