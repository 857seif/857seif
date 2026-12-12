// Crosshair that trails the pointer on fine-pointer devices only.
function initCrosshair(reduced) {
  const marks = [...document.querySelectorAll('.xh')];
  if (!marks.length) return;
  const fine = window.matchMedia('(pointer: fine)');
  if (!fine.matches || reduced.matches) return;

  let tx = -100, ty = -100;
  const pos = marks.map(() => ({ x: -100, y: -100 }));
  const speeds = [1, 0.55, 0.3];

  window.addEventListener('pointermove', (e) => {
    tx = e.clientX; ty = e.clientY;
    document.body.classList.add('has-xh');
  }, { passive: true });
  document.addEventListener('pointerleave', () => document.body.classList.remove('has-xh'));

  const loop = () => {
    pos.forEach((p, i) => {
      p.x += (tx - p.x) * speeds[i];
      p.y += (ty - p.y) * speeds[i];
      marks[i].style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
    });
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
