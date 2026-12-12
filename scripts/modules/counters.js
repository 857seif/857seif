// Numbers count up once, when the block first enters the viewport.
function initCounters() {
  const block = document.querySelector('[data-counters]');
  if (!block) return;
  const nums = [...block.querySelectorAll('[data-count]')];
  if (!nums.length) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  const run = () => {
    nums.forEach((el) => {
      const target = Number(el.dataset.count) || 0;
      if (reduced.matches) { el.textContent = String(target); return; }
      const start = performance.now();
      const dur = 1100;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = String(Math.round(target * eased));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  };

  if (!('IntersectionObserver' in window)) { run(); return; }
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { run(); io.disconnect(); }
  }, { threshold: 0.4 });
  io.observe(block);
}
