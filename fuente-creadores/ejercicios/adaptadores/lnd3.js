// Práctica para LND UT3: las expresiones XPath van por XML, una a una; las hojas XSLT y la teoría, sueltas.
(function () {
  'use strict';
  const T = { x: 'Escribe la expresión XPath', r: 'Corrige la expresión XPath', h: 'Completa la hoja XSLT', s: 'Escribe la hoja XSLT', c: 'Preguntas cortas' };
  function lista() {
    const L = [];
    DATOS.forEach((ds, d) => L.push({ id: 'x-' + d, tipo: T.x, tema: '', txt: 'Con ' + ds.archivo, n: ds.xpath.length }));
    DATOS.forEach((ds, d) => L.push({ id: 'r-' + d, tipo: T.r, tema: '', txt: 'Con ' + ds.archivo, n: ds.errores.length }));
    DATOS.forEach((ds, d) => ds.huecos.forEach((h, i) => L.push({ id: 'h-' + d + '-' + i, tipo: T.h, tema: ds.tema, txt: h.enun })));
    DATOS.forEach((ds, d) => ds.hojas.forEach((h, i) => L.push({ id: 's-' + d + '-' + i, tipo: T.s, tema: ds.tema, txt: h.enun })));
    TEORIA.forEach((q, i) => L.push({ id: 'c-' + i, tipo: T.c, tema: '', txt: q.q }));
    return L;
  }
  let S = null;   // { id, t, ds, qs, k, bien, c, fin }
  function base(ds) {
    return { corregido: false, guardado: false, ds, ej1: [], ej2: [], ej3: { d: ds.huecos[0], resp: Array(N_HUECOS).fill(''), ok: [] }, ej4: { d: ds.hojas[0], texto: '', r: { total: 0, crit: [] } }, ej5: [] };
  }
  function abrir(id) {
    const [t, a, b] = id.split('-');
    const ds = t === 'c' ? DATOS[0] : DATOS[+a];
    examen = base(ds);
    S = { id, t, ds, c: false, fin: false, k: 0, bien: 0 };
    if (t === 'x' || t === 'r') { S.qs = shuffle(t === 'x' ? ds.xpath : ds.errores); ponerXp(); }
    else if (t === 'h') examen.ej3.d = ds.huecos[+b];
    else if (t === 's') examen.ej4.d = ds.hojas[+b];
    else examen.ej5 = [nueva(TEORIA[+a])];
    pintar();
  }
  function ponerXp() { examen[S.t === 'x' ? 'ej1' : 'ej2'] = [{ d: S.qs[S.k], resp: '' }]; }
  const idx = () => ({ x: 0, r: 1, h: 2, s: 3, c: 4 })[S.t];
  const serie = () => S.t === 'x' || S.t === 'r';
  function pintar() {
    let cuerpo, barra = '';
    if (serie() && S.fin) {
      cuerpo = '<section class="card card--accent px-fin"><h2>Serie terminada</h2><p class="sub">Has acertado <b>' + S.bien + '</b> de ' + S.qs.length + ' expresiones con ' + esc(S.ds.archivo) + '.</p>' +
        '<div class="fila"><button class="btn btn--primary" type="button" data-px="repetir">Repetir la serie</button><button class="btn" type="button" data-px="otro">Otra serie</button><button class="btn btn--ghost" type="button" data-px="lista">Lista de ejercicios</button></div></section>';
    } else {
      cuerpo = PX.etiqueta(EJS[idx()](S.c), serie() ? 'Expresión ' + (S.k + 1) + ' de ' + S.qs.length : T[S.t]);
      barra = serie() ? PX.barra(S.c, S.c ? [['siguiente', S.k + 1 < S.qs.length ? 'Siguiente expresión' : 'Ver cómo te ha ido', true]] : null, 'Otra serie') : PX.barra(S.c);
    }
    mount(PX.cab(T[S.t], S.t === 'c' ? '' : S.ds.tema, serie() && !S.fin ? '<span class="progreso">' + S.bien + ' bien</span>' : '') + '<main class="examen-page fade-in px-page">' + cuerpo + '</main>' + barra);
    document.title = 'Práctica · ' + T[S.t] + ' · ' + ASIG;
  }
  function respondido() {
    const e = examen;
    return serie() ? (S.t === 'x' ? e.ej1 : e.ej2)[0].resp.trim() : S.t === 'h' ? e.ej3.resp.some(r => r.trim()) : S.t === 's' ? e.ej4.texto.trim() : e.ej5[0].texto.trim();
  }
  function comprobar(forzar) {
    if (!forzar && !respondido()) { PX.msg('Haz el ejercicio o pulsa «Ver la solución».'); return; }
    const e = examen, ds = e.ds;
    if (serie()) { const x = (S.t === 'x' ? e.ej1 : e.ej2)[0]; x.r = compararXPath(ds, x.resp, x.d.ok); if (x.r.ok) S.bien++; }
    else if (S.t === 'h') e.ej3.ok = e.ej3.d.huecos.map((h, i) => huecoBien(ds, e.ej3.d, i, e.ej3.resp[i]));
    else if (S.t === 's') e.ej4.r = corregirHoja(ds, e.ej4.d, e.ej4.texto);
    S.c = true; pintar();
  }
  PX.registrar({
    lista, abrir,
    accion(a) {
      if (a === 'comprobar') return comprobar(false);
      if (a === 'solucion') return comprobar(true);
      if (a === 'siguiente') { S.k++; S.c = false; if (S.k >= S.qs.length) S.fin = true; else ponerXp(); return pintar(); }
      if (a === 'repetir') {
        if (serie()) return abrir(S.id);
        S.c = false; if (S.t === 'c') examen.ej5[0].marcadas = new Set(); return pintar();
      }
    },
    cambio(ev) {
      const t = ev.target, d = t.dataset || {};
      if (!S || !S.c || !d.idea) return false;
      const k = +d.idea.split(':')[1], x = examen.ej5[0], max = P_EJ / N_CORTAS;
      t.checked ? x.marcadas.add(k) : x.marcadas.delete(k);
      const el = document.getElementById('pi-ej5-0'); if (el) el.textContent = fmt(pIdeas(x, max)) + ' de ' + fmtc(max) + ' puntos';
      return true;
    },
    salir() { examen = null; }
  });
  PX.arrancar();
})();
