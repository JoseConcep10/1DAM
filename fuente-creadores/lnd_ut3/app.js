// Creador de examen · Lenguajes de marcas y sistemas de gestión de información (LND), UT3.
// Examen práctico sobre un mismo XML: 5 ejercicios de 2 puntos.
//   1. Cinco expresiones XPath (0,4 cada una, automático).
//   2. Cuatro expresiones XPath con un error típico: corregirlas (0,5 cada una, automático).
//   3. Una hoja XSLT con 5 huecos (0,4 cada uno, automático: se ejecuta la hoja con tu hueco).
//   4. Una hoja XSLT entera que hace una tabla HTML (automático, por partes).
//   5. Tres preguntas cortas de teoría (se corrigen marcando ideas).
// Las respuestas de 1 a 4 tienen que dar lo mismo que la buena con el XML del examen y con otros datos.
'use strict';
const app = document.getElementById('app');
const ASIG = 'Lenguajes de Marcas';
const P_EJ = 2, N_XP = 5, N_ERR = 4, N_HUECOS = 5, N_CORTAS = 3;
const P_XP = P_EJ / N_XP, P_ERR = P_EJ / N_ERR, P_HUECO = P_EJ / N_HUECOS;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = n => (Math.round(n * 100) / 100).toFixed(2).replace('.', ',');
const fmtc = n => fmt(n).replace(/,?0+$/, '') || '0';
const pl = (n, uno, varios) => n + ' ' + (n === 1 ? uno : varios);

// ---------- almacenamiento ----------
const K = s => CONFIG.id + '_' + s;
const MEM = {};
function store(k, v) {
  try {
    if (v === undefined) { const r = localStorage.getItem(k); return r === null ? (MEM[k] ?? null) : JSON.parse(r); }
    MEM[k] = v; localStorage.setItem(k, JSON.stringify(v));
  } catch (e) { if (v === undefined) return MEM[k] ?? null; MEM[k] = v; }
}
const seenMap = () => store(K('seen')) || {};
const historial = () => store(K('hist')) || [];
let tema = (new URLSearchParams(location.search).get('tema') === 'dark' ? 'dark' : 'light');

// Clave estable de cada elemento del banco (para rotar lo menos visto) y los XML ya leídos
DATOS.forEach(d => {
  d._k = 'xml:' + d.tema;
  d.doc = leerXML(d.xml, d.archivo + ' no está bien formado'); d.doc2 = leerXML(d.xml2, d.archivo + ' no está bien formado');
  d.xpath.forEach((x, i) => x._k = 'xp:' + d.tema + ':' + i);
  d.errores.forEach((x, i) => x._k = 'er:' + d.tema + ':' + i);
  d.huecos.forEach((x, i) => x._k = 'hu:' + d.tema + ':' + i);
  d.hojas.forEach((x, i) => x._k = 'ho:' + d.tema + ':' + i);
});
TEORIA.forEach((x, i) => x._k = 'te:' + i + ':' + x.q);

const IC = {
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4l13 8-13 8z"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg>'
};
const LOCKUP = '<a class="c-lockup" href="#" data-ir="inicio" aria-label="Inicio"><svg class="c-rotulo" viewBox="0 0 745 126" role="img" aria-label="CONCEP"><use href="#concep-rotulo"/></svg><svg class="c-sim" viewBox="0 0 200 200" aria-hidden="true"><use href="#concep-simbolo"/></svg></a>';
const NOMBRE = 'Creador de examen ' + CONFIG.unidades;

function mount(html) {
  document.body.classList.toggle('claro', tema === 'light');
  const root = document.createElement('div');
  root.className = tema === 'light' ? 'concep' : 'concep-dark';
  root.innerHTML = html;
  app.replaceChildren(root);
  window.scrollTo(0, 0);
}
function topBar(centro, derecha) {
  return '<header class="top">' + LOCKUP + '<span class="sep" aria-hidden="true"></span>' + centro + '<div class="grow"></div><div class="acc">' + (derecha || '') +
    '<button class="btn btn--ghost icon-btn" data-tema title="Cambiar tema" aria-label="Cambiar tema claro u oscuro">' + (tema === 'light' ? IC.moon : IC.sun) + '</button></div></header>';
}
const MODULO = '<div class="modulo"><b>' + ASIG + '</b><span>' + NOMBRE + '</span></div>';
const bloque = (fich, texto) => '<div class="codigo">' + (fich ? '<div class="fich">' + esc(fich) + '</div>' : '') + '<pre>' + esc(texto) + '</pre></div>';
const verXml = () => '<details class="ver-xml"><summary>Ver ' + esc(examen.ds.archivo) + '</summary>' + bloque(examen.ds.archivo, examen.ds.xml) + '</details>';
const salida = (titulo, html) => '<p class="salida-t">' + titulo + '</p><iframe class="salida" sandbox="" title="' + esc(titulo) + '" srcdoc="' + esc(html) + '"></iframe>';

