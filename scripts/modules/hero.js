// Hero: radar clip, typed boot log, sweeping bearing readout and the three repo blips.
const LOG = [
  '> POST ............ ok',
  '> mount /857seif .... ok',
  '> load toolchain ... 13 tools',
  '> stars ............. 37',
  '> ready'
];

function initHero() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const video = hero.querySelector('[data-hero-video]');
  const logEl = hero.querySelector('[data-boot-text]');
  const brgEl = hero.querySelector('[data-brg]');
  const blips = [...hero.querySelectorAll('[data-blip]')];
  const duck = hero.querySelector('[data-duck]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  // 1. clip: autoplay muted on wide screens only. On phones the still poster carries the
  //    radar and we skip ~740 KB of video, which is the single heaviest asset on the page.
  if (video && window.matchMedia('(max-width: 767px)').matches) {
    video.querySelectorAll('source').forEach((s) => s.remove());
    video.removeAttribute('src');
    video.load();
  } else if (video) {
    video.muted = true;
    const live = () => hero.classList.add('is-live');
    video.addEventListener('playing', live, { once: true });
    video.addEventListener('loadeddata', live, { once: true });
    const play = video.play();
    if (play && play.catch) play.catch(() => {});
  }

  // 2. boot log typed once, then the cursor keeps blinking
  if (logEl) {
    if (reduced.matches) {
      logEl.textContent = LOG.join('\n');
    } else {
      let li = 0, ci = 0;
      const step = () => {
        if (li >= LOG.length) return;
        const line = LOG[li];
        ci += 1;
        logEl.textContent = LOG.slice(0, li).join('\n') + (li ? '\n' : '') + line.slice(0, ci);
        if (ci >= line.length) { li += 1; ci = 0; setTimeout(step, 260); }
        else setTimeout(step, 14);
      };
      setTimeout(step, 350);
    }
  }

  // 2b. the copy under the headline fades in after the headline starts rising
  hero.querySelectorAll('[data-intro]').forEach((el) => {
    setTimeout(() => el.classList.add('is-in'), 120);
  });

  // 3. blips light in turn
  let active = 0;
  const lightBlips = () => {
    blips.forEach((b, i) => b.style.setProperty('--lit', i === active ? '1' : '0.12'));
  };
  lightBlips();
  if (!reduced.matches && blips.length) {
    setInterval(() => { active = (active + 1) % blips.length; lightBlips(); }, 2400);
  }

  // 4. the sweep runs 360 degrees over the 6 s clip, so the bearing comes from the clip clock
  let inView = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; }, { threshold: 0.05 })
      .observe(hero);
  }
  if (brgEl && video) {
    const loop = () => {
      if (inView && !document.hidden && !reduced.matches) {
        const t = video.currentTime || 0;
        const deg = Math.round((t / 6) * 360) % 360;
        brgEl.textContent = String(deg).padStart(3, '0');
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  // 4b. markers follow the clip's own dots: map frame fractions through the object-fit cover crop
  const FRAME = { w: 1280, h: 720 };
  const DOTS = [[0.40, 0.33], [0.307, 0.47], [0.571, 0.596]];
  const placeBlips = () => {
    const box = hero.getBoundingClientRect();
    const scale = Math.max(box.width / FRAME.w, box.height / FRAME.h);
    const offX = (FRAME.w * scale - box.width) / 2;
    const offY = (FRAME.h * scale - box.height) / 2;
    blips.forEach((b, i) => {
      const [fx, fy] = DOTS[i] || [0.5, 0.5];
      b.style.setProperty('--bx', `${((fx * FRAME.w * scale - offX) / box.width) * 100}%`);
      b.style.setProperty('--by', `${((fy * FRAME.h * scale - offY) / box.height) * 100}%`);
    });
  };
  placeBlips();
  window.addEventListener('resize', placeBlips, { passive: true });

  // 5. the clip carries a rubber duck; the tag names it once the hero has settled
  if (duck) setTimeout(() => duck.classList.add('on'), 2600);
}
