// Entry point: one file per behaviour, each safe to skip when its markup is absent.
// Classic deferred scripts (not modules) so the page also runs straight from a local folder.
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  initSplit();
  initClock();
  initNav();
  initReveal();
  initHero();
  initChapter(reduced);
  initCounters();
  initFilter();
  initAccordion();
  initCrosshair(reduced);

  document.documentElement.dataset.reduced = reduced.matches ? 'true' : 'false';
  reduced.addEventListener('change', function () {
    document.documentElement.dataset.reduced = reduced.matches ? 'true' : 'false';
  });
})();