// ---------- inicio ----------
const DESCR = [
  ['1', 'Cinco expresiones XPath sobre el XML del examen.'],
  ['2', 'Cuatro expresiones XPath con un error típico: corrígelas.'],
  ['3', 'Una hoja XSLT con 5 huecos: complétala para que salga la tabla pedida.'],
  ['4', 'Una hoja XSLT entera que convierte el XML en una tabla HTML.'],
  ['5', 'Tres preguntas cortas de teoría.']
];
function vistaInicio() {
  const h = historial();
  const media = h.length ? h.reduce((s, x) => s + x, 0) / h.length : null;
  const total = DATOS.reduce((s, d) => s + d.xpath.length + d.errores.length + d.huecos.length + d.hojas.length, 0) + TEORIA.length;
  mount(topBar(MODULO) +
    '<main class="page fade-in"><section class="hero"><div class="halo" aria-hidden="true"></div><div><span class="eyebrow">Concep · ' + ASIG + ' · ' + esc(CONFIG.unidades) + '</span>' +
    '<h1>' + esc(NOMBRE) + '</h1><p>' + esc(CONFIG.titulo) + '. Cinco ejercicios de 2 puntos sobre un mismo XML, como en el examen práctico. Las expresiones y las hojas se ejecutan aquí mismo y se corrigen solas; la teoría la comparas tú con la solución.</p></div>' +
    '<div class="hero-stats"><div class="stat"><div class="v">' + total + '</div><div class="l">Ejercicios en el banco</div></div><div class="stat"><div class="v">' + h.length + '</div><div class="l">' + (h.length === 1 ? 'Examen' : 'Exámenes') + '</div></div><div class="stat"><div class="v">' + (media === null ? '—' : fmt(media)) + '</div><div class="l">Nota media</div></div></div></section>' +
    '<div class="grid2">' +
    '<section class="card card--accent" aria-labelledby="h-nuevo"><h2 id="h-nuevo">Nuevo examen</h2><p class="sub">Cada examen sale con otro XML y otras versiones de los ejercicios, primero las que menos has visto.</p>' +
    '<ul class="reglas"><li>5 ejercicios de 2 puntos: nota sobre 10.</li><li>Puedes probar cada expresión y cada hoja antes de entregar, como en el ordenador del examen.</li><li>Para que una respuesta cuente tiene que dar lo mismo que la buena también con otros datos, no solo con los de la pantalla.</li><li>La teoría la corriges tú marcando las ideas de la solución.</li></ul>' +
    '<div class="fila"><button class="btn btn--primary btn--lg" data-empezar>' + IC.play + 'Empezar examen</button></div>' +
    (h.length ? '<div class="hist"><span>Últimos intentos</span>' + h.slice(-8).map(x => '<span class="nota-chip ' + (x >= 5 ? 'ap' : 'su') + '">' + fmt(x) + '</span>').join('') + '</div>' : '') +
    '</section>' +
    '<section class="card" aria-labelledby="h-como"><h2 id="h-como">Cómo es el examen</h2><p class="sub">Un XML (hospital, instituto, biblioteca o tienda) y cinco ejercicios sobre él.</p>' +
    '<ol class="lista-ej">' + DESCR.map(([n, t]) => '<li><span class="n">' + n + '</span><span>' + esc(t) + '</span><span class="p">2 p</span></li>').join('') + '</ol></section>' +
    '</div></main>');
  document.title = NOMBRE + ' · ' + ASIG;
}

// ---------- examen ----------
let examen = null;
function porVistas(pool) { const seen = seenMap(); return shuffle(pool).sort((a, b) => (seen[a._k] || 0) - (seen[b._k] || 0)); }
const enOrden = (pool, n) => porVistas(pool).slice(0, n).sort((a, b) => pool.indexOf(a) - pool.indexOf(b));
const nueva = d => ({ d, texto: '', marcadas: new Set() });
function empezar() {
  const ds = porVistas(DATOS)[0];
  examen = {
    corregido: false, guardado: false, ds,
    ej1: enOrden(ds.xpath, N_XP).map(d => ({ d, resp: '' })),
    ej2: enOrden(ds.errores, N_ERR).map(d => ({ d, resp: '' })),
    ej3: { d: porVistas(ds.huecos)[0], resp: Array(N_HUECOS).fill('') },
    ej4: { d: porVistas(ds.hojas)[0], texto: '' },
    ej5: porVistas(TEORIA).slice(0, N_CORTAS).map(nueva)
  };
  vistaExamen();
}
const hecho = [
  () => examen.ej1.every(x => x.resp.trim() !== ''),
  () => examen.ej2.every(x => x.resp.trim() !== ''),
  () => examen.ej3.resp.every(r => r.trim() !== ''),
  () => examen.ej4.texto.trim() !== '',
  () => examen.ej5.every(x => x.texto.trim() !== '')
];

