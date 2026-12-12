// Stack filter: buttons toggle aria-pressed, list rows hide, and an empty state speaks up.
function initFilter() {
  const group = document.querySelector('[data-filter]');
  const list = document.querySelector('[data-stack]');
  if (!group || !list) return;
  const buttons = [...group.querySelectorAll('button')];
  const rows = [...list.querySelectorAll('li')];
  const empty = document.querySelector('[data-empty]');

  const apply = (lane) => {
    let shown = 0;
    rows.forEach((row) => {
      const on = lane === 'all' || row.dataset.lane === lane;
      row.hidden = !on;
      if (on) shown += 1;
    });
    if (empty) empty.hidden = shown > 0;
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      apply(btn.dataset.f);
    });
  });
  apply('all');
}
