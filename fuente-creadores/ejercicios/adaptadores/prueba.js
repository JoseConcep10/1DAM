// Práctica para los creadores tipo test (DJK, ITK, SSF y los dos de ETS).
// Las preguntas tipo test van por temas, una a una; desarrollo, multiselección y enlazar, sueltas.
(function () {
  'use strict';
  const ETS = typeof htmlPregunta === 'function';
  const hayCasos = BANK.some(q => q.n === 'caso');
  const tipoTest = q => q.n === 'caso' ? 'Preguntas de caso' : hayCasos ? 'Preguntas de teoría' : 'Test por temas';
  const nombreDev = typeof DEV !== 'undefined' && DEV.tipo ? DEV.tipo : 'Desarrollo';
  const MUL = typeof MULTI !== 'undefined' ? MULTI : [], ENL = typeof ENLAZAR !== 'undefined' ? ENLAZAR : [], DES = typeof DESARROLLO !== 'undefined' ? DESARROLLO : [];
  function grupos() {
    const m = new Map();
    BANK.forEach(q => { const k = tipoTest(q) + '|' + q.t; if (!m.has(k)) m.set(k, { tipo: tipoTest(q), t: q.t, qs: [] }); m.get(k).qs.push(q); });
    return [...m.values()];
  }
  function lista() {
    const L = grupos().map((g, k) => ({ id: 't-' + k, tipo: g.tipo, tema: '', txt: g.t, n: g.qs.length }));
    MUL.forEach((q, i) => L.push({ id: 'm-' + i, tipo: 'Multiselección', tema: q.t, txt: q.q }));
    ENL.forEach((q, i) => L.push({ id: 'e-' + i, tipo: 'Enlazar', tema: q.t, txt: q.q }));
    DES.forEach((d, i) => L.push({ id: 'd-' + i, tipo: nombreDev, tema: d.t, txt: d.q }));
    return L;
  }
  const nuevo = (tipo, q) => tipo === 'multi' ? { tipo, q, opts: shuffle(q.o.map((text, k) => ({ text, ok: q.c.includes(k) }))), resp: [] }
    : tipo === 'enl' ? { tipo, q, dest: shuffle(q.pares.map((_, k) => k)), resp: q.pares.map(() => null) }
    : tipo === 'dev' ? { tipo, d: q, texto: '', marcadas: new Set() }
    : { tipo: 'test', q, opts: shuffle(q.o.map((text, k) => ({ text, ok: k === 0 }))), resp: null, prev: 0 };
  const hecha = x => x.tipo === 'multi' ? x.resp.length > 0 : x.tipo === 'enl' ? x.resp.some(v => v !== null) : x.tipo === 'dev' ? x.texto.trim() !== '' : x.resp !== null;
  const acierto = x => x.resp !== null && x.opts[x.resp].ok;
  const pintarItem = (x, c) => ETS ? htmlPregunta(x, 0, c) : x.tipo === 'multi' ? htmlMulti(x, 0, c) : x.tipo === 'enl' ? htmlEnl(x, 0, c) : x.tipo === 'dev' ? htmlDev(x, 0, c) : htmlTest(x, 0, c);
  let S = null;   // { id, serie, g, qs, k, bien, c, fin, tipo, tema }
  const poner = x => { examen = { modo: 'practica', corregido: false, guardado: false, penal: false, items: [x], fallosInfo: { nuevas: 0, superadas: 0, quedan: 0 } }; };

  function abrir(id) {
    const [t, n] = id.split('-'), i = +n;
    if (t === 't') {
      const g = grupos()[i];
      S = { id, serie: true, g, qs: shuffle(g.qs), k: 0, bien: 0, c: false, fin: false, tipo: g.tipo, tema: g.t };
      poner(nuevo('test', S.qs[0]));
    } else {
      const src = { m: ['multi', MUL], e: ['enl', ENL], d: ['dev', DES] }[t];
      const q = src[1][i];
      S = { id, serie: false, q, clase: src[0], c: false, tipo: t === 'd' ? nombreDev : t === 'm' ? 'Multiselección' : 'Enlazar', tema: q.t };
      poner(nuevo(src[0], q));
    }
    pintar();
  }
  function pintar() {
    const x = examen.items[0];
    let cuerpo, barra = '';
    if (S.serie && S.fin) {
      cuerpo = '<section class="card card--accent px-fin"><h2>Tema terminado</h2><p class="sub">Has acertado <b>' + S.bien + '</b> de ' + S.qs.length + ' preguntas de «' + esc(S.tema) + '».</p>' +
        '<div class="fila"><button class="btn btn--primary" type="button" data-px="repetir">Repetir el tema</button><button class="btn" type="button" data-px="otro">Otro tema</button><button class="btn btn--ghost" type="button" data-px="lista">Lista de ejercicios</button></div></section>';
    } else {
      cuerpo = PX.etiqueta(pintarItem(x, S.c), S.serie ? 'Pregunta ' + (S.k + 1) + ' de ' + S.qs.length : S.tipo) +
        (x.tipo === 'dev' && S.c ? '<div id="cab" hidden></div>' : '');
      barra = S.serie ? PX.barra(S.c, S.c ? [['siguiente', S.k + 1 < S.qs.length ? 'Siguiente pregunta' : 'Ver cómo te ha ido', true]] : null, 'Otro tema') : PX.barra(S.c);
    }
    mount(PX.cab(S.tipo, S.tema, S.serie && !S.fin ? '<span class="progreso">' + S.bien + ' bien</span>' : '') + '<main class="examen-page fade-in px-page">' + cuerpo + '</main>' + barra);
    document.title = 'Práctica · ' + S.tema + ' · ' + (typeof ASIG !== 'undefined' ? ASIG : (PX.asigNombre = PX.asigNombre || document.title.split(' · ').pop()));
  }
  function comprobar(forzar) {
    const x = examen.items[0];
    if (!forzar && !hecha(x)) { PX.msg(x.tipo === 'dev' ? 'Escribe tu respuesta o pulsa «Ver la solución».' : 'Responde primero o pulsa «Ver la solución».'); return; }
    S.c = true;
    if (S.serie && acierto(x)) S.bien++;
    pintar();
    const a = document.querySelector('.px-page .q'); if (a && a.scrollIntoView) a.scrollIntoView({ block: 'start' });
  }
  PX.registrar({
    lista, abrir,
    accion(a) {
      if (a === 'comprobar') return comprobar(false);
      if (a === 'solucion') return comprobar(true);
      if (a === 'siguiente') { S.k++; S.c = false; if (S.k >= S.qs.length) S.fin = true; else poner(nuevo('test', S.qs[S.k])); return pintar(); }
      if (a === 'repetir') { if (S.serie) return abrir(S.id); S.c = false; const x = examen.items[0]; if (x.tipo === 'dev') x.marcadas = new Set(); else poner(nuevo(S.clase, S.q)); return pintar(); }
    },
    // Las ideas del desarrollo las marca el alumno al comprobar
    cambio(ev) {
      const t = ev.target, x = examen && examen.items && examen.items[0];
      if (!t.dataset || !t.dataset.idea || !x || x.tipo !== 'dev') return false;
      const k = +t.dataset.idea.split(':')[1];
      t.checked ? x.marcadas.add(k) : x.marcadas.delete(k);
      const el = document.getElementById('pd0');
      if (el) el.textContent = fmt(puntosDev(x)) + el.textContent.slice(el.textContent.indexOf(' de '));
      return true;
    },
    salir() { examen = null; }
  });
  PX.arrancar();
})();