// ----- corrección automática -----
const rellenar = (xsl, vals) => xsl.replace(/__(\d)__/g, (_, n) => vals[+n - 1]);
const normHueco = s => limpiaComillas(s).replace(/\s+/g, '').replace(/&gt;/g, '>');
const CANON = new Map();   // salida buena de cada hoja con cada XML
function canonBueno(d, doc, xsl) {
  const k = xsl + '\u0002' + (doc === d.doc ? 1 : 2);
  if (!CANON.has(k)) CANON.set(k, canon(transformar(doc, xsl)));
  return CANON.get(k);
}
function huecoBien(ds, h, i, resp) {
  const r = resp.trim();
  if (!r) return false;
  if (h.huecos[i].ok.some(o => normHueco(o) === normHueco(r))) return true;
  const buenas = h.huecos.map(x => x.ok[0]), bien = rellenar(h.xsl, buenas), tuya = rellenar(h.xsl, buenas.map((b, j) => j === i ? r : b));
  try { return [ds.doc, ds.doc2].every(doc => canon(transformar(doc, tuya)) === canonBueno(ds, doc, bien)); }
  catch (e) { return false; }
}
function compararXPath(ds, resp, ok) {
  const tuyo = probarXPath(resp, ds.doc), bueno = probarXPath(ok, ds.doc);
  const pantalla = !!resp.trim() && mismoResultado(tuyo, bueno);
  const otros = pantalla && mismoResultado(probarXPath(resp, ds.doc2), probarXPath(ok, ds.doc2));
  return { tuyo, bueno, ok: otros, soloPantalla: pantalla && !otros };
}
const filasDe = (a, cabRef) => {
  const [f0, ...resto] = a.filas;
  if (f0 && (f0.th || f0.celdas.join('|') === cabRef)) return { cab: f0.celdas.join('|'), datos: resto.map(f => f.celdas.join('|')) };
  return { cab: '', datos: a.filas.map(f => f.celdas.join('|')) };
};
function corregirHoja(ds, h, texto) {
  const ref = [ds.doc, ds.doc2].map(doc => analizar(transformar(doc, h.xsl)));
  const cabRef = ref[0].filas[0].celdas.join('|');
  const R1 = filasDe(ref[0], cabRef), R2 = filasDe(ref[1], cabRef);
  let a1 = null, a2 = null, error = null, html = null;
  if (!texto.trim()) error = 'No has escrito la hoja.';
  else {
    try { const caja = transformar(ds.doc, texto); html = pagina(caja); a1 = analizar(caja); } catch (e) { error = e.message; }
    if (a1) { try { a2 = analizar(transformar(ds.doc2, texto)); } catch (e) { a2 = null; } }
  }
  const A1 = a1 ? filasDe(a1, cabRef) : { cab: '', datos: [] };
  const usadas = new Set();
  let bien = 0;
  for (const f of R1.datos) { const k = A1.datos.findIndex((g, j) => !usadas.has(j) && g === f); if (k >= 0) { usadas.add(k); bien++; } }
  const n = Math.max(R1.datos.length, A1.datos.length);
  const igual = (A, B) => A.length === B.length && A.every((f, i) => f === B[i]);
  const orden = igual(A1.datos, R1.datos);
  const parrafo = !!a1 && a1.parrafos.includes(ref[0].parrafos[0]);
  const otros = !!a2 && igual(filasDe(a2, cabRef).datos, R2.datos) && a2.parrafos.includes(ref[1].parrafos[0]);
  const sobran = A1.datos.length - bien;
  const crit = [
    { t: 'La hoja está bien formada y hace una tabla', max: 0.4, p: a1 && a1.tabla ? 0.4 : 0 },
    { t: 'La cabecera de la tabla', max: 0.2, p: a1 && A1.cab === R1.cab ? 0.2 : 0 },
    { t: 'Las filas: ' + bien + ' de ' + R1.datos.length + ' bien' + (sobran > 0 ? ' y ' + pl(sobran, 'sobra', 'sobran') : ''), max: 0.6, p: n ? 0.6 * bien / n : 0 },
    { t: 'El orden de las filas', max: 0.4, p: orden ? 0.4 : 0 },
    { t: 'El párrafo de encima de la tabla', max: 0.2, p: parrafo ? 0.2 : 0 },
    { t: 'Con otros datos también sale bien', max: 0.2, p: otros ? 0.2 : 0 }
  ];
  return { crit, error, html, total: crit.reduce((s, c) => s + c.p, 0) };
}
function evaluarTodo() {
  const e = examen, ds = e.ds;
  e.ej1.forEach(x => x.r = compararXPath(ds, x.resp, x.d.ok));
  e.ej2.forEach(x => x.r = compararXPath(ds, x.resp, x.d.ok));
  e.ej3.ok = e.ej3.d.huecos.map((h, i) => huecoBien(ds, e.ej3.d, i, e.ej3.resp[i]));
  e.ej4.r = corregirHoja(ds, e.ej4.d, e.ej4.texto);
}

