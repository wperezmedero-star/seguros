/* Cita con día y hora, según el horario de atención. */
(() => {
  'use strict';
  const dia = document.querySelector('[data-cita-dia]'), hora = dia?.form.elements.horario;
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
