// Práctica para LND UT1–UT2: uno de los cinco ejercicios del examen, suelto, con su corrección.
(function () {
  'use strict';
  const TIPOS = ['HTML y XML', 'Encuentra los fallos', 'Valida o no valida', 'Completa la DTD', 'Preguntas cortas'];
  const BANCOS = [EJ1, EJ2, EJ3, EJ4, EJ5];
  function lista() {
    return BANCOS.flatMap((B, k) => B.map((d, i) => ({ id: (k + 1) + '-' + i, tipo: TIPOS[k], tema: k === 4 ? d.t || '' : '', txt: k === 0 || k === 4 ? d.q : 'XML de ' + d.tema.toLowerCase() })));
  }
  let S = null;   // { id, k, c }
  function abrir(id) {
    const [a, b] = id.split('-'), k = +a - 1, d = BANCOS[k][+b];
    const base = {
      corregido: false, guardado: false,
      ej1: nueva(EJ1[0]),
      ej2: { d: EJ2[0], lineas: new Map(), ok: new Set() },
      ej3: { d: EJ3[0], orden: shuffle([0, 1, 2, 3]), resp: [null, null, null, null], porque: ['', '', '', ''], ok: new Set() },
      ej4: { d: EJ4[0], resp: ['', '', '', '', ''] },
      ej5: [nueva(EJ5[0])]
    };
    if (k === 0) base.ej1 = nueva(d); else if (k === 1) base.ej2.d = d; else if (k === 2) base.ej3.d = d; else if (k === 3) base.ej4.d = d; else base.ej5 = [nueva(d)];
    examen = base;
    S = { id, k, c: false };
    pintar();
  }
  const respondido = () => [() => examen.ej1.texto.trim(), () => examen.ej2.lineas.size, () => examen.ej3.resp.some(r => r !== null), () => examen.ej4.resp.some(r => r.trim()), () => examen.ej5[0].texto.trim()][S.k]();
  function pintar() {
    mount(PX.cab(TIPOS[S.k], S.k === 4 ? examen.ej5[0].d.t : '') + '<main class="examen-page fade-in px-page">' + PX.etiqueta(EJS[S.k](S.c), TIPOS[S.k]) + '</main>' + PX.barra(S.c));
    document.title = 'Práctica · ' + TIPOS[S.k] + ' · ' + ASIG;
  }
  PX.registrar({
    lista, abrir,
    accion(a) {
      if (a === 'comprobar' || a === 'solucion') {
        if (a === 'comprobar' && !respondido()) { PX.msg('Haz el ejercicio o pulsa «Ver la solución».'); return; }
        S.c = true; pintar(); return;
      }
      if (a === 'repetir') { abrir(S.id); }
    },
    // Al comprobar, el alumno marca las ideas que puso y si sus arreglos o explicaciones coinciden
    cambio(ev) {
      const t = ev.target, d = t.dataset || {};
      if (!S || !S.c) return false;
      if (d.idea) {
        const [id, k] = d.idea.split(':'), x = id === 'ej1' ? examen.ej1 : examen.ej5[+id.split('-')[1]], max = id === 'ej1' ? P_EJ : P_EJ / N_CORTAS;
        t.checked ? x.marcadas.add(+k) : x.marcadas.delete(+k);
        const el = document.getElementById('pi-' + id); if (el) el.textContent = fmt(pIdeas(x, max)) + ' de ' + fmtc(max) + ' puntos';
        return true;
      }
      if (d.arreglo) { t.checked ? examen.ej2.ok.add(+d.arreglo) : examen.ej2.ok.delete(+d.arreglo); return true; }
      if (d.porque) { t.checked ? examen.ej3.ok.add(+d.porque) : examen.ej3.ok.delete(+d.porque); return true; }
      return false;
    },
    salir() { examen = null; }
  });
  PX.arrancar();
})();