// ----- puntos -----
const pIdeas = (x, max) => x.d.ideas.length ? max * x.marcadas.size / x.d.ideas.length : 0;
function puntos() {
  const e = examen;
  const n1 = e.ej1.filter(x => x.r.ok).length, n2 = e.ej2.filter(x => x.r.ok).length, n3 = e.ej3.ok.filter(Boolean).length;
  const parts = [n1 * P_XP, n2 * P_ERR, n3 * P_HUECO, e.ej4.r.total, e.ej5.reduce((s, x) => s + pIdeas(x, P_EJ / N_CORTAS), 0)];
  return { parts, total: parts.reduce((s, x) => s + x, 0), n1, n2, n3 };
}

// ----- vistas de cada ejercicio -----
function cab(n, titulo, c) {
  return '<div class="meta"><span class="n">Ejercicio ' + n + '</span><span>· ' + titulo + '</span><span class="pts" id="pe' + n + '">' + (c ? fmt(puntos().parts[n - 1]) + ' / ' : '') + P_EJ + ' p</span></div>';
}
function ideasHtml(x, id, max) {
  return '<div class="ideas" role="group" aria-labelledby="ideas-' + id + '"><span class="lbl" id="ideas-' + id + '">Marca las ideas que has puesto en tu respuesta</span>' +
    x.d.ideas.map((idea, k) => '<label class="idea"><input type="checkbox" data-idea="' + id + ':' + k + '"' + (x.marcadas.has(k) ? ' checked' : '') + (examen.guardado ? ' disabled' : '') + '><span>' + esc(idea) + '</span></label>').join('') +
    '<div class="puntos-dev" id="pi-' + id + '">' + fmt(pIdeas(x, max)) + ' de ' + fmtc(max) + ' puntos</div></div>';
}
function verNodo(n) {
  if (n.nodeType === 2) return n.name + '="' + n.value + '"';
  if (n.nodeType === 3 || n.nodeType === 4) return '"' + n.nodeValue + '"';
  if (n.nodeType === 9) return '(el documento entero)';
  if (n.nodeType !== 1) return n.nodeName;
  const at = [...n.attributes].map(a => ' ' + a.name + '="' + a.value + '"').join('');
  const solo = n.childNodes.length === 1 && n.firstChild.nodeType === 3;
  return '<' + n.nodeName + at + '>' + (solo ? n.firstChild.nodeValue : n.childNodes.length ? '…' : '') + '</' + n.nodeName + '>';
}
function describir(r) {
  if (r.error) return '<span class="xp-err">' + esc(r.error) + '</span>';
  if (r.tipo === 'num') return 'Devuelve el número <code>' + esc(String(Math.round(r.v * 1e6) / 1e6)) + '</code>.';
  if (r.tipo === 'bool') return 'Devuelve <code>' + r.v + '</code>.';
  if (r.tipo === 'txt') return 'Devuelve el texto <code>' + esc(r.v) + '</code>.';
  if (!r.nodos.length) return 'No devuelve nada (0 nodos).';
  const N = 8;
  return 'Devuelve ' + pl(r.nodos.length, 'nodo', 'nodos') + ':<ul>' + r.nodos.slice(0, N).map(n => '<li><code>' + esc(verNodo(n)) + '</code></li>').join('') +
    (r.nodos.length > N ? '<li>… y ' + (r.nodos.length - N) + ' más</li>' : '') + '</ul>';
}
function itemXPath(x, id, titulo, c, max, extra) {
  const campo = '<div class="xp-fila"><input class="campo mono" data-xp="' + id + '" value="' + esc(x.resp) + '" placeholder="Expresión XPath" aria-label="Expresión XPath: ' + esc(titulo) + '" autocomplete="off" spellcheck="false"' + (c ? ' readonly' : '') + '>' +
    (c ? '' : '<button class="btn btn--sm" data-probar-xp="' + id + '">Probar</button>') + '</div>';
  let sol = '';
  if (c) {
    const r = x.r;
    const est = !x.resp.trim() ? '<span class="estado blanco">En blanco · 0</span>' : r.ok ? '<span class="estado bien">Correcta · +' + fmtc(max) + '</span>' : '<span class="estado mal">Incorrecta · 0</span>';
    sol = '<div class="sol-it"><div class="cab">Solución: <code>' + esc(x.d.ok) + '</code>' + est + '</div>' + (extra || '') +
      (r.soloPantalla ? '<div class="tuyo">Con este XML sale bien, pero con otros datos no: revisa la condición.</div>' : '') +
      (x.resp.trim() && !r.ok ? '<div class="tuyo">Tu expresión: ' + describir(r.tuyo) + '</div><div class="tuyo">La buena: ' + describir(r.bueno) + '</div>' : '') + '</div>';
  }
  return '<div class="xp-it"><h4>' + titulo + '</h4>' + campo + '<div class="xp-res" id="res-' + id + '" aria-live="polite"></div>' + sol + '</div>';
}
function htmlEj1(c) {
  return '<article class="q' + (c ? ' hecha' : '') + '" id="p0">' + cab(1, 'Escribe la expresión', c) +
    '<h3>Escribe la expresión XPath que selecciona lo que se pide.</h3><p class="enun">Cada una vale ' + fmtc(P_XP) + '. Con «Probar» ves lo que devuelve con el XML del examen.</p>' + verXml() +
    examen.ej1.map((x, i) => itemXPath(x, 'ej1:' + i, String.fromCharCode(97 + i) + ') ' + esc(x.d.q), c, P_XP)).join('') + '</article>';
}
function htmlEj2(c) {
  return '<article class="q' + (c ? ' hecha' : '') + '" id="p1">' + cab(2, 'Corrige la expresión', c) +
    '<h3>Cada expresión tiene un error típico y no devuelve lo que se pide. Escríbela bien.</h3><p class="enun">Cada una vale ' + fmtc(P_ERR) + '.</p>' + verXml() +
    examen.ej2.map((x, i) => itemXPath(x, 'ej2:' + i, String.fromCharCode(97 + i) + ') <code class="xp-malo">' + esc(x.d.mal) + '</code> <span class="xp-pide">tendría que dar ' + esc(x.d.q) + '</span>', c, P_ERR,
      '<div class="tuyo">' + esc(x.d.porque) + '</div>')).join('') + '</article>';
}
function htmlEj3(c) {
  const e = examen.ej3, d = e.d;
  const hoja = esc(d.xsl).replace(/__(\d)__/g, (_, n) => {
    const i = +n - 1, r = e.resp[i];
    const cls = c ? (e.ok[i] ? ' bien' : ' mal') : '';
    return '<input class="hueco' + cls + '" data-hueco="' + i + '" value="' + esc(r) + '" size="' + Math.max(6, r.length + 1) + '" autocomplete="off" spellcheck="false" aria-label="Hueco ' + n + '"' + (c ? ' readonly' : '') + '><span class="hueco-n" aria-hidden="true">' + n + '</span>';
  });
  const sol = c ? '<div class="sol">' + d.huecos.map((h, i) => '<div class="sol-it"><div class="cab">Hueco ' + (i + 1) + ': <code>' + esc(h.ok[0]) + '</code>' +
    (e.ok[i] ? '<span class="estado bien">Correcto · +' + fmtc(P_HUECO) + '</span>' : e.resp[i].trim() ? '<span class="estado mal">Pusiste ' + esc(e.resp[i]) + ' · 0</span>' : '<span class="estado blanco">En blanco · 0</span>') + '</div>' +
    esc(h.explicacion) + (h.ok.length > 1 ? '<div class="tuyo">También vale: ' + h.ok.slice(1).map(o => '<code>' + esc(o) + '</code>').join(' ') + '</div>' : '') + '</div>').join('') + '</div>' : '';
  const buena = pagina(transformar(examen.ds.doc, rellenar(d.xsl, d.huecos.map(h => h.ok[0]))));
  return '<article class="q' + (c ? ' hecha' : '') + '" id="p2">' + cab(3, 'Completa la hoja', c) +
    '<h3>' + esc(d.enun) + '</h3><p class="enun">A la hoja le faltan 5 cosas. Escribe en cada hueco lo que pondrías en el archivo .xsl. Cada hueco vale ' + fmtc(P_HUECO) + '.</p>' + verXml() +
    '<div class="codigo"><div class="fich">informe.xsl</div><pre>' + hoja + '</pre></div>' +
    (c ? '' : '<div class="fila-bot"><button class="btn btn--sm" data-probar-huecos>Probar la hoja</button></div><div id="res-huecos" aria-live="polite"></div>') +
    salida('Así tiene que quedar', buena) + sol + '</article>';
}
const ESQUELETO = HOJA('  <xsl:template match="/">\n    <html><body>\n\n    </body></html>\n  </xsl:template>');
function htmlEj4(c) {
  const e = examen.ej4, d = e.d;
  const buena = pagina(transformar(examen.ds.doc, d.xsl));
  let sol = '';
  if (c) {
    const r = e.r;
    sol = '<div class="sol">' + r.crit.map(k => '<div class="sol-it"><div class="cab">' + esc(k.t) + (k.p >= k.max - 1e-9 ? '<span class="estado bien">+' + fmtc(k.max) + '</span>' : k.p > 0 ? '<span class="estado mal">+' + fmt(k.p) + ' de ' + fmtc(k.max) + '</span>' : '<span class="estado mal">0 de ' + fmtc(k.max) + '</span>') + '</div></div>').join('') + '</div>' +
      (r.error ? '<p class="xp-err hoja-err">' + esc(r.error) + '</p>' : salida('Lo que sale con tu hoja', r.html)) +
      '<details class="ver-xml" open><summary>Una solución</summary>' + bloque('solucion.xsl', d.xsl) + '</details>';
  }
  return '<article class="q' + (c ? ' hecha' : '') + '" id="p3">' + cab(4, 'Escribe la hoja', c) +
    '<h3>' + esc(d.enun) + '</h3><p class="enun">Se corrige ejecutando tu hoja: que esté bien formada, la cabecera, las filas, el orden, el párrafo y que también funcione con otros datos.</p>' + verXml() +
    salida('Así tiene que quedar', buena) +
    '<textarea class="resp code" data-hoja spellcheck="false" autocomplete="off" aria-label="Tu hoja XSLT" placeholder="Escribe aquí la hoja .xsl completa"' + (c ? ' readonly' : '') + '>' + esc(e.texto) + '</textarea>' +
    (c ? '' : '<div class="fila-bot"><button class="btn btn--sm btn--ghost" data-esqueleto><span>Poner el esqueleto</span></button><button class="btn btn--sm" data-probar-hoja>Probar la hoja</button></div><div id="res-hoja" aria-live="polite"></div>') +
    sol + '</article>';
}
function htmlEj5(c) {
  const max = P_EJ / N_CORTAS;
  return '<article class="q' + (c ? ' hecha' : '') + '" id="p4">' + cab(5, 'Preguntas cortas', c) +
    examen.ej5.map((x, i) => '<div class="corta"><h4 id="h-c' + i + '">' + String.fromCharCode(97 + i) + ') ' + esc(x.d.q) + '</h4>' +
      '<textarea class="resp" data-txt="ej5:' + i + '" aria-labelledby="h-c' + i + '" placeholder="Respuesta corta…"' + (c ? ' readonly' : '') + '>' + esc(x.texto) + '</textarea>' +
      (c ? '<div class="modelo"><b>Respuesta modelo</b><br>' + esc(x.d.modelo) + '</div>' + ideasHtml(x, 'ej5-' + i, max) : '') + '</div>').join('') + '</article>';
}
const EJS = [htmlEj1, htmlEj2, htmlEj3, htmlEj4, htmlEj5];

