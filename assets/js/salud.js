/* Interacciones locales: no formularios, rastreadores ni almacenamiento de datos. */
(() => {
  'use strict';
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
  const checks = [...document.querySelectorAll('.checklist input[type="checkbox"]')];
  const status = document.querySelector('.checklist-status');
  const update = () => {
    if (!status) return;
    const total = checks.filter(input => input.checked).length;
    status.textContent = total === 0
      ? 'Puedes conversar conmigo aunque todavía no tengas todo.'
      : total === checks.length
        ? 'Tienes los 5 puntos a mano. Podemos revisar tus opciones juntos.'
        : `${total} de ${checks.length} puntos preparados. Podemos completar lo demás juntos.`;
  };
  checks.forEach(input => input.addEventListener('change', update));
  update();
  const menu = document.querySelector('.mobile-menu');
  if (menu) {
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.open = false; }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
    document.addEventListener('click', event => {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
  }
})();
