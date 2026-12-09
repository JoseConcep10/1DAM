// Práctica para Programación UT1 (teoría, pseudocódigo y diagramas de flujo).
// Usa la pantalla de examen del creador con una sola pregunta. Mientras dura, el examen que hubiera a medias
// se guarda en «antes» y vuelve a su sitio al comprobar o al salir; la práctica no cuenta para notas ni fallos.
(function () {
  'use strict';
  const X = window.__CEX;
  const TEO_T = { teoria: 'Teorema fundamental de la programación', condicionales: 'Las tres estructuras condicionales' };
  function lista() {
    const L = Object.keys(TEO_T).filter(k => k === 'teoria' || (CE.TEORIAS && CE.TEORIAS[k])).map(k => ({ id: 'teoria:' + k, tipo: 'Teoría', tema: '', txt: TEO_T[k] }));
    CE.BANK.forEach(e => L.push({ id: 'pseudo:' + e.id, tipo: 'Pseudocódigo', tema: '', txt: e.title }));
    CE.BANK.filter(e => !e.pseudoOnly).forEach(e => L.push({ id: 'dfd:' + e.id, tipo: 'Diagrama de flujo', tema: '', txt: e.title }));
    return L;
  }
  if (!X) { PX.registrar({ lista, abrir() {} }); return; }
  let ultimo = null, enRes = false;
  const esPr = () => !!(X.D.enCurso && X.D.enCurso.type === 'practica');
  function restaurar() { const D = X.D; if (esPr()) { D.enCurso = D.enCurso.antes || null; X.save(); } }
  function abrir(id, resp) {
    const D = X.D; restaurar();
    const i = id.indexOf(':'), mode = id.slice(0, i), exId = id.slice(i + 1);
    const b = mode === 'teoria' ? null : CE.BANK.find(e => e.id === exId);
    const variant = resp ? resp.variant : b && b.variants ? b.variants[Math.floor(Math.random() * b.variants.length)].key : null;
    D.enCurso = { id: 'pr' + Date.now(), type: 'practica', antes: D.enCurso, started: Date.now(), cur: 0,
      questions: [{ mode, exId, variant: variant || null, answer: resp ? resp.answer : mode === 'dfd' ? null : '' }] };
    enRes = false; X.save(); X.go('exam'); decorar();
  }
  function comprobar() {
    const D = X.D, ex = D.enCurso;
    ex.finished = Date.now();
    const items = ex.questions.map(q => X.gradeQuestion(q));
    ex.results = { items, nota: Math.round(items[0].pts * 500) / 100, aciertos: items.filter(x => x.ok).length, guardadas: 0, superadas: 0 };
    ultimo = { answer: JSON.parse(JSON.stringify(ex.questions[0].answer)), variant: ex.questions[0].variant };
    D.enCurso = ex.antes || null; delete ex.antes; X.save();
    X.setViewing(ex); enRes = true; X.go('results'); decorar();
  }
  const B = (a, t, cls) => '<button class="btn btn--sm' + (cls ? ' ' + cls : '') + '" type="button" ' + a + '><span>' + t + '</span></button>';
  function decorar() {
    if (!PX.activo) return;
    const cta = document.querySelector('[data-cta]');
    if (cta && !cta.querySelector('[data-px]')) {
      if (esPr()) cta.innerHTML = B('data-px="lista"', 'Ejercicios', 'btn--ghost') + B('data-px="otro"', 'Otro ejercicio') + B('data-px="solucion"', 'Ver la solución') + B('data-cmd="submit"', 'Comprobar', 'btn--primary');
      else if (enRes) cta.innerHTML = B('data-px="lista"', 'Ejercicios', 'btn--ghost') + B('data-px="repetir"', 'Intentar otra vez') + B('data-px="otro"', 'Otro ejercicio', 'btn--primary');
    }
    if (enRes) { const eb = document.querySelector('.rep-head .eyebrow'); if (eb && /^Examen/.test(eb.textContent)) eb.textContent = eb.textContent.replace(/^Examen/, 'Práctica'); }
    const pie = document.querySelector('.q-foot [data-cmd="submit"]');
    if (pie && esPr() && !pie.dataset.px1) { pie.dataset.px1 = '1'; pie.lastChild.textContent = 'Comprobar'; }
  }
  // «Entregar» en la práctica comprueba sin guardar nada; cualquier otro paso fuera de la práctica devuelve el examen a su sitio
  document.addEventListener('click', ev => {
    const b = ev.target.closest && ev.target.closest('[data-cmd]');
    if (!b || !PX.activo) return;
    const c = b.dataset.cmd;
    if (c === 'submit' && esPr()) { ev.preventDefault(); ev.stopPropagation(); comprobar(); return; }
    if (!/^(theme|palette|prev|next|goto:.*|rq:.*)$/.test(c)) { restaurar(); enRes = false; PX.activo = false; }
  }, true);
  addEventListener('pagehide', restaurar);
  PX.registrar({
    lista, abrir,
    // «Ver la solución» sin haber respondido: corrige lo que haya, y la corrección enseña la solución
    accion(a) { if (a === 'repetir') abrir(PX.id, ultimo); else if (a === 'solucion' && esPr()) comprobar(); },
    salir() { restaurar(); enRes = false; }
  });
  const raiz = document.getElementById('app');
  if (typeof MutationObserver === 'function' && raiz && raiz.nodeType === 1) new MutationObserver(decorar).observe(raiz, { childList: true, subtree: true });
  // Si se cerró la pestaña en plena práctica, el examen de antes vuelve a su sitio
  if (esPr()) { restaurar(); if (!PX.id) X.go('home'); }
  PX.arrancar();
})();
