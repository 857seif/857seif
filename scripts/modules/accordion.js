// FAQ: one panel open at a time, Escape closes, panels fade rather than jump.
function initAccordion() {
  const root = document.querySelector('[data-acc]');
  if (!root) return;
  const items = [...root.querySelectorAll('.acc__item')];
  if (!items.length) return;

  const set = (item, open) => {
    const btn = item.querySelector('button');
    const panel = item.querySelector('.acc__panel');
    if (!btn || !panel) return;
    btn.setAttribute('aria-expanded', String(open));
    const sign = btn.querySelector('i');
    if (sign) sign.textContent = open ? '−' : '+';
    if (open) {
      panel.hidden = false;
      requestAnimationFrame(() => panel.classList.remove('is-closed'));
    } else {
      panel.classList.add('is-closed');
      const done = () => { panel.hidden = true; panel.removeEventListener('transitionend', done); };
      panel.addEventListener('transitionend', done);
      setTimeout(done, 300);
    }
  };

  items.forEach((item) => {
    const panel = item.querySelector('.acc__panel');
    if (panel) panel.classList.add('is-anim', 'is-closed');
    const btn = item.querySelector('button');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      items.forEach((other) => { if (other !== item) set(other, false); });
      set(item, !open);
    });
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') set(item, false);
    });
  });
}
