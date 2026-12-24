{
  const hint = document.querySelector('.hint');
  if (hint) { addEventListener('keydown', e => { if (e.key === 'Escape') hint.classList.add('shut'); }); ['pointerenter', 'focusout'].forEach(n => hint.addEventListener(n, () => hint.classList.remove('shut'))); }
}
{
  const link = document.querySelector('.early a');
  if (link) { addEventListener('keydown', e => { if (e.key === 'Escape') link.classList.add('shut'); }); ['pointerenter', 'blur'].forEach(n => link.addEventListener(n, () => link.classList.remove('shut'))); }
  if (link && window.HTMLDialogElement) link.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault();
    let box = document.querySelector('.snap');
    if (!box) {
      box = document.createElement('dialog'); box.className = 'snap'; box.setAttribute('aria-label', link.textContent);
      box.innerHTML = '<img width="1400" height="1017" alt="Old family photo: a small child and an older girl, both looking closely at the screen of an early laptop."><button type="button">Close</button>';
      box.querySelector('img').src = link.href; box.addEventListener('click', e => { if (e.target.tagName !== 'IMG') box.close(); }); box.addEventListener('close', () => link.classList.add('shut'));
      document.querySelector('.page').append(box);
    }
    box.showModal();
  });
}
