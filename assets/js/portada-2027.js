/* Portada: video de fondo (sin sonido, con pausa). */
(() => {
  'use strict';
  const portada = document.querySelector('.portada');
  const video = portada?.querySelector('video');
  const pausa = document.querySelector('[data-portada-pausa]');
  const calma = matchMedia('(prefers-reduced-motion: reduce)');
  if (video && video.dataset.src && !calma.matches && navigator.connection?.saveData !== true) {
    let detenido = false;
    const icono = () => {
      pausa.setAttribute('aria-label', video.paused ? 'Reproducir el video de fondo' : 'Pausar el video de fondo');
      pausa.innerHTML = video.paused
        ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>'
        : '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
    };
    const iniciar = () => {
      video.muted = true; video.src = video.dataset.src;
      video.play().catch(() => {});
    };
    video.addEventListener('playing', () => { portada.classList.add('is-playing'); pausa.hidden = false; icono(); });
    video.addEventListener('pause', icono);
    video.addEventListener('error', () => { portada.classList.remove('is-playing'); pausa.hidden = true; });
    pausa.addEventListener('click', () => { detenido = !video.paused; detenido ? video.pause() : video.play().catch(() => {}); });
    new IntersectionObserver(([e]) => { if (!video.src || detenido) return; e.isIntersecting ? video.play().catch(() => {}) : video.pause(); }).observe(portada);
    if (document.readyState === 'complete') iniciar(); else addEventListener('load', iniciar, {once:true});
  }
})();
