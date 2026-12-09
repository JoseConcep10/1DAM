/* =====================================================================
   Motor común de los tutores paso a paso (TutorPRO y TutorLND).
   Sale de TutorBD: mismas fichas, mismos huecos, mismo arrastrar y soltar
   y la misma forma de corregir. Añade un tipo de paso nuevo, «code»: un
   trozo de código con huecos que se rellenan con piezas. Si el paso es de
   XPath o de XSLT, la respuesta se ejecuta de verdad (con el motor de
   lnd_ut3) y vale cualquier versión que dé el mismo resultado.

   Se monta con `node fuente-creadores/tutores/montar.js <asig>`, que junta
   la cabecera de TutorBD, comun/extra.css, <asig>/datos.js, los scripts
   extra de <asig>/montar.json (opcional) y este archivo.

   FORMATO DE window.TUTOR (lo define <asig>/datos.js)
   {
     store: 'tutorpro.v1',            // clave de localStorage del progreso
     temaKey: 'tutorpro.tema',        // clave del tema (light | dark)
     eyebrow: 'Programación · …',     // etiqueta sobre el título de la portada
     intro: 'texto de la portada',
     grupos: [['id', 'Título del grupo', 'Descripción'], …],   // Tutor.html?grupo=id abre la portada en ese grupo
     xml: { clave: { archivo: 'hospital.xml', xml: '…', xml2: '…' } },  // solo si hay pasos con run
     ejercicios: [{
       id, grupo, t: 'título', sub: 'subtítulo', tag: 'etiqueta', top: 1 (examen real, opcional),
       enun: ['párrafo', …],          // admiten **negrita**, «mono» y `código`
       dado: ['Te dan:', 'java', 'código'],   // opcional, se ve bajo el enunciado (dadoNum: 1 numera sus líneas)
       xmlKey: 'clave', xmlOpen: 1,   // opcional: enseña el XML de T.xml
       nota: 'texto',                 // opcional, al final del enunciado
       steps: [paso, …],
       final: { h: 'título', p: 'texto', lang, code,      // pantalla final
                sal: 'salida por pantalla', salH: 'título de la salida',
                xslt: 'clave' (ejecuta code como hoja con ese XML),
                xpaths: [['pregunta', 'expresión'], …], xml: 'clave',
                repaso: ['idea que llevarse', …] }
     }]
   }
   Cada paso: { t: 'título corto', task: 'qué hay que hacer', how: 'HTML con la teoría', hint: 'pista' } y además:
   - Clasificar (zones): items: [['ficha', 'por qué va donde va'], …],
       zones: [{ id, label, desc, cls: 'si' | 'no', expect: ['ficha', …] }], layout: 'dos' | 'tres',
       prose: false (fichas en letra de código), recap: ['…'] (opcional, lo que se enseña al acertar).
   - Elegir (slots): tokens: [['Grupo', ['valor', …]], …],
       slots: [{ id, txt: 'frase', group: 'Grupo', expect: 'valor' | ['valor', 'equivalente'],
                 why: 'explicación', bad: { 'valor malo': 'por qué no' } }].
   - Código con huecos (code): lang: 'java' | 'pseudo' | 'xml' | 'xpath' | 'text',
       code: 'texto con huecos ⟦id⟧', antes: 'frase sobre el código' (opcional), prose: true (piezas en letra normal),
       num: true (numera las líneas; también vale en final),
       holes: { id: { ok: ['pieza buena', 'equivalente aceptada', …], que: 'qué es este hueco',
                      why: 'por qué va esa pieza', bad: { 'pieza': 'por qué no vale aquí' },
                      set: 'g' (huecos intercambiables: vale cualquier orden dentro del grupo) } },
       extra: [['pieza falsa', 'por qué no vale'], …],
       run: 'xpath' | 'xslt', xml: 'clave'  // se ejecuta: vale lo que dé el mismo resultado que la solución
                                           // con xml y xml2 (necesita el motor de lnd_ut3 en montar.json).
   ===================================================================== */