function vistaExamen() {
  mount(topBar('<button class="btn btn--ghost btn--sm" data-salir>' + IC.back + 'Salir</button><div class="modulo"><b>Examen</b><span>5 ejercicios · 10 puntos</span></div>',
    '<span class="progreso" id="prog" aria-live="polite"></span>') +
    '<main class="examen-page fade-in"><section class="q xml-examen"><div class="meta"><span class="n">El XML del examen</span></div><h3>Todos los ejercicios usan este documento.</h3>' + bloque(examen.ds.archivo, examen.ds.xml) + '</section>' +
    EJS.map(f => f(false)).join('') + '</main>' +
    '<div class="barra-fija"><div class="in"><button class="btn btn--primary" data-corregir>' + IC.check + 'Corregir examen</button><nav class="puntos" aria-label="Ir a un ejercicio" id="puntos"></nav><span class="aviso" id="aviso" role="status"></span></div></div>');
  progreso();
}
function progreso() {
  const r = hecho.filter(f => f()).length;
  const p = document.getElementById('prog'); if (p) p.textContent = r + '/5';
  const pt = document.getElementById('puntos');
  if (pt) pt.innerHTML = hecho.map((f, n) => '<a href="#p' + n + '" class="' + (f() ? 'r' : '') + '" aria-label="Ejercicio ' + (n + 1) + (f() ? ', hecho' : '') + '">' + (n + 1) + '</a>').join('');
}

