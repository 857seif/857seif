// One observer for every entrance: reveals fire once, about 15% into the viewport.
function initReveal() {
  const targets = document.querySelectorAll('[data-reveal],[data-reveal-img],[data-rise]');
  if (!targets.length) return;

  document.querySelectorAll('[data-reveal-delay]').forEach((el) => {
    const v = parseFloat(el.dataset.revealDelay || '0');
    if (!Number.isNaN(v)) el.style.setProperty('--delay', `${v * 1000}ms`);
  });

  if (!('IntersectionObserver' in window)) {
    targets.forEach((t) => t.classList.add('is-in'));
    return;
  }
  const reveal = (el) => { el.classList.add('is-in'); io.unobserve(el); };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const img = el.hasAttribute('data-reveal-img') ? el.querySelector('img') : null;
      let opened = false;
      const open = (state) => {
        if (opened) return;
        opened = true;
        if (state !== 'load') el.classList.add('is-fallback');
        reveal(el);
      };
      // The wipe waits for the frame to decode, so a slow file cannot uncover an empty box.
      // A file that already failed counts as arrived-and-empty: the box opens on its own hatch
      // texture, flagged is-fallback, so it reads as "no frame yet", not as a broken image.
      // A file still in flight gets 4 s; after that the box opens the same way.
      if (!img) { reveal(el); return; }
      if (img.complete) { open(img.naturalWidth > 0 ? 'load' : 'error'); return; }
      img.addEventListener('load', () => open('load'), { once: true });
      img.addEventListener('error', () => open('error'), { once: true });
      setTimeout(() => open('timeout'), 4000);
    });
  }, { rootMargin: '0px 0px -15% 0px', threshold: 0 });
  targets.forEach((t) => io.observe(t));
}