(() => {
'use strict';
const T = window.TUTOR;

/* ---------- utilidades ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/«([^»]+)»/g, '«<span class="mono">$1</span>»').replace(/`([^`]+)`/g, '<code class="mono">$1</code>');
const lista = arr => arr.length <= 1 ? arr.join('') : arr.slice(0, -1).join(', ') + ' y ' + arr[arr.length - 1];
const plano = s => String(s).split('**').join('');
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2400); }

/* Barajado estable (mismo orden cada vez para el mismo paso) */
function shuffle(arr, seed) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const rnd = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* ---------- progreso guardado ---------- */
const STORE = T.store;
let DB = {};
try { DB = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch (e) { DB = {}; }
if (!DB || typeof DB !== 'object' || Array.isArray(DB)) DB = {};
Object.keys(DB).forEach(k => { const v = DB[k]; if (!v || typeof v !== 'object' || !Array.isArray(v.solved) || !v.st || typeof v.st !== 'object') delete DB[k]; });
function save() { try { localStorage.setItem(STORE, JSON.stringify(DB)); } catch (e) { /* sin almacenamiento: se sigue sin guardar */ } }

/* ---------- preparación de los pasos ---------- */
const HOLE = /⟦(\w+)⟧/g;
const EXS = T.ejercicios;
EXS.forEach(ex => ex.steps.forEach((s, k) => {
  s.kind = s.kind || (s.code != null ? 'code' : s.slots ? 'slots' : 'zones');
  if (s.kind === 'code') {
    s.holeIds = [...s.code.matchAll(HOLE)].map(m => m[1]);
    s.holeIds.forEach(h => { if (!s.holes[h]) throw new Error(ex.id + ' paso ' + (k + 1) + ': falta el hueco ' + h); });
    const labels = s.holeIds.map(h => ({ label: s.holes[h].ok[0] }));
    (s.extra || []).forEach(([label, why]) => labels.push({ label, why, extra: 1 }));
    s.chips = shuffle(labels, ex.id + '|' + k).map((c, i) => ({ ...c, id: 'p' + i, cls: s.prose ? 'txt' : '' }));
  } else if (s.kind === 'zones') {
    s.chips = shuffle(s.items.map(([label, why]) => ({ label, why })), ex.id + '|' + k).map((c, i) => ({ ...c, id: 'c' + i, cls: s.prose === false ? '' : 'txt' }));
  }
}));
function exState(id) {
  /* Si cambian los pasos de un ejercicio, el progreso viejo ya no vale: se empieza de cero */
  const ex = EXS.find(e => e.id === id), sig = ex ? ex.steps.map(s => s.t + ':' + (s.holeIds || []).join(',')).join('|') : '';
  let E = DB[id];
  if (!E || E.sig !== sig) E = DB[id] = { i: 0, st: {}, solved: [] };
  E.sig = sig;
  return E;
}
let cur = null;      // { ex, steps, i }
function stState() {
  const E = exState(cur.ex.id);
  const s = E.st[cur.i] || (E.st[cur.i] = { place: {}, slots: {}, tries: 0 });
  s.place = s.place || {}; s.slots = s.slots || {};
  return s;
}
let res = null;      // resultado de la última comprobación (no se guarda)
let selected = null; // ficha o etiqueta seleccionada con un toque

/* ---------- XML de los ejercicios de LND (XPath y XSLT) ---------- */
const DOCS = {};
function doc(key, n) {
  const k = key + '|' + n;
  if (!DOCS[k]) DOCS[k] = new DOMParser().parseFromString(T.xml[key][n === 2 ? 'xml2' : 'xml'], 'application/xml');
  return DOCS[k];
}

/* =====================================================================
   PINTADO
   ===================================================================== */
function home(grupo) {
  cur = null; res = null; selected = null;
  $('#ex-name').textContent = '';
  $('#app').innerHTML = `
    <section class="hero">
      <span class="eyebrow">${esc(T.eyebrow)}</span>
      <h1>Aprende a hacer los ejercicios, paso a paso</h1>
      <p>${esc(T.intro)}</p>
    </section>
    ${T.grupos.map(([g, t, d]) => `<section class="grupo" data-grupo="${esc(g)}"><h2>${esc(t)}</h2><p>${esc(d)}</p><div class="cards">${EXS.filter(e => e.grupo === g).map(cardHTML).join('')}</div></section>`).join('')}
    <p class="ayuda-dnd" style="margin-top:36px">Tu progreso se guarda en este navegador. <button class="btn ghost" id="reset-all">Borrar todo el progreso</button></p>`;
  document.querySelectorAll('.card').forEach(c => c.addEventListener('click', () => openEx(c.dataset.id)));
  const ra = $('#reset-all');
  ra.addEventListener('click', () => {
    if (ra.dataset.ok) { DB = {}; save(); home(); toast('Progreso borrado.'); }
    else { ra.dataset.ok = 1; ra.textContent = 'Pulsa otra vez para confirmar'; }
  });
  window.scrollTo(0, 0);
  if (grupo) irAGrupo(grupo);
}
/* ?grupo=<id> (lo pasa el menú de repaso): sube ese grupo arriba y lo marca un momento con una raya de cobre.
   Con window.scrollTo y no scrollIntoView, para no mover la página que tenga el tutor dentro (embed=1). */
function irAGrupo(id) {
  const sec = [...document.querySelectorAll('.grupo[data-grupo]')].find(s => s.dataset.grupo === id);
  if (!sec) return;
  const quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* Se mide cuando ya han cargado la página y las fuentes: antes, la portada aún cambia de alto y el grupo no quedaría arriba */
  const cargada = document.readyState === 'complete' ? Promise.resolve() : new Promise(r => window.addEventListener('load', r, { once: true }));
  cargada.then(() => document.fonts && document.fonts.ready).catch(() => {}).then(() => requestAnimationFrame(() => {
    if (!sec.isConnected) return; // ya se ha abierto un ejercicio
    const barra = $('.top') ? $('.top').offsetHeight : 0;
    window.scrollTo({ top: Math.max(0, sec.getBoundingClientRect().top + window.scrollY - barra - 16), behavior: quieto ? 'auto' : 'smooth' });
    sec.classList.add('marcado');
    setTimeout(() => sec.classList.remove('marcado'), 2600);
  }));
}
function cardHTML(e) {
  const n = e.steps.length, d = exState(e.id).solved.length;
  return `<button class="card ${d >= n ? 'hecho' : ''}" data-id="${e.id}">
    <span class="tag">${esc(e.tag)}</span>${e.top ? '<span class="tag top">Examen real</span>' : ''}<h3>${esc(e.t)}</h3><span class="sub">${esc(e.sub)}</span>
    <span class="prog"><span class="bar"><i style="width:${Math.round(100 * d / n)}%"></i></span>${d >= n ? 'Completado' : d + ' de ' + n + ' pasos'}</span></button>`;
}

function openEx(id) {
  const ex = EXS.find(e => e.id === id);
  const E = exState(id);
  cur = { ex, steps: ex.steps, i: Math.min(E.i, ex.steps.length) };
  res = null; selected = null;
  $('#ex-name').textContent = ex.t;
  $('#app').innerHTML = `<div class="ej"><aside class="enun" id="enun"></aside><section class="trabajo"><nav class="pasos" id="pasos" aria-label="Pasos"></nav><div id="paso"></div></section></div>`;
  $('#enun').innerHTML = enunHTML(ex);
  render();
  window.scrollTo(0, 0);
}

function enunHTML(ex) {
  let h = `<h2>Enunciado</h2>${ex.enun.map(p => `<p>${md(p)}</p>`).join('')}`;
  if (ex.dado) h += `<p class="campos-h">${esc(ex.dado[0])}</p>${codeView(ex.dado[2], ex.dado[1], ex.dadoNum)}`;
  if (ex.xmlKey) {
    const x = T.xml[ex.xmlKey];
    h += `<details class="xml-det" ${ex.xmlOpen ? 'open' : ''}><summary>${esc(x.archivo)}</summary>${codeView(x.xml, 'xml')}</details>`;
  }
  if (ex.nota) h += `<p class="nota-enun">${md(ex.nota)}</p>`;
  return h;
}

function render() {
  const { steps, i } = cur, E = exState(cur.ex.id);
  $('#pasos').innerHTML = steps.map((s, j) => {
    const done = E.solved.includes(j), can = j <= i || done || E.solved.includes(j - 1);
    return `<button class="paso-btn ${done ? 'hecho' : ''} ${j === i ? 'actual' : ''}" data-j="${j}" ${can ? '' : 'disabled'}><span class="n">${done ? '✓' : j + 1}</span><span class="t">${esc(s.t)}</span></button>`;
  }).join('') + `<button class="paso-btn ${i === steps.length ? 'actual' : ''}" data-j="${steps.length}" ${E.solved.length >= steps.length ? '' : 'disabled'}><span class="n">★</span><span class="t">Resultado</span></button>`;
  document.querySelectorAll('.paso-btn').forEach(b => b.addEventListener('click', () => { cur.i = +b.dataset.j; E.i = cur.i; save(); res = null; selected = null; render(); }));
  if (i >= steps.length) return renderFinal();
  $('.ej').classList.remove('fin');
  const s = steps[i], st = stState();
  const solved = E.solved.includes(i);
  let body = '';
  if (s.kind === 'slots') body = `<div class="pool-wrap">${tokensHTML(s)}</div>` + slotsHTML(s, st);
  else if (s.kind === 'code') body = `<div class="pool-wrap">${poolHTML(s, st)}</div>${s.antes ? `<p class="antes">${md(s.antes)}</p>` : ''}${codeHTML(s, st)}${runHTML(s, st)}`;
  else body = `<div class="pool-wrap">${poolHTML(s, st)}</div>` + zonesHTML(s, st);
  $('#paso').innerHTML = `<article class="paso">
    <span class="eyebrow">Paso ${i + 1} de ${steps.length}</span>
    <h2>${esc(s.t)}</h2>
    <p class="tarea">${md(s.task)}</p>
    <div class="como">${s.how}</div>
    ${st.hint ? `<div class="pista"><b>Pista:</b> ${md(s.hint)}</div>` : ''}
    <p class="ayuda-dnd">Arrastra con el ratón o el dedo. También puedes tocar una ficha y después tocar dónde va. Toca una ficha ya colocada para devolverla.</p>
    ${body}
    <div class="acciones">
      <button class="btn pri" id="b-check">Comprobar</button>
      ${st.hint ? '' : '<button class="btn" id="b-hint">Pista</button>'}
      ${st.tries > 0 && !solved ? '<button class="btn ghost" id="b-sol">Ver solución</button>' : ''}
      <span class="sp"></span>
      <button class="btn ghost" id="b-reset">Empezar el paso de nuevo</button>
      ${solved ? `<button class="btn pri" id="b-next">${i + 1 < steps.length ? 'Siguiente paso →' : 'Ver resultado →'}</button>` : ''}
    </div>
    <div id="fb">${fbHTML(s)}</div>
  </article>`;
  $('#b-check').onclick = () => check(true);
  const bh = $('#b-hint'); if (bh) bh.onclick = () => { st.hint = 1; save(); render(); };
  const bs = $('#b-sol'); if (bs) bs.onclick = () => showSolution();
  $('#b-reset').onclick = () => { E.st[i] = { place: {}, slots: {}, tries: st.tries, hint: st.hint }; save(); res = null; selected = null; render(); };
  const bn = $('#b-next'); if (bn) bn.onclick = () => { cur.i = i + 1; E.i = cur.i; save(); res = null; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
}

function chipHTML(c, st, opts = {}) {
  const bad = res && res.bad.has(c.id), good = res && res.ok && !opts.noGood;
  return `<button type="button" class="chip ${c.cls || ''} ${bad ? 'mal' : ''} ${good ? 'bien' : ''} ${selected === 'c|' + c.id ? 'sel' : ''}" data-drag="c|${esc(c.id)}" data-chip="${esc(c.id)}"><span>${esc(c.label)}</span></button>`;
}
function tokHTML(group, v) {
  const key = 't|' + group + '|' + v;
  return `<button type="button" class="chip tok ${selected === key ? 'sel' : ''}" data-drag="${esc(key)}">${esc(v)}</button>`;
}
function tokensHTML(s) {
  return `<div class="tokens">${s.tokens.map(([g, vals]) => `<div class="tok-grupo"><span class="pool-lbl">${esc(g)}</span>${vals.map(v => tokHTML(g, v)).join('')}</div>`).join('')}</div>`;
}
function poolHTML(s, st) {
  const inPool = s.chips.filter(c => !st.place[c.id]);
  const vacio = s.kind === 'code' ? 'Todas las piezas colocadas. Pulsa «Comprobar».' : 'Todas las fichas colocadas. Pulsa «Comprobar».';
  return `<div class="pool-lbl">${s.kind === 'code' ? 'Piezas' : 'Fichas'}</div><div tabindex="0" role="button" aria-label="Devolver al montón" class="pool dz ${inPool.length ? '' : 'vacio'}" data-vacio="${esc(vacio)}" data-zone="pool">${inPool.map(c => chipHTML(c, st, { noGood: 1 })).join('')}</div>`;
}
function zonesHTML(s, st) {
  return `<div class="zonas ${s.layout || ''}">${s.zones.map(z => {
    const inside = s.chips.filter(c => st.place[c.id] === z.id);
    return `<div tabindex="0" role="button" aria-label="Soltar en ${esc(z.label)}" class="zona dz ${z.cls || ''} ${res && res.badZones.has(z.id) ? 'mal-z' : ''}" data-zone="${esc(z.id)}">
      <h4 class="${z.mono ? 'mono' : ''}">${esc(z.label)}</h4>${z.desc ? `<div class="desc">${esc(z.desc)}</div>` : ''}
      <div class="dentro">${inside.map(c => chipHTML(c, st)).join('')}</div></div>`;
  }).join('')}</div>`;
}
function slotHTML(id, st, group, ph, cls = '') {
  const v = st.slots[id];
  const bad = res && res.bad.has(id), good = res && res.ok;
  return `<span tabindex="0" role="button" aria-label="Hueco" class="slot dz ${v ? 'lleno' : ''} ${bad ? 'mal' : ''} ${good ? 'bien' : ''} ${cls}" data-zone="${esc(id)}" data-group="${esc(group)}">${v ? `<button type="button" class="chip tok" data-clear="${esc(id)}" title="Quitar">${esc(v)}</button>` : esc(ph)}</span>`;
}
function slotsHTML(s, st) {
  return `<div class="escenarios">${s.slots.map(sl => `<div class="esc"><span>${md(sl.txt)}</span>${slotHTML(sl.id, st, sl.group, 'Suelta aquí', 'ancho')}</div>`).join('')}</div>`;
}

/* ---------- código con huecos ---------- */
const KW = {
  java: /\b(?:public|private|static|void|int|long|double|boolean|char|String|if|else|for|while|do|switch|case|break|default|return|new|true|false|null|enum)\b/,
  pseudo: /\b(?:PROGRAMA|ENTORNO|INICIO|FIN|MIENTRAS|HACER|HASTA|QUE|SI|NO|ENTONCES|MOSTRAR|LEER|PARA|DESDE|INCREMENTANDO|DECREMENTANDO|EN|MOD|Y|O|VERDADERO|FALSO|entero|real|cadena|logico)\b/
};
function hl(t, lang) {
  if (!t) return '';
  if (lang === 'xml') {
    return t.split(/(<!--[\s\S]*?-->|"[^"\n]*"|'[^'\n]*'|<\/?[\w:.!?-]+|\/?>|\?>)/).map((p, k) => {
      if (k % 2 === 0 || !p) return esc(p);
      if (p.startsWith('<!--')) return `<span class="hl-com">${esc(p)}</span>`;
      if (p[0] === '"' || p[0] === "'") return `<span class="hl-str">${esc(p)}</span>`;
      return `<span class="hl-tag">${esc(p)}</span>`;
    }).join('');
  }
  if (lang === 'java' || lang === 'pseudo') {
    const re = new RegExp('(//.*$|"(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\'|' + KW[lang].source + ')', 'g');
    return t.split(re).filter(p => p !== undefined).map((p, k, a) => {
      if (!p) return '';
      if (p.startsWith('//')) return `<span class="hl-com">${esc(p)}</span>`;
      if (p[0] === '"' || p[0] === "'") return `<span class="hl-str">${esc(p)}</span>`;
      if (new RegExp('^' + KW[lang].source + '$').test(p)) return `<span class="hl-kw">${esc(p)}</span>`;
      return esc(p);
    }).join('');
  }
  return esc(t);
}
function codeLines(code, lang, hole) {
  return code.split('\n').map(line => {
    const ind = line.match(/^ */)[0].length;
    const body = line.slice(ind).split(/(⟦\w+⟧)/).map(part => {
      const m = part.match(/^⟦(\w+)⟧$/);
      return m && hole ? hole(m[1]) : hl(part, lang);
    }).join('');
    return `<div class="ln" style="--ind:${ind}">${body || '&#8203;'}</div>`;
  }).join('');
}
function codeView(code, lang, num) { return `<div class="codigo lang-${lang} ${num ? 'con-num' : ''}">${codeLines(code, lang)}</div>`; }
function codeHTML(s, st) {
  const hole = h => {
    const c = s.chips.find(c => st.place[c.id] === 'h:' + h);
    const bad = res && res.badZones.has('h:' + h), good = res && res.ok;
    return `<span tabindex="0" role="button" aria-label="Hueco" class="slot hueco dz ${c ? 'lleno' : ''} ${bad ? 'mal' : ''} ${good ? 'bien' : ''}" data-zone="h:${h}">${c ? chipHTML(c, st, { noGood: 1 }) : '&nbsp;'}</span>`;
  };
  return `<div class="codigo lang-${s.lang} ${s.num ? 'con-num' : ''}">${codeLines(s.code, s.lang, hole)}</div>`;
}
/* Texto del código con lo que haya en cada hueco (o lo correcto, si sol) */
function filled(s, st, sol) {
  return s.code.replace(HOLE, (m, h) => {
    if (sol) return s.holes[h].ok[0];
    const c = s.chips.find(c => st.place[c.id] === 'h:' + h);
    return c ? c.label : '';
  });
}
const allFilled = (s, st) => s.holeIds.every(h => s.chips.some(c => st.place[c.id] === 'h:' + h));

/* Ejecución de XPath y XSLT (motor de lnd_ut3) */
function nodoTxt(n) {
  if (n.nodeType === 2) return n.name + '="' + n.value + '"';
  if (n.nodeType === 3 || n.nodeType === 4) return '«' + n.nodeValue.trim() + '»';
  if (n.nodeType === 9) return 'el documento entero';
  const at = [...n.attributes].map(a => ' ' + a.name + '="' + a.value + '"').join('');
  const hijos = [...n.childNodes].some(x => x.nodeType === 1);
  return hijos ? '<' + n.nodeName + at + '>…' : '<' + n.nodeName + at + '>' + n.textContent.trim() + '</' + n.nodeName + '>';
}
function xpRes(expr, key, n) { return probarXPath(expr, doc(key, n)); }
function resTxt(r) {
  if (r.error) return { err: r.error };
  if (r.tipo === 'nodos') return { n: r.nodos.length, items: r.nodos.slice(0, 10).map(nodoTxt), mas: r.nodos.length > 10 ? r.nodos.length - 10 : 0 };
  return { val: r.tipo === 'num' ? String(r.v).replace('.', ',') : r.tipo === 'bool' ? (r.v ? 'verdadero (true)' : 'falso (false)') : '«' + r.v + '»' };
}
function xsltRun(sheet, key, n) {
  try { return { caja: transformar(doc(key, n), sheet) }; }
  catch (e) { return { err: e instanceof ErrorHoja ? e.message : 'La hoja da un error: ' + e.message }; }
}
function runHTML(s, st) {
  if (!s.run) return '';
  if (!allFilled(s, st)) return `<div class="salida vacia"><span class="salida-h">${s.run === 'xpath' ? 'Resultado de tu expresión' : 'Lo que sale con tu hoja'}</span><p>Cuando rellenes todos los huecos, aquí verás lo que devuelve con ${esc(T.xml[s.xml].archivo)}.</p></div>`;
  const txt = filled(s, st);
  if (s.run === 'xpath') {
    const r = resTxt(xpRes(txt, s.xml, 1));
    return `<div class="salida"><span class="salida-h">Resultado de tu expresión con ${esc(T.xml[s.xml].archivo)}</span><div class="expr mono">${esc(txt)}</div>${r.err ? `<p class="salida-err">${esc(r.err)}</p>` : r.val != null ? `<p>Devuelve ${esc(r.val)}.</p>` : `<p>${r.n === 0 ? 'No devuelve ningún nodo.' : 'Devuelve ' + r.n + (r.n === 1 ? ' nodo:' : ' nodos:')}</p>${r.n ? `<ul class="nodos">${r.items.map(t => `<li class="mono">${esc(t)}</li>`).join('')}${r.mas ? `<li>… y ${r.mas} más</li>` : ''}</ul>` : ''}`}</div>`;
  }
  const r = xsltRun(txt, s.xml, 1);
  return `<div class="salida"><span class="salida-h">Lo que sale con tu hoja (${esc(T.xml[s.xml].archivo)})</span>${r.err ? `<p class="salida-err">${esc(r.err)}</p>` : `<div class="html-out">${r.caja.innerHTML}</div>`}</div>`;
}

function fbHTML(s) {
  if (!res) {
    const E = exState(cur.ex.id);
    if (E.solved.includes(cur.i)) return `<div class="fb ok"><h3>Paso superado</h3><p style="margin:0;color:var(--text-2)">Puedes repasarlo o seguir con el siguiente.</p></div>`;
    return '';
  }
  if (res.sol) return `<div class="fb sol"><h3>Solución de este paso</h3><ul>${res.items.map(t => `<li>${md(t)}</li>`).join('')}</ul></div>`;
  if (res.ok) return `<div class="fb ok"><h3>¡Correcto!</h3><ul>${res.items.map(t => `<li>${md(t)}</li>`).join('')}</ul></div>`;
  return `<div class="fb mal"><h3>${res.items.length === 1 ? 'Hay una cosa que corregir' : 'Hay ' + res.items.length + ' cosas que corregir'}</h3><ul>${res.items.map(t => `<li>${md(t)}</li>`).join('')}</ul></div>`;
}

function renderFinal() {
  const ex = cur.ex, f = ex.final;
  const idx = EXS.indexOf(ex), next = EXS[idx + 1];
  $('.ej').classList.add('fin');
  let salida = '';
  if (f.sal) salida = `<h3 class="fin-h">${esc(f.salH || 'Lo que muestra por pantalla')}</h3><pre class="consola">${esc(f.sal)}</pre>`;
  if (f.xslt) { const r = xsltRun(f.code, f.xslt, 1); salida = `<h3 class="fin-h">Lo que sale con ${esc(T.xml[f.xslt].archivo)}</h3><div class="salida"><div class="html-out">${r.err ? esc(r.err) : r.caja.innerHTML}</div></div>`; }
  if (f.xpaths) salida = `<h3 class="fin-h">Las expresiones del ejercicio</h3><div class="xp-res">${f.xpaths.map(([q, e]) => { const r = resTxt(xpRes(e, f.xml, 1)); return `<div><p>${md(q)}</p><div class="expr mono">${esc(e)}</div><p class="xp-r">${r.err ? esc(r.err) : r.val != null ? 'Devuelve ' + esc(r.val) : r.n === 0 ? 'Ningún nodo' : esc(r.items.join(' · ')) + (r.mas ? ' … y ' + r.mas + ' más' : '')}</p></div>`; }).join('')}</div>`;
  $('#paso').innerHTML = `<article class="paso final">
    <span class="eyebrow">Ejercicio completado</span>
    <h2>Has resuelto <span class="grad">${esc(ex.t)}</span></h2>
    ${f.code && !f.xpaths ? `<h3 class="fin-h">${esc(f.h)}</h3>${f.p ? `<p class="fin-p">${md(f.p)}</p>` : ''}${codeView(f.code, f.lang, f.num)}` : ''}
    ${salida}
    ${f.repaso ? `<h3 class="fin-h">Lo que tienes que llevarte</h3><ul class="fin-l">${f.repaso.map(t => `<li>${md(t)}</li>`).join('')}</ul>` : ''}
    <div class="acciones" style="justify-content:center">
      <button class="btn" id="f-home">Volver al inicio</button>
      <button class="btn ghost" id="f-again">Repetir este ejercicio</button>
      ${next ? `<button class="btn pri" id="f-next">Siguiente: ${esc(next.t)} →</button>` : ''}
    </div></article>`;
  $('#f-home').onclick = home;
  $('#f-again').onclick = () => { delete DB[ex.id]; exState(ex.id); save(); openEx(ex.id); };
  if (next) $('#f-next').onclick = () => openEx(next.id);
}

/* =====================================================================
   COMPROBACIÓN
   ===================================================================== */
function evaluate(s, st) {
  return s.kind === 'slots' ? checkSlots(s, st) : s.kind === 'code' ? checkCode(s, st) : checkZones(s, st);
}
function check(user) {
  const s = cur.steps[cur.i], st = stState();
  const r = evaluate(s, st);
  res = r;
  const E = exState(cur.ex.id);
  if (r.ok) {
    if (!E.solved.includes(cur.i)) E.solved.push(cur.i);
    if (!r.items.length) r.items = ['Todo en su sitio.'];
  } else if (user) st.tries++;
  save(); render();
  const fb = $('#fb'); if (fb && user) fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function checkZones(s, st) {
  const items = [], bad = new Set(), badZones = new Set();
  s.zones.forEach(z => {
    const inside = s.chips.filter(c => st.place[c.id] === z.id);
    const need = z.expect.slice();
    inside.forEach(c => {
      const k = need.indexOf(c.label);
      if (k >= 0) need.splice(k, 1);
      else { bad.add(c.id); badZones.add(z.id); items.push('**' + c.label + '** no va en «' + z.label + '». ' + (c.why || '')); }
    });
  });
  const pool = s.chips.filter(c => !st.place[c.id]);
  if (pool.length) items.push('Te quedan ' + pool.length + ' ficha' + (pool.length > 1 ? 's' : '') + ' sin colocar' + (pool.length <= 6 ? ': ' + pool.map(c => '«' + c.label + '»').join(', ') : '') + '.');
  const ok = !items.length;
  if (ok) items.push(...(s.recap || s.chips.filter(c => c.why).map(c => '**' + c.label + '**: ' + c.why)));
  return { ok, items, bad, badZones };
}

function slotOk(sl, v) { return Array.isArray(sl.expect) ? sl.expect.includes(v) : v === sl.expect; }
function checkSlots(s, st) {
  const items = [], bad = new Set();
  s.slots.forEach(sl => {
    const v = st.slots[sl.id];
    if (!v) { bad.add(sl.id); items.push('Falta poner una ficha en: «' + plano(sl.txt) + '»'); }
    else if (!slotOk(sl, v)) { bad.add(sl.id); items.push((sl.bad && sl.bad[v]) || ('«' + plano(sl.txt) + '»: no es **' + v + '**. ' + (sl.why || ''))); }
  });
  const ok = !items.length;
  if (ok) s.slots.forEach(sl => items.push('**' + st.slots[sl.id] + '**: ' + (sl.why || plano(sl.txt))));
  return { ok, items, bad, badZones: new Set() };
}

/* Huecos de código. Si el paso se ejecuta (XPath o XSLT), lo que manda es el resultado. */
function holeVerdicts(s, st) {
  const out = {};
  const sets = {};
  s.holeIds.forEach(h => {
    const c = s.chips.find(c => st.place[c.id] === 'h:' + h);
    const H = s.holes[h];
    if (!c) { out[h] = { empty: true }; return; }
    if (H.set) { (sets[H.set] = sets[H.set] || []).push([h, c]); return; }
    out[h] = { c, ok: H.ok.includes(c.label) };
  });
  /* Huecos intercambiables: vale cualquier orden de las piezas del grupo */
  Object.values(sets).forEach(arr => {
    const need = arr.map(([h]) => s.holes[h].ok[0]);
    arr.forEach(([h, c]) => { const k = need.indexOf(c.label); if (k >= 0) { need.splice(k, 1); out[h] = { c, ok: true }; } else out[h] = { c, ok: false }; });
  });
  return out;
}
function holeMsg(s, h, c) {
  const H = s.holes[h];
  const where = s.holeIds.find(o => o !== h && (s.holes[o].ok.includes(c.label)));
  let why = (H.bad && H.bad[c.label]) || '';
  if (!why && where) why = 'Esta pieza es buena, pero va en ' + s.holes[where].que + '.';
  /* Pieza falsa pensada para otro hueco: su explicación no sirve aquí */
  const otro = !why && s.holeIds.find(o => o !== h && s.holes[o].bad && s.holes[o].bad[c.label]);
  if (otro) why = 'Esta pieza no es para este hueco: aquí va ' + H.que + '.';
  if (!why) why = c.why || 'No encaja en este hueco.';
  return '**' + cap(H.que) + '**: «' + c.label + '» no vale. ' + why;
}
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
function checkCode(s, st) {
  const items = [], bad = new Set(), badZones = new Set();
  const V = holeVerdicts(s, st);
  const empty = s.holeIds.filter(h => V[h].empty);
  let ok;
  if (s.run && !empty.length) {
    /* Se ejecuta con el XML de pantalla y con otro oculto: tiene que dar lo mismo que la solución con los dos */
    const mine = filled(s, st), sol = filled(s, st, true);
    let same = true, err = '';
    for (const n of [1, 2]) {
      if (s.run === 'xpath') {
        const a = xpRes(mine, s.xml, n), b = xpRes(sol, s.xml, n);
        if (a.error) { same = false; err = a.error; break; }
        if (!mismoResultado(a, b)) { same = false; break; }
      } else {
        const a = xsltRun(mine, s.xml, n), b = xsltRun(sol, s.xml, n);
        if (a.err) { same = false; err = a.err; break; }
        if (canon(a.caja) !== canon(b.caja)) { same = false; break; }
      }
    }
    ok = same;
    if (!ok) {
      if (err) items.push(s.run === 'xpath' ? 'Tu expresión no se puede ejecutar: ' + err : 'Tu hoja no se puede ejecutar: ' + err);
      s.holeIds.forEach(h => { if (!V[h].ok) { badZones.add('h:' + h); bad.add(V[h].c.id); items.push(holeMsg(s, h, V[h].c)); } });
      if (!err && items.length === 0) items.push(s.run === 'xpath' ? 'Tu expresión no devuelve lo que se pide. Compara el resultado de abajo con la pregunta.' : 'Tu hoja no saca lo mismo que la solución. Compara la tabla de abajo con lo que pide el enunciado.');
    } else if (s.holeIds.some(h => !V[h].ok)) {
      items.push('Tu versión no es igual que la de la solución, pero da el mismo resultado con los dos XML de prueba: vale.');
    }
  } else {
    if (empty.length) { empty.forEach(h => badZones.add('h:' + h)); items.push(empty.length === 1 ? 'Te queda un hueco vacío: ' + s.holes[empty[0]].que + '.' : 'Te quedan ' + empty.length + ' huecos vacíos.'); }
    s.holeIds.forEach(h => { if (!V[h].empty && !V[h].ok) { badZones.add('h:' + h); bad.add(V[h].c.id); items.push(holeMsg(s, h, V[h].c)); } });
    ok = !items.length;
  }
  if (ok) items.push(...codeRecap(s));
  return { ok, items, bad, badZones };
}
function codeRecap(s) {
  if (s.recap) return s.recap;
  const seen = new Set(), out = [];
  s.holeIds.forEach(h => {
    const H = s.holes[h], k = H.set || h;
    if (!H.why || seen.has(k)) return;
    seen.add(k);
    out.push('**' + cap(H.que) + '** → «' + H.ok[0] + '». ' + H.why);
  });
  return out;
}

/* Solución: coloca todo bien y explica */
function showSolution() {
  const s = cur.steps[cur.i], st = stState();
  st.place = {}; st.slots = {};
  if (s.kind === 'slots') s.slots.forEach(sl => (st.slots[sl.id] = Array.isArray(sl.expect) ? sl.expect[0] : sl.expect));
  else if (s.kind === 'code') {
    const used = new Set();
    s.holeIds.forEach(h => { const c = s.chips.find(c => c.label === s.holes[h].ok[0] && !used.has(c.id)); used.add(c.id); st.place[c.id] = 'h:' + h; });
  } else {
    const used = new Set();
    s.zones.forEach(z => z.expect.forEach(l => { const c = s.chips.find(c => c.label === l && !used.has(c.id)); if (c) { used.add(c.id); st.place[c.id] = z.id; } }));
  }
  const r = evaluate(s, st);
  const E = exState(cur.ex.id);
  if (!E.solved.includes(cur.i)) E.solved.push(cur.i);
  res = { ...r, sol: true, ok: true };
  save(); render();
  toast('Solución puesta. Léela con calma y sigue cuando quieras.');
}

/* =====================================================================
   ARRASTRAR Y SOLTAR (puntero, táctil, clic y teclado), como en TutorBD
   ===================================================================== */
let drag = null, ghost = null, justDragged = false, hoverEl = null;

document.addEventListener('pointerdown', e => {
  if (e.button !== 0 || !cur) return;
  if (e.target.closest('[data-clear]')) return;
  const d = e.target.closest('[data-drag]');
  if (!d) return;
  drag = { el: d, x: e.clientX, y: e.clientY, moved: false, payload: d.dataset.drag };
});
document.addEventListener('pointermove', e => {
  if (!drag) return;
  if (!drag.moved) {
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
    drag.moved = true;
    const o = drag.el.getBoundingClientRect();
    drag.ox = drag.x - o.left; drag.oy = drag.y - o.top;
    ghost = drag.el.cloneNode(true);
    ghost.classList.add('fantasma'); ghost.classList.remove('sel');
    ghost.style.width = o.width + 'px';
    ghost.style.transform = `translate(${o.left}px, ${o.top}px)`;
    document.body.append(ghost);
    if (!drag.payload.startsWith('t|')) drag.el.classList.add('origen');
    document.body.style.cursor = 'grabbing';
  }
  e.preventDefault();
  drag.vy = e.clientY < 90 ? -14 : e.clientY > innerHeight - 70 ? 14 : 0;
  if (drag.vy && !drag.auto) drag.auto = setInterval(() => { if (drag && drag.vy) scrollBy(0, drag.vy); }, 16);
  ghost.style.transform = `translate(${e.clientX - drag.ox}px, ${e.clientY - drag.oy}px)`;
  const t = targetAt(e.clientX, e.clientY);
  const el = t ? t.zoneEl : null;
  if (hoverEl !== el) { if (hoverEl) hoverEl.classList.remove('hover-dz'); hoverEl = el; if (el) el.classList.add('hover-dz'); }
}, { passive: false });
document.addEventListener('pointerup', e => {
  if (!drag) return;
  clearInterval(drag.auto);
  if (drag.moved) {
    const t = targetAt(e.clientX, e.clientY);
    ghost.remove(); ghost = null; document.body.style.cursor = '';
    if (hoverEl) hoverEl.classList.remove('hover-dz'); hoverEl = null;
    drag.el.classList.remove('origen');
    justDragged = true; setTimeout(() => (justDragged = false), 50);
    const p = drag.payload; drag = null;
    if (t) doDrop(p, t); else render();
  } else drag = null;
});
document.addEventListener('pointercancel', () => { if (drag) clearInterval(drag.auto); if (ghost) ghost.remove(); ghost = null; if (drag) drag.el.classList.remove('origen'); drag = null; document.body.style.cursor = ''; if (hoverEl) hoverEl.classList.remove('hover-dz'); hoverEl = null; });

function targetAt(x, y) {
  const el = document.elementFromPoint(x, y);
  if (!el) return null;
  const chipEl = el.closest('[data-chip]');
  const zoneEl = el.closest('[data-zone]');
  if (!zoneEl) return null;
  return { chipEl, zoneEl, chip: chipEl && chipEl.dataset.chip, zone: zoneEl.dataset.zone, group: zoneEl.dataset.group };
}

/* Teclado: las zonas y huecos se enfocan con Tab; Enter o Espacio sueltan ahí lo seleccionado */
document.addEventListener('keydown', e => {
  if (!cur || (e.key !== 'Enter' && e.key !== ' ')) return;
  const z = e.target.closest && e.target.closest('[data-zone]');
  if (!z || e.target !== z) return;
  e.preventDefault();
  if (selected) doDrop(selected, { zone: z.dataset.zone, group: z.dataset.group });
  else toast('Primero elige una ficha (Tab hasta ella y Enter).');
});

document.addEventListener('click', e => {
  if (!cur || justDragged) return;
  const cl = e.target.closest('[data-clear]');
  if (cl) {
    if (selected && selected.startsWith('t|')) { const z = cl.closest('[data-zone]'); doDrop(selected, { zone: z.dataset.zone, group: z.dataset.group }); return; }
    const st = stState(); delete st.slots[cl.dataset.clear]; changed(); return;
  }
  const d = e.target.closest('[data-drag]');
  const chipEl = e.target.closest('[data-chip]');
  const zoneEl = e.target.closest('[data-zone]');
  if (d && d.dataset.drag.startsWith('t|')) { selected = selected === d.dataset.drag ? null : d.dataset.drag; render(); if (selected) toast('Ahora toca el hueco donde va.'); return; }
  if (chipEl) {
    const id = chipEl.dataset.chip, st = stState();
    if (selected && selected !== 'c|' + id && zoneEl && zoneEl.dataset.zone !== 'pool') { doDrop(selected, { zone: zoneEl.dataset.zone }); return; }
    if (st.place[id]) { delete st.place[id]; selected = null; changed(); return; }
    selected = selected === 'c|' + id ? null : 'c|' + id; render();
    if (selected) toast(cur.steps[cur.i].kind === 'code' ? 'Ahora toca el hueco donde va.' : 'Ahora toca el recuadro donde va.');
    return;
  }
  if (zoneEl && selected) doDrop(selected, { zone: zoneEl.dataset.zone, group: zoneEl.dataset.group });
});

function doDrop(payload, t) {
  const s = cur.steps[cur.i], st = stState();
  selected = null;
  if (payload.startsWith('c|')) {
    const id = payload.slice(2), zone = t.zone;
    if (!zone) return render();
    if (zone === 'pool') { delete st.place[id]; return changed(); }
    if (zone.startsWith('h:')) {
      if (s.kind !== 'code') return render();
      /* Un hueco guarda una sola pieza: la que hubiera vuelve al montón (o al hueco de donde venía la nueva) */
      const prev = s.chips.find(c => st.place[c.id] === zone && c.id !== id);
      const from = st.place[id];
      if (prev) { if (from && from.startsWith('h:')) st.place[prev.id] = from; else delete st.place[prev.id]; }
      st.place[id] = zone;
      return changed();
    }
    if (!(s.zones || []).some(z => z.id === zone)) { toast('Esa ficha va dentro de un recuadro.'); return render(); }
    st.place[id] = zone;
    return changed();
  }
  /* t|grupo|valor: el valor puede llevar | (como «(telefono | email)»), así que se corta solo en las dos primeras */
  const [, group, ...resto] = payload.split('|'), v = resto.join('|');
  if (t.zone && t.group) {
    if (t.group !== group) { toast('Ahí va una ficha de «' + t.group + '».'); return render(); }
    st.slots[t.zone] = v;
    return changed();
  }
  toast('Suelta la ficha en un hueco.');
  render();
}
function changed() { res = null; save(); render(); }

/* =====================================================================
   ARRANQUE
   ===================================================================== */
/* Tema: ?tema=light|dark (lo pasa el menú de repaso) > elección guardada > claro */
const IC_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const IC_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
let tema = (() => {
  const q = new URLSearchParams(location.search).get('tema');
  if (q === 'light' || q === 'dark') return q;
  try { const s = localStorage.getItem(T.temaKey); if (s === 'light' || s === 'dark') return s; } catch (e) { /* sin almacenamiento */ }
  return 'light';
})();
function aplicarTema() {
  document.documentElement.dataset.tema = tema === 'light' ? 'claro' : 'oscuro';
  const b = $('#tema-btn');
  b.innerHTML = tema === 'light' ? IC_MOON : IC_SUN;
  b.title = tema === 'light' ? 'Pasar a tema oscuro' : 'Pasar a tema claro';
}
$('#tema-btn').addEventListener('click', () => {
  tema = tema === 'light' ? 'dark' : 'light';
  try { localStorage.setItem(T.temaKey, tema); } catch (e) { /* sin almacenamiento */ }
  aplicarTema();
});
aplicarTema();

$('#home-btn').addEventListener('click', () => home());
/* Para las pruebas automáticas: lo justo para recorrer los pasos sin tocar el estado por dentro */
window.__tutor = { EXS, filled, xpRes, xsltRun, evaluate, holeVerdicts };
/* ?grupo=<id>: si existe ese grupo, la portada se abre en él. Otros parámetros (v, embed…) no cambian nada. */
const grupoURL = new URLSearchParams(location.search).get('grupo');
home(T.grupos.some(([g]) => g === grupoURL) ? grupoURL : null);
})();