// ---------- corrección ----------
function corregir() {
  evaluarTodo();
  examen.corregido = true;
  const seen = seenMap(), e = examen;
  [e.ds, ...e.ej1.map(x => x.d), ...e.ej2.map(x => x.d), e.ej3.d, e.ej4.d, ...e.ej5.map(x => x.d)].forEach(d => { seen[d._k] = (seen[d._k] || 0) + 1; });
  store(K('seen'), seen);
  vistaResultado();
}
// definitiva = false: guardado provisional al ocultar la pestaña; se puede seguir corrigiendo
// y el siguiente guardado sustituye esa misma entrada del historial en vez de añadir otra.
function guardarNota(definitiva = true) {
  if (examen.guardado) return;
  const h = historial(), nota = Math.round(puntos().total * 100) / 100;
  if (examen.enHist && h.length) h[h.length - 1] = nota; else h.push(nota);
  examen.enHist = true;
  if (definitiva) examen.guardado = true;
  store(K('hist'), h.slice(-20));
}
const NOMBRES = ['XPath', 'Corrige', 'Huecos', 'Hoja', 'Cortas'];
function htmlCabecera() {
  const p = puntos(), nota = p.total, ap = nota >= 5;
  return '<div class="resultado"><div class="big">' + fmt(nota) + '<small> /10</small></div>' +
    '<div><div class="veredicto ' + (ap ? 'ap' : 'su') + '">' + (nota >= 9 ? 'Sobresaliente' : nota >= 7 ? 'Notable' : nota >= 6 ? 'Bien' : ap ? 'Aprobado' : 'Suspenso') + (!examen.guardado ? ' (falta tu parte de la corrección)' : '') + '</div><div class="medidor"><div style="width:' + Math.min(100, nota * 10) + '%"></div></div>' +
    '<div class="resumen">Ej. 1: ' + p.n1 + ' de ' + N_XP + ' · Ej. 2: ' + p.n2 + ' de ' + N_ERR + ' · Ej. 3: ' + p.n3 + ' de ' + N_HUECOS + ' huecos · Ej. 4: ' + fmt(p.parts[3]) + ' de 2</div></div></div>' +
    '<div class="desglose">' + p.parts.map((x, i) => '<div><div class="v">' + fmt(x) + '</div><div class="l">' + (i + 1) + ' · ' + NOMBRES[i] + '</div></div>').join('') + '</div>';
}
function vistaResultado() {
  mount(topBar('<button class="btn btn--ghost btn--sm" data-ir="inicio">' + IC.back + 'Inicio</button><div class="modulo"><b>Resultado</b><span>' + NOMBRE + '</span></div>') +
    '<main class="examen-page fade-in"><section class="card card--accent"><div id="cab">' + htmlCabecera() + '</div>' +
    '<div class="fila" style="margin-top:16px"><button class="btn btn--primary" data-guardar' + (examen.guardado ? ' disabled' : '') + '>' + IC.save + (examen.guardado ? 'Nota guardada' : 'Guardar nota') + '</button>' +
    '<button class="btn" data-empezar>' + IC.play + 'Nuevo examen</button></div></section>' +
    (!examen.guardado ? '<p class="pendiente" style="margin-top:18px"><b>Termina tú la corrección.</b> Los ejercicios 1 a 4 ya están corregidos. En el 5, marca las ideas de la solución que hayas puesto y pulsa «Guardar nota».</p>' : '') +
    '<h2 class="seccion-t">Corrección</h2>' + EJS.map(f => f(true)).join('') + '</main>');
}
function refrescarPuntos() {
  const p = puntos();
  p.parts.forEach((x, i) => { const el = document.getElementById('pe' + (i + 1)); if (el) el.textContent = fmt(x) + ' / ' + P_EJ + ' p'; });
  document.getElementById('cab').innerHTML = htmlCabecera();
}

