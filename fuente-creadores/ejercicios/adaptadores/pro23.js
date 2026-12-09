// Práctica para Programación UT2 y UT3: el creador ya trae su modo práctica (editor, pruebas, nota y solución).
// Aquí solo se abre el ejercicio pedido y se añaden «Ejercicios» y «Otro ejercicio» a su barra.
(function () {
  'use strict';
  function lista() { return CE.BANK.map(q => ({ id: q.id, tipo: (CE.TEMAS[q.tema] || {}).nombre || q.tema, tema: '', txt: q.title })); }
  function decorar() {
    if (!PX.activo) return;
    const corr = document.querySelector('.top [data-act="grade"]');
    if (!corr || corr.parentNode.querySelector('[data-px]')) return;
    corr.insertAdjacentHTML('beforebegin', '<button class="btn btn--ghost" type="button" data-px="lista">Ejercicios</button><button class="btn" type="button" data-px="otro">Otro ejercicio</button>');
  }
  PX.registrar({
    lista,
    abrir(id) { CE.app.go('practice', id); decorar(); }
  });
  const raiz = document.getElementById('app');
  if (typeof MutationObserver === 'function' && raiz && raiz.nodeType === 1) new MutationObserver(decorar).observe(raiz, { childList: true });
  PX.arrancar();
})();
