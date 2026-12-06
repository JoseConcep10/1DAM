// Práctica para BAE UT5: un diagrama E/R, un paso a tablas o una normalización suelta.
// Se puede comprobar varias veces y seguir editando. No toca el examen guardado (EX).
(function () {
  'use strict';
  const nombreNorm = b => b.titulo || b.tabla;
  function lista() {
    return BANCO_ER.map(b => ({ id: 'er-' + b.id, tipo: TIPO.er.t, tema: '', txt: b.titulo }))
      .concat(BANCO_ER.map(b => ({ id: 'rel-' + b.id, tipo: TIPO.rel.t, tema: '', txt: b.titulo })))
      .concat(BANCO_NORM.map(b => ({ id: 'norm-' + b.id, tipo: TIPO.norm.t, tema: '', txt: 'Tabla ' + nombreNorm(b) })));
  }
  let S = null;   // { e, b, fb }
  function abrir(id) {
    const i = id.indexOf('-'), tipo = id.slice(0, i), ref = id.slice(i + 1);
    const e = { tipo, ref, resp: tipo === 'er' ? { entities: [], rels: [], hier: [] } : tipo === 'rel' ? '' : { clave: '', fn: '', tablas: '' } };
    S = { e, b: banco(e), fb: '' };
    pintar();
  }
  function pintar() {
    const { e, b } = S;
    refrescar = pintar;
    const root = mount(PX.cab(TIPO[e.tipo].t, '') + '<main class="examen-page ancho fade-in px-page">' +
      '<article class="q" id="ej"><div class="meta"><span class="n">' + TIPO[e.tipo].t + '</span><span>1,25 puntos en el examen</span></div>' +
      '<h3>' + esc(b.titulo || b.tabla) + '</h3><p class="pide">' + TIPO[e.tipo].pide + (e.tipo === 'norm' ? ' Llega hasta <b>' + (b.objetivo || '3FN') + '</b>.' : '') + '</p>' +
      '<div id="cuerpo"></div><div id="fb">' + S.fb + '</div></article></main>' + PX.barra(false));
    enlaces(root);
    root.querySelectorAll('[data-ir="inicio"]').forEach(a => { a.onclick = ev => { ev.preventDefault(); PX.activo = false; refrescar = inicio; inicio(); }; });
    const cuerpo = root.querySelector('#cuerpo');
    if (e.tipo === 'er') cuerpoER(cuerpo, e, b); else if (e.tipo === 'rel') cuerpoRel(cuerpo, e, b); else cuerpoNorm(cuerpo, e, b);
    document.title = 'Práctica · ' + TIPO[e.tipo].t + ' · Bases de datos';
  }
  function verFb() { const fb = document.getElementById('fb'); fb.innerHTML = S.fb; fb.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  PX.registrar({
    lista, abrir,
    accion(a) {
      if (a === 'comprobar') {
        if (!respondido(S.e)) { PX.msg('Haz el ejercicio o pulsa «Ver la solución».'); return; }
        PX.msg(''); S.fb = bloqueCorreccion(S.e, corregir(S.e), true); return verFb();
      }
      if (a === 'solucion') { S.fb = solucion(S.e); return verFb(); }
    },
    salir() { refrescar = inicio; }
  });
  PX.arrancar();
})();
