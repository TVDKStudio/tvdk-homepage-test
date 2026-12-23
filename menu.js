{
  const button = document.querySelector('.menu'), panel = document.getElementById('menu'), word = button.querySelector('span');
  const set = open => { button.setAttribute('aria-expanded', open); panel.classList.toggle('open', open); word.textContent = open ? 'Close' : 'Menu'; }, isOpen = () => panel.classList.contains('open');
  button.addEventListener('click', () => set(!isOpen()));
  panel.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { set(false); button.focus(); } });
  addEventListener('pointerdown', e => { if (isOpen() && !panel.contains(e.target) && !button.contains(e.target)) set(false); });
  panel.addEventListener('focusout', e => { if (e.relatedTarget && !panel.contains(e.relatedTarget) && !button.contains(e.relatedTarget)) set(false); });
}
