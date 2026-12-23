{
  const deck = document.getElementById('deck'), cards = [...deck.children], n = cards.length, box = deck.closest('section'), dots = box.querySelector('.dots'), said = box.querySelector('.sr'), [back, next] = box.querySelectorAll('.arrows button');
  cards.forEach(() => dots.append(document.createElement('i'))); let now = 0, x0 = null;
  const show = (to, tell) => { now = (to + n) % n; cards.forEach((c, i) => { let at = (i - now + n) % n; if (at > n / 2) at -= n; c.dataset.at = at; c.inert = at !== 0; dots.children[i].classList.toggle('on', i === now); }); if (tell) said.textContent = `Quote ${now + 1} of ${n}, ${cards[now].querySelector('b').textContent}`; };
  back.addEventListener('click', () => show(now - 1, true)); next.addEventListener('click', () => show(now + 1, true));
  deck.addEventListener('pointerdown', e => { x0 = e.isPrimary && !e.button ? e.clientX : null; }); deck.addEventListener('pointercancel', () => { x0 = null; });
  addEventListener('pointerup', e => { if (x0 === null) return; const d = e.clientX - x0, front = cards[now].getBoundingClientRect(); x0 = null;
    if (Math.abs(d) > 40) { if (e.pointerType !== 'mouse' || !String(getSelection())) show(now + (d < 0 ? 1 : -1), true); }
    else if (Math.abs(d) < 6 && (e.clientX < front.left || e.clientX > front.right)) show(now + (e.clientX > front.right ? 1 : -1), true); });
  show(0);
}
