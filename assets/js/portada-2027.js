/* Portada: video de fondo (sin sonido, con pausa) y cita con día y hora. */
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

  const dia = document.getElementById('home-dia'), hora = document.getElementById('home-horario');
  const aviso = document.querySelector('[data-cita-aviso]');
  if (!dia || !hora) return;
  const base = 'Elige un día y una hora; William te confirma la cita. Lunes a viernes de 9 a. m. a 7 p. m. y sábados de 10 a. m. a 2 p. m.';
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const sumar = n => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
  dia.min = iso(sumar(1)); dia.max = iso(sumar(45));
  const avisar = (texto, alerta) => { aviso.textContent = texto; aviso.classList.toggle('es-alerta', Boolean(alerta)); };
  function horas() {
    hora.replaceChildren(new Option('Por acordar', 'por-acordar'));
    avisar(base);
    if (!dia.value) return;
    const d = new Date(dia.value + 'T12:00:00');
    if (d.getDay() === 0) { dia.value = ''; avisar('Los domingos no hay citas. Elige un día de lunes a sábado.', true); return; }
    const [desde, hasta] = d.getDay() === 6 ? [10, 14] : [9, 19];
    const nombreDia = d.toLocaleDateString('es-US', {weekday:'long', day:'numeric', month:'long'});
    hora.options[0].value = `${nombreDia} (${dia.value}), hora por acordar`;
    for (let h = desde; h < hasta; h++) {
      const texto = `${h > 12 ? h - 12 : h}:00 ${h < 12 ? 'a. m.' : 'p. m.'}`;
      hora.add(new Option(texto, `${nombreDia} (${dia.value}), ${texto}`));
    }
    avisar(`Elegiste el ${nombreDia}. William te confirma la cita.`);
  }
  dia.addEventListener('change', horas);
  dia.form.addEventListener('reset', () => setTimeout(horas));
  horas();
})();
