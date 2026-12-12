// Pinned build chapter: scroll position drives the progress rail, the phase counter and which beat is on.
function initChapter(reduced) {
  const chapter = document.querySelector('.chapter');
  if (!chapter) return;
  const beats = [...chapter.querySelectorAll('[data-beat]')];
  const marks = [...chapter.querySelectorAll('[data-rail-mark]')];
  const fill = chapter.querySelector('[data-rail-fill]');
  const pctEl = chapter.querySelector('[data-pct]');
  const phaseEl = chapter.querySelector('[data-phase]');
  const video = chapter.querySelector('[data-chapter-video]');

  if (reduced.matches) {
    chapter.classList.add('is-static');
    beats.forEach((b) => b.classList.add('is-on'));
    if (fill) fill.style.transform = 'scaleX(1)';
    if (pctEl) pctEl.textContent = '100 %';
    return;
  }

  let ticking = false;
  const update = () => {
    ticking = false;
    const rect = chapter.getBoundingClientRect();
    const total = rect.height - window.innerHeight;
    const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
    const idx = Math.min(beats.length - 1, Math.floor(p * beats.length));

    beats.forEach((b, i) => b.classList.toggle('is-on', i === idx));
    marks.forEach((m, i) => m.classList.toggle('is-past', i < idx || (i === idx && p > 0.02)));
    if (fill) fill.style.transform = `scaleX(${p.toFixed(4)})`;
    if (pctEl) pctEl.textContent = `${Math.round(p * 100)} %`;
    if (phaseEl) phaseEl.textContent = String(idx + 1).padStart(2, '0');
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };
  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  // the city clip only runs while the chapter is on screen
  if (video && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const play = video.play();
        if (play && play.catch) play.catch(() => {});
      } else {
        video.pause();
      }
    }, { threshold: 0.15 }).observe(chapter);
  }
}