// ---------- pruebas durante el examen ----------
function probar(dest, xsl) {
  const el = document.getElementById(dest);
  try { el.innerHTML = salida('Lo que sale con tu hoja', pagina(transformar(examen.ds.doc, xsl))); }
  catch (e) { el.innerHTML = '<p class="xp-err hoja-err">' + esc(e.message) + '</p>'; }
}

// ---------- eventos ----------
function armar(b, texto, alDesarmar) {
  if (b.dataset.c) return false;
  const antes = b.innerHTML;
  b.dataset.c = '1'; b.lastChild.textContent = texto;
  setTimeout(() => { if (b.isConnected && b.dataset.c) { delete b.dataset.c; b.innerHTML = antes; if (alDesarmar) alDesarmar(); } }, 4000);
  return true;
}
function cambiarTema(btn) {
  tema = tema === 'light' ? 'dark' : 'light';
  const root = app.firstElementChild; root.classList.remove('concep', 'concep-dark'); root.classList.add(tema === 'light' ? 'concep' : 'concep-dark');
  document.body.classList.toggle('claro', tema === 'light'); btn.innerHTML = tema === 'light' ? IC.moon : IC.sun;
}
const itemDe = id => { const [ej, i] = id.split(':'); return examen[ej][+i]; };
app.addEventListener('input', ev => {
  const t = ev.target;
  if (!examen || examen.corregido) return;
  const d = t.dataset;
  if (d.xp) itemDe(d.xp).resp = t.value;
  else if (d.hueco !== undefined) { examen.ej3.resp[+d.hueco] = t.value; t.size = Math.max(6, t.value.length + 1); }
  else if (d.hoja !== undefined) examen.ej4.texto = t.value;
  else if (d.txt && d.txt.startsWith('ej5:')) examen.ej5[+d.txt.slice(4)].texto = t.value;
  else return;
  progreso();
});
app.addEventListener('keydown', ev => {
  const t = ev.target;
  if (ev.key === 'Tab' && !ev.shiftKey && t.matches('textarea[data-hoja]:not([readonly])')) {   // el tabulador mete dos espacios
    ev.preventDefault();
    t.setRangeText('  ', t.selectionStart, t.selectionEnd, 'end');
    t.dispatchEvent(new Event('input', { bubbles: true }));
  } else if (ev.key === 'Enter' && t.dataset.xp && !examen.corregido) {
    ev.preventDefault();
    const b = document.querySelector('[data-probar-xp="' + t.dataset.xp + '"]'); if (b) b.click();
  }
});
app.addEventListener('change', ev => {
  const t = ev.target, d = t.dataset;
  if (examen && examen.corregido && !examen.guardado && d.idea) {
    const [id, k] = d.idea.split(':'), x = examen.ej5[+id.split('-')[1]];
    t.checked ? x.marcadas.add(+k) : x.marcadas.delete(+k);
    document.getElementById('pi-' + id).textContent = fmt(pIdeas(x, P_EJ / N_CORTAS)) + ' de ' + fmtc(P_EJ / N_CORTAS) + ' puntos';
    refrescarPuntos();
  }
});
app.addEventListener('click', ev => {
  const b = ev.target.closest('button, a[data-ir]');
  if (!b) return;
  if (b.hasAttribute('data-tema')) return cambiarTema(b);
  if (b.dataset.ir === 'inicio') {
    ev.preventDefault();
    if (examen && !examen.corregido) {   // en pleno examen el logotipo no lo descarta: se sale con «Salir»
      const s = document.querySelector('[data-salir]'), a = document.getElementById('aviso');
      if (a) a.textContent = 'Para dejar el examen pulsa «Salir».';
      if (s) s.focus();
      return;
    }
    if (examen && examen.corregido && !examen.guardado) guardarNota();
    examen = null; return vistaInicio();
  }
  if (b.hasAttribute('data-empezar')) { if (examen && examen.corregido && !examen.guardado) guardarNota(); return empezar(); }
  if (b.hasAttribute('data-guardar')) { guardarNota(); return vistaResultado(); }
  if (b.hasAttribute('data-salir')) {
    if (armar(b, '¿Seguro?')) return;
    examen = null; return vistaInicio();
  }
  if (b.dataset.probarXp) {
    const id = b.dataset.probarXp;
    document.getElementById('res-' + id).innerHTML = describir(probarXPath(itemDe(id).resp, examen.ds.doc));
    return;
  }
  if (b.hasAttribute('data-probar-huecos')) return probar('res-huecos', rellenar(examen.ej3.d.xsl, examen.ej3.resp));
  if (b.hasAttribute('data-probar-hoja')) {
    if (!examen.ej4.texto.trim()) { document.getElementById('res-hoja').innerHTML = '<p class="xp-err hoja-err">Escribe la hoja antes de probarla.</p>'; return; }
    return probar('res-hoja', examen.ej4.texto);
  }
  if (b.hasAttribute('data-esqueleto')) {
    const ta = document.querySelector('textarea[data-hoja]');
    if (ta.value.trim() && armar(b, '¿Borrar lo escrito?')) return;
    ta.value = ESQUELETO; examen.ej4.texto = ESQUELETO; progreso();
    const pos = ESQUELETO.indexOf('<html><body>') + 13; ta.focus(); ta.setSelectionRange(pos, pos);
    return;
  }
  if (b.hasAttribute('data-corregir')) {
    const faltan = hecho.filter(f => !f()).length;
    const aviso = document.getElementById('aviso');
    if (faltan && armar(b, 'Corregir igualmente', () => { aviso.textContent = ''; })) { aviso.textContent = (faltan === 1 ? 'Te queda 1 ejercicio' : 'Te quedan ' + faltan + ' ejercicios') + ' sin terminar.'; return; }
    return corregir();
  }
});
const guardarAlSalir = () => { if (examen && examen.corregido && !examen.guardado) guardarNota(false); };
window.addEventListener('beforeunload', guardarAlSalir);
window.addEventListener('pagehide', guardarAlSalir);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') guardarAlSalir(); });
vistaInicio();
