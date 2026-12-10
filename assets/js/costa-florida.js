(() => {
  'use strict';
  const section = document.getElementById('alcance');
  const video = section?.querySelector('[data-coast-video]');
  if (!video || !('IntersectionObserver' in window)) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 760px)');
  const effectsAllowed = () => !reduced.matches && navigator.connection?.saveData !== true;
  let inView = false;
  let ready = false;
  let finished = false;
  let audioTried = false;
  let atmosphere;

  const stop = () => {
    video.pause();
    atmosphere?.pause();
    delete section.dataset.coast;
  };
  const finish = () => {
    finished = true;
    stop();
  };
  video.addEventListener('playing', () => {
    if (!inView || document.hidden || !effectsAllowed()) { stop(); return; }
    section.dataset.coast = 'playing';
    if (audioTried) return;
    audioTried = true;
    // If sound is blocked, the animation still plays silently.
    atmosphere = new Audio('assets/media/florida-ambiente-v1.m4a');
    atmosphere.volume = 0.5;
    atmosphere.play().catch(() => {});
  });
  video.addEventListener('ended', finish);
  video.addEventListener('error', finish);

  const show = () => {
    if (!inView || finished || document.hidden || !effectsAllowed()) return;
    if (!ready) {
      ready = true;
      video.muted = true;
      video.playsInline = true;
      video.src = mobile.matches
        ? 'assets/media/florida-costa-movil-v1.mp4'
        : 'assets/media/florida-costa-v1.mp4';
    }
    video.play().catch((error) => { if (error?.name !== 'AbortError') finish(); });
  };
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting && entry.intersectionRatio >= 0.30;
    if (inView) show();
    else stop();
  }, { threshold: [0, 0.30] });
  observer.observe(section);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else show(); });
  reduced.addEventListener?.('change', () => { if (reduced.matches) stop(); else show(); });
})();
