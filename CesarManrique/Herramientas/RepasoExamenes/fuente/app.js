// Menú general de repaso de exámenes. Rutas por hash:
//   #/                      inicio: carrusel con las asignaturas
//   #/PRO                   una asignatura (apartado Examen)
//   #/PRO/resumen           una asignatura en el apartado Resumen (también examen | ayuda)
//   #/PRO/ut2/creador       el creador de ese examen, dentro del menú
//   #/PRO/ut3/real/0        el examen real n.º 0 de ese examen
//   #/PRO/ut2/repaso/0      el resumen n.º 0 de ese examen
//   #/BAE/ut5/ayuda/0       la ayuda n.º 0 de ese examen (TutorBD…)
//   #/DJK/ut1/ejercicio/d-2 un ejercicio suelto de ese examen, en su creador (apartado Ejercicios)
'use strict';
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LS = 'concep.repasoExamenes.tema';
// Si alguien ya pulsó la luna, se respeta; si no, sigue el tema del sistema
const leerTema = () => {
  try { const t = localStorage.getItem(LS); if (t === 'light' || t === 'dark') return t; } catch (e) { /* sin almacenamiento */ }
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};
// Versión de esta publicación (la pone build.js): los creadores se piden con ella y la caché sirve hasta la siguiente
const VERSION = '__VERSION__';
// Pantalla táctil sin ratón: el carrusel no gira solo
const tactil = () => matchMedia('(pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches;
const guardarTema = t => { try { localStorage.setItem(LS, t); } catch (e) { /* sin almacenamiento: no pasa nada */ } };
let tema = leerTema();
const sinMovimiento = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const IC = {
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 5v14M15 5v14"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4l13 8-13 8z"/></svg>',
  examen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 11l2 2 4-4M9 17h6"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
  ayuda: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6"/></svg>',
  ejer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  lupa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  vacio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>'
};
// Ilustración de cada asignatura (viewBox 200×200, trazo con currentColor)
const ARTE = {
  BAE: '<ellipse cx="78" cy="46" rx="50" ry="16"/><path d="M28 46v84c0 9 22 16 50 16s50-7 50-16V46"/><path d="M28 74c0 9 22 16 50 16s50-7 50-16M28 102c0 9 22 16 50 16s50-7 50-16"/><rect x="116" y="118" width="70" height="54" rx="6"/><path d="M116 136h70M116 154h70M139 118v54M162 118v54"/>',
  ITK: '<path d="M78 22l50 18v40c0 34-22 58-50 70-28-12-50-36-50-70V40z"/><path d="M78 62v44M56 84h44"/><path d="M96 168h22l10-22 14 40 10-26 10 8h22"/>',
  ETS: '<circle cx="46" cy="36" r="11"/><circle cx="46" cy="164" r="11"/><circle cx="118" cy="86" r="11"/><path d="M46 47v106M118 97c0 30-72 20-72 46"/><circle cx="150" cy="150" r="17"/><path d="M150 122v10M150 168v10M122 150h10M168 150h10M130 130l7 7M163 163l7 7M130 170l7-7M163 137l7-7"/>',
  IKL: '<path d="M30 28h96a12 12 0 0 1 12 12v44a12 12 0 0 1-12 12H72l-24 20V96H30a12 12 0 0 1-12-12V40a12 12 0 0 1 12-12z"/><path d="M92 112h78a12 12 0 0 1 12 12v34a12 12 0 0 1-12 12h-10v18l-22-18H92a12 12 0 0 1-12-12v-34a12 12 0 0 1 12-12z"/><text x="48" y="74" font-family="Arial, sans-serif" font-weight="700" font-size="34" fill="currentColor" stroke="none">Hi!</text><text x="104" y="152" font-family="Arial, sans-serif" font-weight="700" font-size="28" fill="currentColor" stroke="none">Aa</text>',
  DJK: '<path d="M50 96a26 26 0 0 1 2-52 34 34 0 0 1 64-8 26 26 0 0 1 18 60z"/><circle cx="36" cy="160" r="10"/><circle cx="100" cy="176" r="10"/><circle cx="166" cy="150" r="10"/><path d="M60 96l-20 54M92 96l6 70M120 96l40 46M46 160l44 14M110 174l46-20"/>',
  SSF: '<rect x="24" y="26" width="100" height="36" rx="7"/><rect x="24" y="72" width="100" height="36" rx="7"/><rect x="24" y="118" width="100" height="36" rx="7"/><path d="M40 44h4M40 90h4M40 136h4M84 44h26M84 90h26M84 136h26"/><rect x="138" y="124" width="46" height="46" rx="7"/><path d="M150 124v-10M172 124v-10M150 170v10M172 170v10M138 136h-10M138 158h-10M184 136h10M184 158h10"/>',
  PRO: '<rect x="16" y="26" width="140" height="102" rx="11"/><path d="M16 48h140"/><circle cx="30" cy="37" r="3"/><circle cx="42" cy="37" r="3"/><path d="M44 70l-12 12 12 12M62 70h56M62 86h38M62 102h64"/><path d="M128 146h46v22a23 23 0 0 1-46 0z"/><path d="M174 152h6a9 9 0 0 1 0 18h-6"/><path d="M140 134c0-6 6-6 6-12M156 134c0-6 6-6 6-12"/>',
  LND: '<path d="M58 34L22 70l36 36M118 34l36 36-36 36M98 26L78 114"/><circle cx="120" cy="142" r="9"/><circle cx="76" cy="178" r="8"/><circle cx="120" cy="178" r="8"/><circle cx="164" cy="178" r="8"/><path d="M120 151v19M114 148l-32 24M126 148l32 24"/>'
};
const arte = (id, cls) => ARTE[id] ? '<svg class="' + cls + '" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + ARTE[id] + '</svg>' : '';
const mezclar = (hex, otro, p) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * p + parseInt(otro.slice(i, i + 2), 16) * (1 - p)).toString(16).padStart(2, '0')).join('');
const svgUrl = (w, h, color, cuerpo) => 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" color="' + color + '" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' + cuerpo + '</svg>') + '")';
// Fondo de la página de una asignatura: su ilustración repetida
const fondoAsig = (id, color) => svgUrl(320, 320, color, '<g transform="translate(18 18) scale(.62)">' + ARTE[id] + '</g><g opacity=".7" transform="translate(178 170) scale(.5) rotate(-14 100 100)">' + ARTE[id] + '</g>');
// Fondo de la portada: las 8 ilustraciones, cada una con su color
const fondoPortada = oscuroTema => svgUrl(720, 360, '#000', ASIGNATURAS.map((a, k) =>
  '<g color="' + (oscuroTema ? mezclar(a.color, '#ffffff', .6) : a.color) + '" transform="translate(' + (24 + (k % 4) * 176 + (k >= 4 ? 70 : 0)) % 720 + ' ' + (24 + Math.floor(k / 4) * 178) + ') scale(.62) rotate(' + (k % 2 ? 10 : -8) + ' 100 100)">' + ARTE[a.id] + '</g>').join(''));
const LOCKUP = '<a class="c-lockup" href="#/" aria-label="Inicio"><svg class="c-rotulo" viewBox="0 0 745 126" role="img" aria-label="CONCEP"><use href="#concep-rotulo"/></svg><svg class="c-sim" viewBox="0 0 200 200" aria-hidden="true"><use href="#concep-simbolo"/></svg></a>';

// Texto legible sobre el color de la asignatura (blanco o negro según su luminancia)
function lum(hex) {
  const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
  return .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
}
function tinta(hex) { const L = lum(hex); return (1.05) / (L + .05) >= (L + .05) / .05 ? '#FFFFFF' : '#0B0B0C'; }
// Los colores muy oscuros (DJK, SSF) se aclaran en el tema oscuro para que se vean sobre el negro
const oscuro = hex => lum(hex) < .09;
const varsColor = a => 'style="--c0:' + a.color + ';--t0:' + tinta(a.color) + '"' + (oscuro(a.color) ? ' data-oscuro' : '');
const ruta = r => encodeURI(r);
// Nombre unificado: «Creador de examen UT1–UT3», «Resumen del examen UT5» (o «… de teoría» si no hay unidad)
const nombreDoc = (e, tipo) => (tipo === 'creador' ? 'Creador de examen ' : 'Resumen del examen ') + (/^(UT|Unit)/.test(e.unidades) ? e.unidades : 'de ' + e.unidades.toLowerCase());
const nombreCompleto = a => a.nombre + (a.ciclo ? ' (' + a.ciclo + ')' : '');

// Los cuatro apartados de cada asignatura y qué va en cada uno
const SECCIONES = [
  { id: 'examen', titulo: 'Examen', ico: IC.examen, intro: 'Practica con exámenes como el de verdad: preguntas nuevas cada vez y corrección automática.',
    vacioT: 'Todavía no hay exámenes', vacioP: 'Cuando hagamos un creador de examen para esta asignatura, aparecerá aquí.' },
  { id: 'ejercicios', titulo: 'Ejercicios', ico: IC.ejer, intro: 'Aquí están los ejercicios de los exámenes por separado. Los compruebas con la misma corrección del examen y, si te atascas, puedes ver la solución.',
    vacioT: 'Todavía no hay ejercicios', vacioP: 'Cuando esta asignatura tenga un creador de examen, sus ejercicios aparecerán aquí.' },
  { id: 'resumen', titulo: 'Resumen', ico: IC.doc, intro: 'Lo que entra en cada examen en un PDF, con las preguntas más probables.',
    vacioT: 'Todavía no hay resúmenes', vacioP: 'Los resúmenes de examen en PDF de esta asignatura aparecerán aquí.' },
  { id: 'ayuda', titulo: 'Ayuda', ico: IC.ayuda, intro: 'Herramientas que te enseñan a hacer los ejercicios paso a paso.',
    vacioT: 'Todavía no hay ayudas', vacioP: 'Cuando haya un tutor o una herramienta de apoyo para esta asignatura, aparecerá aquí.' }
];
// Documentos de una asignatura, ya repartidos por apartado: { examen: [...], ejercicios: [...], resumen: [...], ayuda: [...] }
// Los ejercicios salen de ejercicios.js, que hace fuente-creadores/ejercicios/extraer.js leyendo los creadores
const EJ = typeof EJERCICIOS !== 'undefined' ? EJERCICIOS : {};
function documentos(a) {
  const d = Object.fromEntries(SECCIONES.map(s => [s.id, []]));
  a.examenes.forEach((e, i) => {
    if (e.creador) d.examen.push({ e, i, tipo: 'creador', j: 0, doc: e.creador, nombre: nombreDoc(e, 'creador') });
    if (e.creador) (EJ[e.creador.ruta.split('/').pop()] || []).forEach(r => d.ejercicios.push({ e, i, tipo: 'ejercicio', id: r[0], grupo: r[1], tema: r[2], nombre: r[3], n: r[4] || 0 }));
    (e.reales || []).forEach((p, j) => d.examen.push({ e, i, tipo: 'real', j, doc: p, nombre: p.titulo || 'Examen real' }));
    (e.repasos || []).forEach((p, j) => d.resumen.push({ e, i, tipo: 'repaso', j, doc: p, nombre: p.titulo || nombreDoc(e, 'repaso') }));
    (e.ayudas || []).forEach((p, j) => d.ayuda.push({ e, i, tipo: 'ayuda', j, doc: p, nombre: p.titulo || 'Ayuda' }));
  });
  return d;
}
// Nombre corto de un documento para listas: «UT2 · Java: …» o su título propio
// (una guía que vale para varios exámenes lleva sus unidades, para que no salga dos veces igual)
const etiquetaDoc = x => x.tipo === 'ayuda' ? x.nombre.split(' · ')[0] + ' · ' + x.e.unidades : x.tipo === 'real' || x.tipo === 'ejercicio' ? x.nombre : x.e.unidades + ' · ' + x.e.titulo;
const hrefDoc = (a, x) => '#/' + a.id + '/' + x.e.id + '/' + x.tipo + (x.tipo === 'creador' ? '' : '/' + (x.tipo === 'ejercicio' ? encodeURIComponent(x.id) : x.j));
/* ---------- progreso: lo que cada creador ya guarda en el navegador (mismo origen) ---------- */
const leerLS = k => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } };
// Solo notas de verdad: números (o texto numérico); null, booleanos y objetos no cuentan
const nums = l => Array.isArray(l) ? l.filter(x => typeof x === 'number' || (typeof x === 'string' && x.trim() !== '')).map(Number).filter(Number.isFinite) : [];
const cuenta = o => o && typeof o === 'object' ? Object.keys(o).length : 0;
// Creadores con historial = [notas] y fallos = {clave: veces}
const simple = p => () => ({ notas: nums(leerLS(p + 'hist')), fallos: cuenta(leerLS(p + 'fails')) });
const pro = k => () => { const d = leerLS(k) || {}; return { notas: nums((d.history || []).map(h => h && h.total)), fallos: Object.values(d.fallos || {}).filter(f => f && !f.resolved).length }; };
const PROGRESO = {
  'simulador.html': simple('ed_'), 'creadorExamen_UT4-5.html': simple('ets45_'),
  'creadorExamenITK_UT1-2.html': simple('itk_ut12_'), 'creadorExamenITK_UT3-5.html': simple('itk_ut35_'),
  'creadorExamenDJK_UT1.html': simple('djk_ut1_'), 'creadorExamenDJK_UT2.html': simple('djk_ut2_'),
  'creadorExamenSSF_UT2.html': simple('ssf_ut2_'), 'creadorExamenBAE_UT1-4.html': simple('bae_ut14_'),
  // Sin modo fallos: solo notas
  'creadorExamenBAE_UT5.html': () => ({ notas: nums((leerLS('bae_ut5_hist') || []).map(h => h && h.nota)), fallos: 0 }),
  'creadorExamenLND_UT1-2.html': () => ({ notas: nums(leerLS('lnd_ut1-2_hist')), fallos: 0 }),
  'creadorExamenLND_UT3.html': () => ({ notas: nums(leerLS('lnd_ut3_hist')), fallos: 0 }),
  // U1 guarda el más reciente primero
  'creadorExamenU1.html': () => { const d = leerLS('creadorExamenU1') || {}; return { notas: nums((d.historial || []).map(h => h && h.nota)).reverse(), fallos: cuenta(d.fallos) }; },
  'creadorExamenU2.html': pro('concep-examen-ut2-v1'), 'creadorExamenU3.html': pro('concep-examen-ut3-v1')
};
// { hechos, ultima, media (de los 5 últimos), fallos } o null si aún no hay nada
function progreso(e) {
  if (!e.creador) return null;
  const f = PROGRESO[e.creador.ruta.split('/').pop()];
  if (!f) return null;
  let r; try { r = f(); } catch (err) { return null; }
  const n = r.notas, ult = n.slice(-5);
  if (!n.length && !r.fallos) return null;
  return { hechos: n.length, ultima: n.length ? n[n.length - 1] : null, media: ult.length ? ult.reduce((s, x) => s + x, 0) / ult.length : null, fallos: r.fallos };
}
// Guarda notas este examen? (los creadores que no están en PROGRESO no se pueden recomendar: siempre parecerían sin hacer)
const conNotas = e => !!e.creador && !!PROGRESO[e.creador.ruta.split('/').pop()];
const nota = x => (Math.round(Math.max(0, x) * 10) / 10).toLocaleString('es-ES');
// Por debajo de 7 se redondea hacia abajo: un 6,96 no puede salir como «7» y a la vez pedir repaso
const notaMedia = m => nota(m < 7 ? Math.floor(m * 10 + 1e-6) / 10 : m);
const hrefFallos = (a, e) => '#/' + a.id + '/' + e.id + '/creador/fallos';

/* ---------- cuenta atrás: fecha 'DD-MM-AAAA' en un examen o en asignatura.proximo ---------- */
const fechaDe = s => { const m = /^(\d{1,2})-(\d{1,2})-(\d{4})$/.exec(String(s || '').trim()); return m ? new Date(+m[3], m[2] - 1, +m[1]) : null; };
const diasHasta = s => { const f = fechaDe(s); if (!f) return null; const h = new Date(); h.setHours(0, 0, 0, 0); return Math.round((f - h) / 864e5); };
const textoFalta = d => d === 0 ? 'Es hoy' : d === 1 ? 'Es mañana' : 'Faltan ' + d + ' días';
const fechaCorta = s => fechaDe(s).toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' });
// Fecha de una tarjeta: la cuenta atrás va en la cabecera; una fecha pasada («Fue el 25 nov») o escrita con palabras, entre las etiquetas
const chipFecha = s => { const d = diasHasta(s); return d != null && d >= 0 ? '<span class="ex-chip ex-cuenta' + (d <= 2 ? ' ya' : '') + '" title="' + esc(s) + '">' + textoFalta(d) + '</span>' : ''; };
const notaFecha = s => { const d = diasHasta(s); return !s || d >= 0 && d != null ? '' : d == null ? s : 'Fue el ' + fechaDe(s).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }); };
// Exámenes con fecha de hoy en adelante, el más cercano primero
function proximos() {
  const l = [];
  ASIGNATURAS.forEach(a => {
    a.examenes.forEach(e => { const d = diasHasta(e.fecha); if (d != null && d >= 0) l.push({ a, e, titulo: e.unidades + ' · ' + e.titulo, fecha: e.fecha, d, href: e.creador ? '#/' + a.id + '/' + e.id + '/creador' : '#/' + a.id }); });
    if (a.proximo) { const d = diasHasta(a.proximo.fecha); if (d != null && d >= 0) l.push({ a, titulo: a.proximo.titulo, fecha: a.proximo.fecha, d, href: '#/' + a.id }); }
  });
  return l.sort((x, y) => x.d - y.d);
}

/* ---------- preguntas de recuerdo de cada resumen (RECUERDO['ASIG/examen/n'], en fuente/recuerdo/) ---------- */
const LS_REC = 'concep.repasoExamenes.recuerdo';   // { clave: { índice: 1 sabía | 0 no sabía } }
const guardarRec = est => { try { localStorage.setItem(LS_REC, JSON.stringify(est)); } catch (e) { /* sin almacenamiento */ } };
const claveRec = (a, x) => a.id + '/' + x.e.id + '/' + x.j;
// Diálogo con el tema actual (va fuera de #app, así que lleva su propia clase de tema)
// `texto` entre comillas invertidas se muestra como código
const codigo = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
function dialogo(cls, html) {
  const d = document.createElement('dialog');
  d.className = themeClass() + ' dlg ' + cls;
  d.innerHTML = html;
  document.body.appendChild(d);
  const antes = document.activeElement;   // al cerrar, el foco vuelve a donde estaba
  d.addEventListener('close', () => { d.remove(); if (antes && antes.isConnected && antes.focus) antes.focus(); });
  d.addEventListener('click', ev => { if (ev.target === d) d.close(); });   // clic fuera de la caja
  d.showModal();
  return d;
}
function abrirRecuerdo(clave, titulo, primera) {
  const lista = typeof RECUERDO !== 'undefined' && RECUERDO[clave];
  if (!lista || !lista.length) return;
  let est = leerLS(LS_REC); if (!est || typeof est !== 'object' || Array.isArray(est)) est = {};
  const mio = est[clave] = est[clave] && typeof est[clave] === 'object' ? est[clave] : {};
  // Primero las que no sabías, luego las que no has visto, al final las que ya sabías (al azar dentro de cada grupo)
  const peso = i => mio[i] === 0 ? 0 : mio[i] === undefined ? 1 : 2;
  const ronda = () => { const o = lista.map((q, i) => i).sort(() => Math.random() - .5).sort((x, y) => peso(x) - peso(y)); return (primera != null ? [primera, ...o.filter(i => i !== primera)] : o).slice(0, 5); };
  let orden = ronda(), k = 0, bien = 0;
  const d = dialogo('rec', '<div class="dlg-caja" role="document"><header class="dlg-cab"><div><span class="eyebrow">Comprueba lo que recuerdas</span><h2>' + esc(titulo) + '</h2></div>' +
    '<button class="btn btn--ghost icon-btn" type="button" data-cerrar aria-label="Cerrar">' + IC.vacio.replace('<path', '<path transform="rotate(45 12 12)"') + '</button></header><div class="rec-cuerpo" aria-live="polite"></div></div>');
  const cuerpo = d.querySelector('.rec-cuerpo');
  const pintar = fase => {
    if (k >= orden.length) {
      cuerpo.innerHTML = '<p class="rec-fin"><b>' + bien + ' de ' + orden.length + '</b> ' + (bien === orden.length ? '¡Todas! Esto ya lo tienes.' : bien >= orden.length / 2 ? 'Vas bien. Las que no sabías saldrán primero la próxima vez.' : 'Repasa el resumen y vuelve a intentarlo: las que no sabías saldrán primero.') + '</p>' +
        '<div class="rec-acc"><button class="btn btn--primary" type="button" data-otra>' + IC.play + 'Otra ronda</button><button class="btn" type="button" data-cerrar>Cerrar</button></div>';
      cuerpo.querySelector('[data-otra]').focus();
      return;
    }
    const q = lista[orden[k]];
    cuerpo.innerHTML = '<div class="rec-n">Pregunta ' + (k + 1) + ' de ' + orden.length + '</div><p class="rec-p">' + codigo(q.p) + '</p>' +
      (fase === 'ver' ? '<div class="rec-r"><span class="mini">Respuesta</span><p>' + codigo(q.r) + '</p></div>' +
        '<div class="rec-acc"><button class="btn rec-si" type="button" data-sabia="1">La sabía</button><button class="btn rec-no" type="button" data-sabia="0">No la sabía</button></div>'
      : '<p class="rec-ayuda">Piensa la respuesta (o dila en voz alta) antes de mirarla.</p><div class="rec-acc"><button class="btn btn--primary" type="button" data-ver>Ver respuesta</button></div>');
    (cuerpo.querySelector('[data-ver]') || cuerpo.querySelector('[data-sabia]')).focus();
  };
  d.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-cerrar')) d.close();
    else if (b.hasAttribute('data-ver')) pintar('ver');
    else if (b.hasAttribute('data-sabia')) { const s = +b.dataset.sabia; mio[orden[k]] = s; bien += s; guardarRec(est); k++; pintar('pensar'); }
    else if (b.hasAttribute('data-otra')) { primera = null; orden = ronda(); k = 0; bien = 0; pintar('pensar'); }
  });
  pintar('pensar');
}

/* ---------- buscador: asignaturas, exámenes, resúmenes, preguntas de recuerdo y bancos de los creadores ---------- */
IC.buscar = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4.2-4.2"/></svg>';
const norm = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
let indiceBase = null, bancosPedidos = false;
function indice() {
  if (!indiceBase) {
    indiceBase = [];
    const add = (a, tipo, titulo, sub, extra) => indiceBase.push(Object.assign({ a, tipo, titulo, sub, txt: norm(titulo + ' ' + (sub || '')) }, extra));
    ASIGNATURAS.forEach(a => {
      add(a, 'Asignatura', a.nombre, a.id + (a.ciclo ? ' ' + a.ciclo : ''), { href: '#/' + a.id });
      const d = documentos(a);
      a.examenes.forEach(e => add(a, 'Examen', e.unidades + ' · ' + e.titulo, e.descripcion || '', { href: e.creador ? '#/' + a.id + '/' + e.id + '/creador' : '#/' + a.id }));
      d.resumen.forEach(x => add(a, 'Resumen', x.nombre, x.e.titulo + ' ' + (x.doc.nota || ''), { href: hrefDoc(a, x) }));
      d.ayuda.forEach(x => add(a, 'Ayuda', x.nombre, x.doc.nota || '', { href: hrefDoc(a, x) }));
      d.resumen.forEach(x => { const k = claveRec(a, x); ((typeof RECUERDO !== 'undefined' && RECUERDO[k]) || []).forEach((q, i) => add(a, 'Recuerda', q.p, x.e.unidades, { rec: k, i, recT: x.e.unidades + ' · ' + x.e.titulo })); });
    });
  }
  const l = indiceBase.slice();
  if (typeof BANCOS !== 'undefined') BANCOS.forEach(([id, ex, t]) => {
    const a = ASIGNATURAS.find(x => x.id === id), e = a && a.examenes.find(x => x.id === ex);
    if (e) l.push({ a, tipo: 'Pregunta de examen', titulo: t, sub: e.unidades, txt: norm(t), href: '#/' + a.id + '/' + e.id + '/creador' });
  });
  return l;
}
function pedirBancos(alListo) {
  if (typeof BANCOS !== 'undefined') return;
  if (bancosPedidos) return;
  bancosPedidos = true;
  const s = document.createElement('script');
  s.src = 'fuente/indice-bancos.js?v=' + VERSION;
  s.onload = alListo;
  s.onerror = () => { bancosPedidos = false; };
  document.head.appendChild(s);
}
const ORDEN_TIPO = { Asignatura: 0, Examen: 1, Resumen: 2, Ayuda: 2, Recuerda: 3, 'Pregunta de examen': 4 };
function abrirBuscador(texto) {
  const d = dialogo('busca', '<div class="dlg-caja" role="search"><div class="busca-cab">' + IC.buscar +
    '<input type="search" placeholder="Busca un tema: normalización, git, XPath, quemaduras…" aria-label="Buscar en la web de clase" autocomplete="off" spellcheck="false">' +
    '<button class="btn btn--ghost btn--sm" type="button" data-cerrar>Cerrar</button></div><p class="busca-info" aria-live="polite"></p><ul class="busca-lista"></ul></div>');
  const inp = d.querySelector('input'), ul = d.querySelector('.busca-lista'), info = d.querySelector('.busca-info');
  const buscar = () => {
    // Plurales: «quemaduras» encuentra «quemadura», «funciones» encuentra «función»
    const pal = norm(inp.value).split(/\s+/).filter(w => w.length > 1)
      .map(w => w.length > 4 && w.endsWith('es') ? w.slice(0, -2) : w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w);
    if (!pal.length) { ul.innerHTML = ''; info.textContent = 'Busca en las asignaturas, los exámenes, los resúmenes y las ' + (typeof BANCOS !== 'undefined' ? BANCOS.length + ' ' : '') + 'preguntas de los creadores.'; return; }
    const res = indice().filter(r => pal.every(w => r.txt.includes(w)))
      .sort((x, y) => ORDEN_TIPO[x.tipo] - ORDEN_TIPO[y.tipo] || x.txt.indexOf(pal[0]) - y.txt.indexOf(pal[0]));
    info.textContent = res.length ? res.length + (res.length === 1 ? ' resultado' : ' resultados') + (res.length > 40 ? ' (se ven los 40 primeros)' : '') : 'Nada con «' + inp.value.trim() + '». Prueba con otra palabra.';
    ul.innerHTML = res.slice(0, 40).map((r, k) => '<li><' + (r.rec ? 'button type="button" data-k="' + k + '"' : 'a href="' + r.href + '"') + ' class="busca-r" ' + varsColor(r.a) + '>' +
      '<span class="pend-sigla">' + r.a.id + '</span><span class="busca-t"><b>' + codigo(r.titulo) + '</b><small>' + esc(r.tipo + (r.sub ? ' · ' + r.sub : '')) + '</small></span></' + (r.rec ? 'button' : 'a') + '></li>').join('');
    ul._res = res;
  };
  inp.addEventListener('input', buscar);
  inp.addEventListener('keydown', ev => { if (ev.key === 'Enter') { const p = ul.querySelector('.busca-r'); if (p) { ev.preventDefault(); p.click(); } } });
  d.addEventListener('click', ev => {
    if (ev.target.closest('[data-cerrar]')) return d.close();
    const r = ev.target.closest('.busca-r'); if (!r) return;
    d.close();
    if (r.dataset.k != null) { const x = ul._res[+r.dataset.k]; abrirRecuerdo(x.rec, x.recT, x.i); }
  });
  pedirBancos(buscar);
  inp.value = texto || '';
  buscar();
  inp.focus();
}
document.addEventListener('keydown', ev => {
  if (ev.key === '/' && !ev.ctrlKey && !ev.metaKey && !document.querySelector('dialog[open]') && !/^(input|textarea|select)$/i.test((ev.target.tagName || '')) && !ev.target.isContentEditable) { ev.preventDefault(); abrirBuscador(); }
});

/* ---------- sin conexión: service worker en la raíz del sitio (lo escribe build.js en el repo) ---------- */
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('../../../sw.js', { scope: '../../../' }).catch(() => { /* sin sw: la web va igual */ });
const marcarRed = () => document.body.classList.toggle('sin-red', !navigator.onLine);
addEventListener('online', marcarRed); addEventListener('offline', marcarRed); marcarRed();

const seccionDe = tipo => tipo === 'repaso' ? 'resumen' : tipo === 'ayuda' ? 'ayuda' : tipo === 'ejercicio' ? 'ejercicios' : 'examen';
const sinTildes = norm;
// Resumen de los ejercicios por tipo para la ficha del carrusel: «Test por temas · 9»
const tiposDe = l => { const m = new Map(); l.forEach(x => m.set(x.grupo, (m.get(x.grupo) || 0) + 1)); return [...m].map(([t, n]) => t + ' · ' + n); };

function themeClass() { return tema === 'light' ? 'concep' : 'concep-dark'; }
// Los oyentes de window de cada vista se quitan al cambiar de vista
let ctlVista = null;
const sig = () => ({ signal: ctlVista.signal });
function mount(html, asig) {
  if (ctlVista) ctlVista.abort();
  ctlVista = new AbortController();
  document.body.classList.toggle('claro', tema === 'light');
  const root = document.createElement('div');
  root.className = themeClass() + (asig ? ' en-asig' : '');
  if (asig) { root.style.setProperty('--asig0', asig.color); root.style.setProperty('--asig-tinta0', tinta(asig.color)); root.style.setProperty('--asig-contra0', tinta(asig.color) === '#FFFFFF' ? '#000' : '#fff'); if (oscuro(asig.color)) root.dataset.oscuro = ''; }
  if (asig && ARTE[asig.id]) { root.style.setProperty('--arte-claro', fondoAsig(asig.id, asig.color)); root.style.setProperty('--arte-oscuro', fondoAsig(asig.id, mezclar(asig.color, '#ffffff', .55))); }
  else { root.style.setProperty('--arte-claro', fondoPortada(false)); root.style.setProperty('--arte-oscuro', fondoPortada(true)); }
  root.innerHTML = html;
  app.replaceChildren(root);
}
function topBar(centro, derecha) {
  return '<header class="top">' + LOCKUP + '<span class="sep" aria-hidden="true"></span>' + centro + '<div class="grow"></div><div class="acc">' + (derecha || '') +
    '<button class="btn btn--ghost icon-btn" type="button" data-buscar title="Buscar (tecla /)" aria-label="Buscar en la web de clase">' + IC.buscar + '</button>' +
    '<button class="btn btn--ghost icon-btn" data-tema title="Cambiar tema" aria-label="Cambiar tema claro u oscuro">' + (tema === 'light' ? IC.moon : IC.sun) + '</button></div></header>';
}
function pestanas(actual) {
  return '<nav class="qtabs" aria-label="Asignaturas">' + ASIGNATURAS.map(a =>
    '<a class="qtab" href="#/' + a.id + '" ' + varsColor(a) + ' aria-current="' + (a.id === actual) + '" title="' + esc(nombreCompleto(a)) + '"><span class="dot"></span>' + a.id + '</a>').join('') + '</nav>';
}

/* ================= inicio: carrusel de asignaturas ================= */
const LS_CARR = 'concep.repasoExamenes.carrusel';
// Palanca de tragaperras (oculta hasta el secreto): brazo con bola que gira sobre el eje del soporte
const PALANCA = '<button class="palanca" type="button" hidden aria-label="Tirar de la palanca">' +
  '<span class="pal-soporte" aria-hidden="true"></span><span class="pal-brazo" aria-hidden="true"><span class="pal-bola"></span></span><span class="pal-eje" aria-hidden="true"></span></button>';
// Lluvia de monedas por encima de toda la página; al acabar se borra sola y llama a fin()
// Sonido de casino sintetizado con Web Audio (sin ficheros): swing de fondo mientras la palanca está fuera,
// clic de ruleta al pasar cada tarjeta, tirón de palanca y fanfarria con monedas. Solo suena tras el secreto.
const Casino = (() => {
  let ctx = null, master = null, musica = null, ruido = null, reloj = 0, sig = 0, paso = 0, apagar = 0;
  const BPM = 132, NEGRA = 60 / BPM, ESPERA_MS = 30000;   // sin tirar en 30 s, la música se apaga
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  // Progresión I6 – vi7 – ii7 – V7 en do, tipo lounge de casino (raíz MIDI + intervalos)
  const PROG = [[48, [0, 4, 7, 9]], [45, [0, 3, 7, 10]], [50, [0, 3, 7, 10]], [43, [0, 4, 7, 10]]];
  const MELO = [[0, 2, 3, null, 2, 1, 3, null], [3, 2, 1, null, 0, 1, 2, 3], [0, 1, 2, 3, null, 3, 2, null], [3, 2, 1, 0, 1, null, 2, null]];
  function iniciar() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = .9;
      const comp = ctx.createDynamicsCompressor();
      master.connect(comp); comp.connect(ctx.destination);
      musica = ctx.createGain(); musica.gain.value = 0; musica.connect(master);
      ruido = ctx.createBuffer(1, ctx.sampleRate * .5, ctx.sampleRate);
      const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend(); else if (reloj) ctx.resume(); });
    }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  }
  function nota(f, t, dur, { tipo = 'sine', vol = .2, ataque = .005, corte = 0, destino = master } = {}) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = tipo; o.frequency.value = f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + ataque); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    let ult = o;
    if (corte) { const fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = corte; o.connect(fl); ult = fl; }
    ult.connect(g); g.connect(destino);
    o.start(t); o.stop(t + dur + .05);
  }
  function chasquido(t, dur, { vol = .15, paso = 6000, tipo = 'highpass', destino = master } = {}) {
    const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = ruido; fl.type = tipo; fl.frequency.value = paso;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(fl); fl.connect(g); g.connect(destino);
    s.start(t, Math.random() * .4); s.stop(t + dur + .02);
  }
  // Un paso = una corchea con swing (2/3 + 1/3 de negra); 32 pasos = 4 compases
  function tocarPaso(p, t) {
    const [raiz, iv] = PROG[Math.floor(p / 8) % 4], e = p % 8, sigRaiz = PROG[(Math.floor(p / 8) + 1) % 4][0];
    if (e % 2 === 0) {
      const bajo = [raiz, raiz + iv[1], raiz + iv[2], sigRaiz + 1][e / 2];   // bajo caminante con aproximación cromática
      nota(hz(bajo - 12), t, NEGRA * .95, { tipo: 'triangle', vol: .32, corte: 900, destino: musica });
      chasquido(t, .09, { vol: e === 0 || e === 4 ? .05 : .03, paso: 8000, destino: musica });   // ride
    } else {
      chasquido(t, .04, { vol: .035, paso: 9000, destino: musica });   // charles con swing
    }
    if (e === 3 || e === 7) iv.forEach(x => nota(hz(raiz + 12 + x), t, .16, { tipo: 'square', vol: .028, corte: 1600, destino: musica }));   // golpes de acorde
    const m = MELO[Math.floor(p / 8) % 4][e];
    if (m != null) {   // campanita de tragaperras
      const f = hz(raiz + 24 + iv[m]);
      nota(f, t, .45, { vol: .07, destino: musica }); nota(f * 2, t, .2, { vol: .025, destino: musica });
    }
  }
  function programar() {
    while (sig < ctx.currentTime + .15) { tocarPaso(paso, sig); sig += NEGRA * (paso % 2 ? 1 / 3 : 2 / 3); paso++; }
  }
  // Sube la música (o la mantiene) y reinicia la cuenta de 30 s sin actividad
  function musicaOn() {
    if (!iniciar()) return;
    clearTimeout(apagar); apagar = setTimeout(musicaOff, ESPERA_MS);
    if (reloj) return;
    sig = ctx.currentTime + .08; paso = 0;
    musica.gain.cancelScheduledValues(ctx.currentTime); musica.gain.setValueAtTime(musica.gain.value, ctx.currentTime); musica.gain.linearRampToValueAtTime(.55, ctx.currentTime + .6);
    programar(); reloj = setInterval(programar, 25);
  }
  function musicaOff() {
    clearTimeout(apagar);
    if (!reloj || !ctx) return;
    const r = reloj; reloj = 0;
    musica.gain.cancelScheduledValues(ctx.currentTime); musica.gain.setValueAtTime(musica.gain.value, ctx.currentTime); musica.gain.linearRampToValueAtTime(0, ctx.currentTime + .8);
    setTimeout(() => { if (!reloj) clearInterval(r); }, 900);
  }
  return {
    activo: () => !!ctx && !!reloj,
    musicaOn, musicaOff,
    // Todo se calla de golpe (al salir de la portada)
    parar() { clearTimeout(apagar); if (reloj) { clearInterval(reloj); reloj = 0; } if (ctx) { musica.gain.cancelScheduledValues(ctx.currentTime); musica.gain.setValueAtTime(0, ctx.currentTime); } },
    palanca() {
      if (!iniciar()) return;
      const t = ctx.currentTime;
      for (let i = 0; i < 5; i++) chasquido(t + i * .035, .03, { vol: .18, paso: 2500 + i * 400 });   // trinquete
      nota(90, t + .2, .25, { tipo: 'triangle', vol: .5 }); chasquido(t + .2, .08, { vol: .25, paso: 600, tipo: 'lowpass' });   // golpe
    },
    tic() {   // clic de la ruleta al pasar una tarjeta
      if (!ctx) return;
      const t = ctx.currentTime;
      chasquido(t, .025, { vol: .22, paso: 3500 }); nota(1900, t, .03, { tipo: 'square', vol: .03 });
    },
    premio() {
      if (!iniciar()) return;
      const t = ctx.currentTime + .05;
      [72, 76, 79, 84, 88, 91].forEach((m, i) => nota(hz(m), t + i * .08, .25, { tipo: 'square', vol: .07, corte: 3500 }));   // arpegio
      [60, 64, 67, 72, 76].forEach(m => nota(hz(m), t + .5, 1.2, { tipo: 'sawtooth', vol: .05, ataque: .03, corte: 2400 }));   // acorde final
      for (let i = 0; i < 18; i++) {   // monedas tintineando
        const tc = t + .3 + Math.random() * 2.6;
        nota(1976, tc, .22, { vol: .06 }); nota(2637, tc + .045, .3, { vol: .05 });
      }
    }
  };
})();
function lluviaMonedas(a, fin) {
  const capa = document.createElement('div');
  capa.className = 'lluvia';
  capa.setAttribute('role', 'status');
  capa.innerHTML = '<div class="premio" style="--c0:' + a.color + '"><small>¡Premio!</small>' + esc(a.nombre) + '</div>';
  document.body.appendChild(capa);
  const premio = capa.firstChild;
  if (sinMovimiento()) { setTimeout(() => { capa.remove(); fin(); }, 2200); return; }
  premio.animate([{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1.06)', offset: .6 }, { opacity: 1, transform: 'scale(1)' }], { duration: 500, easing: 'ease-out' });
  let fino = 0;
  for (let i = 0; i < 70; i++) {
    const m = document.createElement('span'), t = 26 + Math.random() * 22;
    m.className = 'moneda';
    m.style.cssText = 'left:' + (Math.random() * 100).toFixed(1) + 'vw;width:' + t.toFixed(0) + 'px;height:' + t.toFixed(0) + 'px;font-size:' + (t * .5).toFixed(0) + 'px';
    capa.appendChild(m);
    const dur = 1600 + Math.random() * 1400, delay = Math.random() * 1300, giro = (Math.random() < .5 ? -1 : 1) * (180 + Math.random() * 540);
    const deriva = (Math.random() - .5) * 120;
    m.animate([{ transform: 'translate(0, -80px) rotate(0) rotateY(0)' }, { transform: 'translate(' + deriva.toFixed(0) + 'px, calc(100vh + 80px)) rotate(' + giro.toFixed(0) + 'deg) rotateY(' + (giro * 2).toFixed(0) + 'deg)' }],
      { duration: dur, delay, easing: 'cubic-bezier(.45, 0, .9, .6)', fill: 'both' });
    fino = Math.max(fino, dur + delay);
  }
  setTimeout(() => premio.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(-20px)' }], { duration: 400, fill: 'forwards' }), fino - 300);
  setTimeout(() => { capa.remove(); fin(); }, fino + 150);
}
/* ---------- Zona de repaso: progreso por asignatura, último documento y fondo topográfico ---------- */
// Nota media (0-10) de los simulacros de la asignatura; los que no se han hecho cuentan como 0.
// null si la asignatura no tiene ningún creador que guarde notas
function progresoAsig(a) {
  const con = a.examenes.filter(e => e.creador && PROGRESO[e.creador.ruta.split('/').pop()]);
  if (!con.length) return null;
  let suma = 0, hechos = 0;
  con.forEach(e => { const p = progreso(e); if (p && p.media != null) { suma += Math.max(0, Math.min(10, p.media)); hechos++; } });
  return { pct: Math.round(suma / (con.length * 10) * 100), hechos, total: con.length };
}
const LS_ULT = 'concep.repasoExamenes.ultimo';   // { h: hash, n: nombre, a: id de asignatura, t: fecha }
const haceTexto = t => {
  const m = Math.round((Date.now() - t) / 6e4);
  if (!(m >= 0)) return '';
  if (m < 2) return 'ahora mismo';
  if (m < 60) return 'hace ' + m + ' min';
  const h = Math.round(m / 60); if (h < 24) return 'hace ' + h + (h === 1 ? ' hora' : ' horas');
  const d = Math.round(h / 24); return d === 1 ? 'ayer' : 'hace ' + d + ' días';
};
// Curvas de nivel: anillos deformados con senos alrededor de tres cimas. Siempre igual (sin azar)
let TOPO = '';
function topoSVG() {
  if (TOPO) return TOPO;
  let d = '';
  [[1180, 230, 17, 1.15, .74, 0], [230, 820, 12, 1, .8, 1.7], [820, 1060, 8, 1.35, .6, 2.6]].forEach(([cx, cy, k, sx, sy, ph]) => {
    for (let i = 1; i <= k; i++) {
      const r = 22 + i * 30; let p = '';
      for (let s = 0; s <= 72; s++) {
        const t = s / 72 * Math.PI * 2;
        const rr = r * (1 + .14 * Math.sin(3 * t + i * .33 + ph) + .07 * Math.sin(5 * t - i * .21 + ph * 2) + .035 * Math.sin(11 * t + i));
        p += (s ? 'L' : 'M') + (cx + rr * Math.cos(t) * sx).toFixed(0) + ' ' + (cy + rr * Math.sin(t) * sy).toFixed(0);
      }
      d += '<path d="' + p + 'Z"' + (i % 5 === 0 ? ' class="maestra"' : '') + '/>';
    }
  });
  return (TOPO = '<svg class="topo" viewBox="0 0 1600 1200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + d + '</svg>');
}
/* ---------- qué repasar hoy: una sola recomendación, con su motivo ----------
   Orden: 1) examen en 14 días o menos, 2) el creador con más fallos, 3) la nota media más baja si no llega a 7,
   4) un examen sin hacer (cambia cada día), 5) todo hecho y bien: la nota más baja */
const PLAZO_HOY = 14;
function repasarHoy() {
  const todos = [];
  ASIGNATURAS.forEach(a => a.examenes.forEach(e => { if (conNotas(e)) todos.push({ a, e, p: progreso(e) }); }));
  if (!todos.length) return null;
  const falla = x => x.p ? x.p.fallos : 0, media = x => x.p && x.p.media != null ? x.p.media : null;
  const nFallos = n => n + (n === 1 ? ' fallo pendiente' : ' fallos pendientes');
  const con = (x, motivo, fallos) => ({ a: x.a, e: x.e, motivo, accion: fallos ? 'Repasar fallos' : 'Practicar',
    href: fallos ? hrefFallos(x.a, x.e) : '#/' + x.a.id + '/' + x.e.id + '/creador' });
  // Dentro de un grupo: primero los fallos, luego lo que está sin hacer y por último la nota más baja
  const elegir = l => l.slice().sort((x, y) => falla(y) - falla(x) || (media(x) == null ? -1 : media(x)) - (media(y) == null ? -1 : media(y)))[0];
  const prox = proximos().find(p => p.d <= PLAZO_HOY && todos.some(x => x.a === p.a && (!p.e || x.e === p.e)));
  if (prox) {
    const x = elegir(todos.filter(t => t.a === prox.a && (!prox.e || t.e === prox.e)));
    return con(x, (prox.d === 0 ? 'El examen es hoy' : prox.d === 1 ? 'El examen es mañana' : textoFalta(prox.d) + ' para el examen') + (falla(x) ? ' y tienes ' + nFallos(falla(x)) : ''), falla(x) > 0);
  }
  const f = todos.filter(falla).sort((x, y) => falla(y) - falla(x))[0];
  if (f) return con(f, 'Tienes ' + nFallos(falla(f)), true);
  const hechos = todos.filter(x => media(x) != null).sort((x, y) => media(x) - media(y));
  if (hechos.length && media(hechos[0]) < 7) return con(hechos[0], 'Tu media es ' + notaMedia(media(hechos[0])));
  const sin = todos.filter(x => media(x) == null), h = new Date();
  if (sin.length) return con(sin[Math.floor(Date.UTC(h.getFullYear(), h.getMonth(), h.getDate()) / 864e5) % sin.length], 'Aún no lo has practicado');
  return con(hechos[0], 'Es tu nota más baja: ' + notaMedia(media(hechos[0])));
}
function vistaInicio() {
  const tot = Object.fromEntries(SECCIONES.map(s => [s.id, 0]));
  const tarjetas = ASIGNATURAS.map((a, k) => {
    const d = documentos(a);
    SECCIONES.forEach(s => { tot[s.id] += d[s.id].length; });
    const pr = progresoAsig(a);
    return '<a class="slide" href="#/' + a.id + '" ' + varsColor(a) + ' data-k="' + k + '" aria-label="' + esc(nombreCompleto(a)) + '">' +
      '<span class="sigla">' + a.id + (a.ciclo ? '<small>' + a.ciclo + '</small>' : '') + '</span>' +
      '<span class="nom">' + esc(a.nombre) + '</span>' +
      '<span class="avance" title="Nota media de tus simulacros"><span class="barrita"><i style="width:' + (pr ? pr.pct : 0) + '%"></i></span>' +
        '<span class="avance-t">' + (pr ? (pr.hechos ? '<b>' + nota(pr.pct / 10) + '</b> de 10' : 'Sin empezar') : 'Sin simulacros') + '</span></span></a>';
  }).join('');
  // Próximos exámenes con su cuenta atrás
  const prox = proximos();
  // El próximo examen va en una sola línea: informa sin competir con la ruleta
  const p0 = prox[0], despues = prox.slice(1, 3);
  const bloqueProx = p0
    ? '<div class="prox"><a class="prox-a" href="' + p0.href + '" ' + varsColor(p0.a) + ' title="Repasar ' + p0.a.id + '"><span class="prox-l">Próximo examen</span><span class="pend-sigla">' + p0.a.id + '</span>' +
      '<b>' + esc(p0.titulo) + '</b><span class="prox-f">' + fechaCorta(p0.fecha) + '</span><mark>' + textoFalta(p0.d) + '</mark></a>' +
      (despues.length ? '<p class="prox-mas">Después: ' + despues.map(p => '<a href="' + p.href + '">' + p.a.id + ' · ' + esc(p.titulo) + '</a> (' + textoFalta(p.d).toLowerCase() + ')').join(', ') + '</p>' : '') + '</div>'
    : '';
  // Fallos pendientes de todos los creadores: un botón por examen que tenga alguno
  const pend = [];
  ASIGNATURAS.forEach(a => a.examenes.forEach(e => { const p = progreso(e); if (p && p.fallos) pend.push({ a, e, n: p.fallos }); }));
  const bloquePend = pend.length ? '<section class="pendientes" aria-labelledby="h-pend"><h2 id="h-pend" class="mini">Tus fallos pendientes</h2>' +
    '<p class="progreso-nota">Elige uno y repasa solo las preguntas que fallaste.</p><ul class="pend-lista">' +
    pend.map(({ a, e, n }) => '<li><a class="pend" href="' + hrefFallos(a, e) + '"><b>' + a.id + '</b>' +
      '<span class="pend-t">' + esc(e.unidades) + '</span><span class="pend-n"><strong>' + n + '</strong>' + (n === 1 ? ' fallo' : ' fallos') + '</span>' + IC.arrow + '</a></li>').join('') +
    '</ul></section>' : '';
  // Progreso de las 8 asignaturas en barras finas
  const bloqueProg = !ASIGNATURAS.some(a => (progresoAsig(a) || {}).hechos) ? '' : '<section class="progreso" aria-labelledby="h-prog"><h2 id="h-prog" class="mini">Tu progreso</h2>' +
    '<p class="progreso-nota">Nota media sobre 10 de tus simulacros en cada asignatura. Los que aún no has hecho cuentan como cero.</p><ul class="prog-lista">' +
    ASIGNATURAS.map(a => { const pr = progresoAsig(a);
      const txt = !pr ? 'Sin simulacros' : !pr.hechos ? 'Sin empezar' : nota(pr.pct / 10);
      return '<li><a class="prog" href="#/' + a.id + '" ' + varsColor(a) + ' title="' + esc(nombreCompleto(a)) + (pr ? ' · ' + pr.hechos + ' de ' + pr.total + ' simulacros practicados' : '') + '">' +
        '<b>' + a.id + '</b><span class="barrita"><i style="width:' + (pr ? pr.pct : 0) + '%"></i></span><span class="prog-v' + (pr && pr.hechos ? '' : ' nada') + '">' + txt + '</span></a></li>'; }).join('') +
    '</ul></section>';
  // Sigue donde lo dejaste: el último documento abierto en el visor
  const ult = leerLS(LS_ULT), aUlt = ult && typeof ult.h === 'string' && /^#\//.test(ult.h) && ASIGNATURAS.find(a => a.id === ult.a);
  const hoy = repasarHoy();
  const bloqueHoy = hoy ? '<a class="seguir hoy" href="' + hoy.href + '" ' + varsColor(hoy.a) + '><span class="antetitulo">Qué repasar hoy</span>' +
    '<span class="seguir-t"><span class="pend-sigla">' + hoy.a.id + '</span><b>' + esc(hoy.e.unidades + ' · ' + hoy.e.titulo) + '</b></span>' +
    '<span class="hoy-m">' + esc(hoy.motivo) + '</span><span class="hoy-ir">' + hoy.accion + IC.arrow + '</span></a>' : '';
  const bloqueUlt = aUlt && !(hoy && ult.h === hoy.href) ? '<a class="seguir" href="' + esc(ult.h) + '" ' + varsColor(aUlt) + '><span class="antetitulo">Sigue donde lo dejaste</span>' +
    '<span class="seguir-t"><span class="pend-sigla">' + aUlt.id + '</span><b>' + esc(String(ult.n || '')) + '</b></span><span class="seguir-c">' + haceTexto(+ult.t) + IC.arrow + '</span></a>' : '';
  const puntos = ASIGNATURAS.map((a, k) => '<button class="punto" type="button" data-ir="' + k + '" ' + varsColor(a) + ' aria-label="Ir a ' + esc(a.nombre) + '"><span class="dot"></span>' + a.id + '</button>').join('');
  mount(topBar('<div class="modulo"><span>1.º DAM · CIFP César Manrique</span></div>', '<button class="secreto" type="button" tabindex="-1" aria-hidden="true" data-secreto></button>') +
    topoSVG() +
    '<main class="page fade-in"><section class="hero"><div class="hero-txt"><h1>Zona de repaso</h1>' +
    '<p>' + tot.examen + ' exámenes de práctica, ' + tot.ejercicios + ' ejercicios, ' + tot.resumen + ' resúmenes y ' + tot.ayuda + ' guías paso a paso.</p></div>' +
    '<div class="hero-lado">' + bloqueProx +
    '<button class="busca-falsa" type="button" data-buscar>' + IC.buscar + '<span>Busca un tema<i>: normalización, git, XPath…</i></span><kbd>/</kbd></button></div></section>' +
    (bloqueHoy || bloqueUlt ? '<div class="accesos">' + bloqueHoy + bloqueUlt + '</div>' : '') +
    '<section class="carrusel" aria-roledescription="carrusel" aria-labelledby="h-asigs">' +
      '<div class="carr-cab"><h2 id="h-asigs">Asignaturas <span class="pos" aria-live="polite"></span></h2>' +
      '<div class="carr-flechas"><button class="btn icon-btn" type="button" data-auto></button><button class="btn icon-btn" type="button" data-mover="-1" aria-label="Asignatura anterior">' + IC.back + '</button>' +
      '<button class="btn icon-btn" type="button" data-mover="1" aria-label="Asignatura siguiente">' + IC.next + '</button></div></div>' +
      '<div class="escena" tabindex="0" aria-label="Asignaturas: usa las flechas para girar">' +
        '<div class="fondo" aria-hidden="true"></div><div class="aro">' + tarjetas + '</div>' + PALANCA + '</div>' +
      '<div class="puntos" role="group" aria-label="Ir a una asignatura">' + puntos + '</div>' +
      '<div class="ficha"></div>' +
    '</section>' + (bloqueProg || bloquePend ? '<div class="balance">' + bloqueProg + bloquePend + '</div>' : '') + '</main>');
  app.firstElementChild.classList.add('inicio');
  document.title = 'Zona de repaso · CONCEP';
  iniciarCarrusel();
}

// Aro 3D: las tarjetas van en círculo y cada una gira a su ángulo (no se gira el aro entero:
// con el aro de canto, Chrome deja de recibir clics en las tarjetas). «rot» es un número sin límite (vueltas infinitas);
// la tarjeta de delante es rot mod n.
function iniciarCarrusel() {
  const escena = app.querySelector('.escena'), aro = escena.querySelector('.aro');
  const slides = [...aro.querySelectorAll('.slide')], n = slides.length, paso = 360 / n;
  const puntos = [...app.querySelectorAll('.punto')];
  const pos = app.querySelector('.carrusel .pos'), btnAuto = app.querySelector('[data-auto]');
  const mod = k => ((k % n) + n) % n;
  let rot = 0, actual = -1, arr = null, tragarClic = false;
  let auto = !sinMovimiento() && !tactil(), pausa = false, timer = null, tirando = false;

  const fondo = escena.querySelector('.fondo'), ficha = app.querySelector('.ficha');
  const docs = ASIGNATURAS.map(documentos);
  // Pasa el color de la asignatura k a otro elemento (solo las variables, no la posición de la tarjeta)
  const colorDe = (el, k) => { const a = ASIGNATURAS[k]; el.style.setProperty('--c0', a.color); el.style.setProperty('--t0', tinta(a.color)); el.toggleAttribute('data-oscuro', oscuro(a.color)); };
  // Ficha de la asignatura de delante: accesos directos a sus cuatro apartados
  const pintarFicha = k => {
    const a = ASIGNATURAS[k], d = docs[k];
    colorDe(ficha, k);
    ficha.innerHTML = arte(a.id, 'marca') + '<div class="ficha-cab"><h3>' + esc(a.nombre) + (a.ciclo ? ' <small>' + esc(a.ciclo) + '</small>' : '') + '</h3>' +
      '<a class="btn btn--primary" href="#/' + a.id + '">Entrar en ' + a.id + ' ' + IC.arrow + '</a></div>' +
      '<div class="ficha-secs">' + SECCIONES.map((s, i) => {
        const lista = d[s.id];
        const caja = lista.length ? 'a' : 'div';   // un apartado vacío no lleva a ningún sitio
        return '<' + caja + ' class="fsec' + (lista.length ? '' : ' cero') + '" style="min-height:var(--s' + i + ',0)"' + (lista.length ? ' href="#/' + a.id + '/' + s.id + '"' : '') + '>' +
          '<span class="fsec-deco" aria-hidden="true">' + s.ico + '</span>' +
          '<span class="fsec-top"><span class="fsec-ico">' + s.ico + '</span><span class="fsec-n">' + (lista.length || '–') + '</span></span>' +
          '<b class="fsec-t">' + s.titulo + '</b>' +
          (lista.length ? '<ul class="fsec-lista">' + (s.id === 'ejercicios' ? tiposDe(lista) : lista.map(etiquetaDoc)).slice(0, 3).map(x => '<li>' + esc(x) + '</li>').join('') +
            ((s.id === 'ejercicios' ? tiposDe(lista) : lista).length > 3 ? '<li class="mas">y ' + ((s.id === 'ejercicios' ? tiposDe(lista) : lista).length - 3) + ' más</li>' : '') + '</ul>'
            : '<span class="fsec-vacio">Nada todavía</span>') +
          (lista.length ? '<span class="fsec-ir"><span>Ver ' + s.titulo.toLowerCase() + '</span>' + IC.arrow + '</span>' : '') + '</' + caja + '>';
      }).join('') + '</div>';
  };
  let w = 300;
  let mostrado = 0, anim = 0;   // posición que se ve ahora (puede ser fraccionaria) y animación en curso
  // La ficha reserva, parte por parte, el alto de la asignatura más larga (--h0 el nombre, --s0…--s3 los apartados):
  // al girar no se mueven ni las líneas ni los botones, y la página no da saltos con el scroll bajado
  const fijarAlto = () => {
    const vars = ['--h0', ...SECCIONES.map((s, i) => '--s' + i)], alto = vars.map(() => 0);
    vars.forEach(v => ficha.style.removeProperty(v));
    ficha.classList.add('midiendo');   // cada apartado con su alto propio, sin estirarse al de al lado
    for (let k = 0; k < n; k++) {
      pintarFicha(k);
      [ficha.querySelector('h3'), ...ficha.querySelectorAll('.fsec')].forEach((el, i) => { alto[i] = Math.max(alto[i], Math.ceil(el.getBoundingClientRect().height)); });
    }
    ficha.classList.remove('midiendo');
    vars.forEach((v, i) => ficha.style.setProperty(v, alto[i] + 'px'));
    if (actual >= 0) pintarFicha(actual);
  };
  const medir = () => { w = slides[0].offsetWidth; pintar(rot); fijarAlto(); };
  // Abanico: la de delante en el centro y el resto a los lados, giradas hacia dentro y más al fondo.
  // r puede ser fraccionario mientras se arrastra
  function pintar(r) {
    mostrado = r;
    slides.forEach((s, k) => {
      let o = ((k - r) % n + n) % n; if (o > n / 2) o -= n;   // distancia con signo a la de delante
      const d = Math.abs(o), sg = Math.sign(o);
      s.style.pointerEvents = d > 3.5 ? 'none' : '';
      const x = sg * (Math.min(d, 1) * w * .86 + Math.max(0, d - 1) * w * .6);
      s.style.transform = 'translateX(' + x.toFixed(1) + 'px) translateZ(' + (-Math.min(d, 3.5) * 120).toFixed(1) + 'px) rotateY(' + (sg * Math.min(d, 1) * 16).toFixed(2) + 'deg)';
      s.style.setProperty('--d', Math.min(1, d / 2).toFixed(3));
      s.style.setProperty('--f', Math.max(0, Math.min(1, 3.6 - d)).toFixed(3));   // la de detrás del todo se desvanece
      s.style.setProperty('--e', Math.max(0, Math.min(1, (d - 1) / 2)).toFixed(3));   // difuminado de las lejanas
      s.style.zIndex = String(100 - Math.round(d * 10));
    });
    const k = mod(Math.round(r));
    if (k !== actual) {
      if (actual !== -1 && (tirando || Casino.activo())) Casino.tic();
      actual = k;
      colorDe(fondo, k);
      // Las curvas de nivel del fondo toman el color de la asignatura de delante
      const raiz = app.firstElementChild, ca = ASIGNATURAS[k].color;
      raiz.style.setProperty('--topo-osc', oscuro(ca) ? mezclar(ca, '#ffffff', .45) : ca); raiz.style.setProperty('--topo-cla', mezclar(ca, '#000000', lum(ca) > .2 ? .6 : 1));
      pintarFicha(k);
      const marca = ficha.querySelector('.marca');
      if (!sinMovimiento() && marca.animate) marca.animate([{ opacity: 0, transform: 'translateX(40px) rotate(-8deg)' }, { opacity: 1, transform: 'rotate(-8deg)' }], { duration: 700, easing: 'cubic-bezier(.22, .9, .25, 1)' });
      slides.forEach((s, j) => { s.classList.toggle('activa', j === k); s.tabIndex = j === k ? 0 : -1; s.setAttribute('aria-hidden', String(j !== k)); });
      puntos.forEach((p, j) => p.setAttribute('aria-current', String(j === k)));
      pos.textContent = (k + 1) + ' / ' + n;
      try { sessionStorage.setItem(LS_CARR, String(k)); } catch (e) { /* nada */ }
      // Solo se desplaza la fila de puntos, nunca la página
      const fila = puntos[k].parentElement, p = puntos[k];
      const fr = fila.getBoundingClientRect(), pr = p.getBoundingClientRect();
      if (pr.left < fr.left || pr.right > fr.right) fila.scrollLeft += pr.left - fr.left - (fr.width - pr.width) / 2;
    }
  }
  // El giro se anima fotograma a fotograma: así cada tarjeta recorre el abanico y solo cambia de lado
  // por detrás, cuando ya es invisible (con una transición CSS cruzarían la pantalla en línea recta)
  // dur y potencia opcionales: con potencia alta la curva frena despacio al final, como una ruleta
  let animFin = 0, alAcabar = null;
  function animarA(dest, dur, potencia = 3) {
    cancelAnimationFrame(anim);
    const desde = mostrado, t0 = performance.now();
    if (dur == null) dur = Math.min(1300, 650 + Math.abs(dest - desde) * 130);
    if (sinMovimiento()) dur = 0;
    animFin = t0 + dur;
    const fotograma = t => {
      if (!escena.isConnected) return;
      const p = dur ? Math.min(1, (t - t0) / dur) : 1;
      pintar(desde + (dest - desde) * (1 - Math.pow(1 - p, potencia)));
      if (p < 1) anim = requestAnimationFrame(fotograma);
      else if (alAcabar) { const f = alAcabar; alAcabar = null; f(); }
    };
    anim = requestAnimationFrame(fotograma);
  }
  const girar = (r, dur, potencia) => { if (tirando && dur == null) return; rot = r; alAcabar = null; animarA(rot, dur, potencia); reprogramar(); };
  // Inercia al soltar: sigue a la velocidad del dedo y va frenando hasta pararse justo en una tarjeta.
  // La curva 1-(1-p)^3 empieza a 3·D/T tarjetas por ms: T se elige para que arranque a la velocidad del gesto
  const ROCE = 900;   // ms: cuanto más, más lejos llega con el mismo impulso
  const TOPE = 3;     // un gesto avanza como mucho 3 asignaturas (la palanca no pasa por aquí)
  // r0: dónde se suelta; inicio: dónde empezó el gesto. El tope cuenta el gesto entero (arrastre + inercia),
  // salvo que el arrastre a mano ya haya pasado de 3: entonces la inercia no añade nada
  const deslizar = (r0, v, inicio) => {
    v = Math.max(-.03, Math.min(.03, v));
    const base = Math.round(r0), ini = Math.round(inicio), lim = Math.max(TOPE, Math.abs(base - ini));
    let dest = Math.round(r0 + v * ROCE);
    if (dest === base && Math.abs(v) > .0012) dest += Math.sign(v);   // un tirón claro siempre pasa de tarjeta
    dest = ini + Math.max(-lim, Math.min(lim, dest - ini));
    const D = dest - r0;
    const T = D && Math.sign(D) === Math.sign(v) ? Math.max(350, Math.min(6000, 3 * D / v)) : 450;
    girar(dest, T, 3);
  };
  // Ir a la tarjeta k por el camino más corto
  const irA = k => { let dlt = mod(k - rot); if (dlt > n / 2) dlt -= n; girar(rot + dlt); };

  // Avance automático: cada 4 s; se para con el ratón encima, con el foco dentro o al arrastrar
  function reprogramar() {
    clearTimeout(timer);
    if (!escena.isConnected) return;   // vista desmontada: la cadena de giros se acaba aquí
    // Si aún está deslizando o la palanca la está girando, se espera a que pare
    if (auto && !pausa && !document.hidden) timer = setTimeout(() => (performance.now() < animFin || tirando ? reprogramar() : girar(rot + 1)), 4000);
    escena.classList.toggle('girando', auto && !pausa);
  }
  const pintarAuto = () => {
    if (!btnAuto) return;
    btnAuto.innerHTML = auto ? IC.pause : IC.play;
    btnAuto.setAttribute('aria-label', 'Giro automático');
    btnAuto.title = auto ? 'Parar el giro automático' : 'Activar el giro automático';
    btnAuto.setAttribute('aria-pressed', String(auto));
  };
  if (btnAuto) btnAuto.addEventListener('click', () => { auto = !auto; pintarAuto(); reprogramar(); });
  const carr = app.querySelector('.carrusel');
  carr.addEventListener('pointerenter', ev => { if (ev.pointerType === 'mouse') { pausa = true; reprogramar(); } });
  carr.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse') { pausa = false; reprogramar(); } });
  // Tocar el carrusel con el dedo o el lápiz para el giro automático (▶ lo vuelve a poner)
  carr.addEventListener('pointerdown', ev => {
    if (ev.pointerType !== 'mouse' && auto && !ev.target.closest('[data-auto]')) { auto = false; pintarAuto(); reprogramar(); }
  });
  carr.addEventListener('focusin', () => { pausa = true; reprogramar(); });
  carr.addEventListener('focusout', ev => { if (!carr.contains(ev.relatedTarget)) { pausa = false; reprogramar(); } });
  document.addEventListener('visibilitychange', reprogramar, sig());
  ctlVista.signal.addEventListener('abort', () => { clearTimeout(timer); cancelAnimationFrame(anim); Casino.parar(); });

  app.querySelectorAll('[data-mover]').forEach(b => b.addEventListener('click', () => girar(rot + +b.dataset.mover)));
  puntos.forEach((p, k) => p.addEventListener('click', () => irA(k)));
  escena.addEventListener('keydown', ev => {
    const m = { ArrowRight: 1, ArrowLeft: -1 }[ev.key];
    if (m) { ev.preventDefault(); girar(rot + m); slides[actual].focus({ preventScroll: true }); }
    else if (ev.key === 'Home') { ev.preventDefault(); irA(0); }
    else if (ev.key === 'End') { ev.preventDefault(); irA(n - 1); }
  });
  // Clic en una tarjeta de atrás: gira hasta ella; en la de delante: entra
  slides.forEach((s, k) => s.addEventListener('click', ev => { if (k !== actual) { ev.preventDefault(); irA(k); } }));
  escena.addEventListener('click', ev => { if (tragarClic) { ev.preventDefault(); ev.stopImmediatePropagation(); tragarClic = false; } }, { capture: true });

  // Arrastrar (ratón y dedo): el aro sigue al puntero y al soltar encaja en la tarjeta más cercana
  escena.addEventListener('pointerdown', ev => {
    if (ev.button !== 0) return;
    tragarClic = false;
    if (tirando) return;
    arr = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, r: mostrado, movido: false, muestras: [] };
  });
  addEventListener('pointermove', ev => {
    if (!arr || ev.pointerId !== arr.id) return;
    const dx = ev.clientX - arr.x;
    if (!arr.movido) {
      if (Math.abs(dx) < 6) return;
      if (Math.abs(ev.clientY - arr.y) > Math.abs(dx)) { arr = null; return; }   // scroll vertical: no es nuestro
      arr.movido = true; escena.classList.add('arrastrando'); cancelAnimationFrame(anim); clearTimeout(timer);
      try { escena.setPointerCapture(ev.pointerId); } catch (e) { /* nada */ }
    }
    const r = arr.r - dx / (w * .75);
    pintar(r);
    arr.muestras.push({ t: performance.now(), r });
    if (arr.muestras.length > 8) arr.muestras.shift();
  }, sig());
  const soltar = ev => {
    if (!arr || ev.pointerId !== arr.id) return;
    const a = arr; arr = null;
    if (!a.movido) return;
    escena.classList.remove('arrastrando');
    tragarClic = true; setTimeout(() => { tragarClic = false; }, 0);
    const dx = ev.clientX - a.x;
    const r = a.r - dx / (w * .75);
    // Velocidad de los últimos 100 ms del gesto (si se quedó quieto antes de soltar, no hay impulso)
    const ahora = performance.now(), m = a.muestras.filter(s => ahora - s.t < 100);
    const v = m.length > 1 && m[m.length - 1].t > m[0].t ? (m[m.length - 1].r - m[0].r) / (m[m.length - 1].t - m[0].t) : 0;
    if (Math.abs(v) > .0008) deslizar(r, v, a.r);
    // Sin impulso: encaja en la más cercana (un gesto corto pero claro también pasa de tarjeta)
    else girar(Math.round(Math.abs(r - a.r) < .5 && Math.abs(dx) > 30 ? a.r - Math.sign(dx) : r));
  };
  addEventListener('pointerup', soltar, sig());
  addEventListener('pointercancel', soltar, sig());
  escena.addEventListener('dragstart', ev => ev.preventDefault());

  // Secreto: 7 toques seguidos en el botón invisible junto a la luna sacan (o guardan) la palanca
  const secreto = app.querySelector('[data-secreto]'), palanca = escena.querySelector('.palanca');
  let toques = 0, ultimoToque = 0;
  const mostrarPalanca = si => {
    if (si === !palanca.hidden) return;
    if (si) Casino.musicaOn(); else Casino.musicaOff();
    if (si) { palanca.hidden = false; if (!sinMovimiento()) palanca.animate([{ opacity: 0, transform: 'translateX(60px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.22, .9, .25, 1)' }); }
    else if (sinMovimiento()) palanca.hidden = true;
    else palanca.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(60px)' }], { duration: 400, easing: 'ease-in' }).onfinish = () => { palanca.hidden = true; };
  };
  secreto.addEventListener('click', () => {
    const ahora = performance.now();
    toques = ahora - ultimoToque < 1500 ? toques + 1 : 1;
    ultimoToque = ahora;
    if (toques >= 7 && !tirando) { toques = 0; mostrarPalanca(palanca.hidden); }
  });
  // Tirar de la palanca: el carrusel gira varias vueltas y frena poco a poco en una asignatura al azar
  const PREMIO = ['PRO', 'BAE'];
  palanca.addEventListener('pointerdown', ev => ev.stopPropagation());
  palanca.addEventListener('click', ev => {
    ev.preventDefault();
    if (tirando) return;
    tirando = true; palanca.classList.add('tirada'); palanca.disabled = true;
    Casino.palanca(); Casino.musicaOn();
    clearTimeout(timer);
    setTimeout(() => palanca.classList.remove('tirada'), 550);
    const k = Math.floor(Math.random() * n), base = Math.round(mostrado);
    const dest = base + n * (3 + Math.floor(Math.random() * 2)) + mod(k - mod(base));
    girar(dest, 5200, 4);
    alAcabar = () => {
      tirando = false; palanca.disabled = false; reprogramar();
      if (PREMIO.includes(ASIGNATURAS[mod(dest)].id)) { palanca.disabled = true; Casino.premio(); lluviaMonedas(ASIGNATURAS[mod(dest)], () => { palanca.disabled = false; mostrarPalanca(false); }); }
    };
  });

  addEventListener('resize', () => { if (escena.isConnected) { aro.classList.add('sin-anim'); medir(); requestAnimationFrame(() => aro.classList.remove('sin-anim')); } }, sig());
  try { rot = +sessionStorage.getItem(LS_CARR) || 0; } catch (e) { /* nada */ }
  medir(); pintarAuto(); reprogramar();
  requestAnimationFrame(() => requestAnimationFrame(() => aro.classList.remove('sin-anim')));
  if (document.fonts) document.fonts.ready.then(() => { if (escena.isConnected) medir(); });
}

/* ================= asignatura: deslizador Examen / Resumen / Ayuda ================= */
function vistaAsignatura(a, secId) {
  const d = documentos(a);
  // Los apartados vacíos no se enseñan (Inglés solo tiene resúmenes)
  const llenas = SECCIONES.filter(s => d[s.id].length), secs = llenas.length ? llenas : SECCIONES.slice(0, 1);
  // Sin apartado en la URL se abre el primero que tenga algo
  let idx = secs.findIndex(s => s.id === String(secId || '').toLowerCase());
  const porDefecto = Math.max(0, secs.findIndex(s => d[s.id].length));
  if (idx < 0) idx = porDefecto;
  const TIPO = { creador: 'Creador de examen', real: 'Examen real', repaso: 'Resumen en PDF', ayuda: 'Ayuda interactiva' };
  const etiquetas = t => t ? '<ul class="ex-tags">' + t.split(/,(?!\d)\s*/).filter(Boolean).map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '';
  const tarjeta = (x, s) => {
    const propio = x.tipo === 'real' || x.tipo === 'ayuda';   // tienen título y nota propios
    const pr = x.tipo === 'creador' ? progreso(x.e) : null;
    const prog = pr ? '<ul class="ex-prog" aria-label="Tu progreso">' +
      '<li><b>' + pr.hechos + '</b> ' + (pr.hechos === 1 ? 'hecho' : 'hechos') + '</li>' +
      (pr.ultima != null ? '<li>Última <b>' + nota(pr.ultima) + '</b></li><li>Media <b>' + notaMedia(pr.media) + '</b></li>' : '') +
      (pr.fallos ? '<li class="mal"><b>' + pr.fallos + '</b> ' + (pr.fallos === 1 ? 'fallo' : 'fallos') + '</li>' : '') + '</ul>' : '';
    const card = '<a class="examen examen--' + s.id + '" data-ex="' + x.i + '" href="' + hrefDoc(a, x) + '">' +
      '<div class="ex-cab">' + '<span class="ex-u">' + esc(x.e.unidades) + '</span><span class="ex-chips"><span class="ex-chip">' + s.ico + TIPO[x.tipo] + '</span>' +
        chipFecha(x.e.fecha) + '</span></div>' +
      '<div class="ex-cuerpo"><h3>' + esc(propio ? x.nombre : x.e.titulo) + '</h3>' +
        (propio ? (x.doc.nota ? '<p>' + esc(x.doc.nota) + '</p>' : '') : (x.e.descripcion ? '<p>' + esc(x.e.descripcion) + '</p>' : '') + etiquetas([notaFecha(x.e.fecha), x.doc.nota].filter(Boolean).join(', '))) + prog + '</div>' +
      '<div class="ex-pie"><span class="btn' + (s.id === 'resumen' ? '' : ' btn--primary') + '">' + (x.tipo === 'creador' ? IC.play + 'Empezar' : x.tipo === 'repaso' ? IC.doc + 'Abrir resumen' : IC.arrow + 'Abrir') + '</span>' +
        '<span class="ex-flecha" aria-hidden="true">' + IC.next + '</span></div></a>';
    // El botón de fallos va fuera del enlace de la tarjeta (no se puede meter un enlace dentro de otro)
    if (pr && pr.fallos) return '<div class="ex-caja">' + card + '<a class="btn ex-fallos" href="' + hrefFallos(a, x.e) + '">' + IC.examen + 'Repasar ' + pr.fallos + (pr.fallos === 1 ? ' fallo' : ' fallos') + IC.arrow + '</a></div>';
    // Resúmenes con preguntas de recuerdo: botón para comprobar lo que recuerdas sin abrir el PDF
    const rec = x.tipo === 'repaso' && typeof RECUERDO !== 'undefined' && RECUERDO[claveRec(a, x)];
    if (rec) {
      const est = (leerLS(LS_REC) || {})[claveRec(a, x)] || {}, sab = Object.values(est).filter(v => v === 1).length;
      return '<div class="ex-caja">' + card + '<button class="btn ex-recuerdo" type="button" data-recuerdo="' + claveRec(a, x) + '" data-titulo="' + esc(x.e.unidades + ' · ' + x.e.titulo) + '">' +
        IC.ayuda + 'Comprueba lo que recuerdas<span class="ex-rec-n">' + (sab ? sab + ' de ' + rec.length + ' sabidas' : rec.length + ' preguntas') + '</span></button></div>';
    }
    return card;
  };
  // Ejercicios: por examen y por tipo, con buscador y el enlace a la ayuda paso a paso si el examen la tiene
  const ejercicios = () => {
    const bloques = a.examenes.map((e, i) => {
      const l = d.ejercicios.filter(x => x.i === i), ay = d.ayuda.filter(x => x.i === i);
      if (!l.length && !ay.length) return '';
      const grupos = [...new Set(l.map(x => x.grupo))];
      return '<section class="ej-unidad" data-ex="' + i + '"><div class="ej-cab"><span class="ej-u">' + esc(e.unidades) + '</span><h3>' + esc(e.titulo) + '</h3>' +
        ay.map(x => '<a class="ej-paso" href="' + hrefDoc(a, x) + '" title="' + esc(x.nombre) + '">' + IC.ayuda + 'Aprender paso a paso</a>').join('') + '</div>' +
        grupos.map(g => { const gl = l.filter(x => x.grupo === g);
          return '<details class="ej-grupo"' + (grupos.length === 1 ? ' open data-abierto' : '') + '><summary><span class="ej-g">' + esc(g) + '</span><span class="ej-n">' + gl.length + '</span></summary><ul class="ej-lista">' +
            gl.map(x => '<li><a href="' + hrefDoc(a, x) + '"><span class="ej-t">' + esc(x.nombre) + '</span>' + (x.tema ? '<span class="ej-tema">' + esc(x.tema) + '</span>' : '') +
              (x.n ? '<span class="ej-tema">' + x.n + (/XPath/.test(g) ? ' expresiones' : ' preguntas') + '</span>' : '') + '<span class="ej-ir" aria-hidden="true">' + IC.next + '</span></a></li>').join('') + '</ul></details>'; }).join('') + '</section>';
    }).join('');
    return '<div class="ej-barra"><label class="ej-buscar">' + IC.lupa + '<input type="search" placeholder="Buscar un ejercicio" aria-label="Buscar un ejercicio" autocomplete="off" spellcheck="false"></label>' +
      '<span class="ej-cuenta" aria-live="polite">' + d.ejercicios.length + ' ejercicios</span></div>' + bloques + '<p class="ej-nada" hidden>No hay ningún ejercicio con ese texto.</p>';
  };
  const vacio = s => '<div class="vacio"><div class="ico">' + s.ico + '</div><h3>' + s.vacioT + '</h3><p>' + s.vacioP + '</p></div>';
  const paneles = secs.map((s, k) => {
    const ant = secs[k - 1], sig = secs[k + 1];
    return '<section class="panel" id="panel-' + s.id + '" role="tabpanel" aria-labelledby="tab-' + s.id + '" data-k="' + k + '">' +
      '<p class="intro">' + s.intro + '</p>' +
      (!d[s.id].length ? vacio(s) : s.id === 'ejercicios' ? ejercicios() : '<div class="examenes">' + d[s.id].map(x => tarjeta(x, s)).join('') + '</div>') +
      '<div class="panel-pie">' +
        (ant ? '<button class="btn btn--ghost" type="button" data-sec="' + (k - 1) + '">' + IC.back + ant.titulo + '</button>' : '<span></span>') +
        (sig ? '<button class="btn btn--ghost" type="button" data-sec="' + (k + 1) + '">' + sig.titulo + IC.next + '</button>' : '') +
      '</div></section>';
  }).join('');
  const selector = '<div class="selector" role="tablist" aria-label="Apartados" style="--n:' + secs.length + '"' + (secs.length < 2 ? ' hidden' : '') + '>' + '<span class="pildora" aria-hidden="true"></span>' +
    secs.map((s, k) => '<button class="sel" type="button" role="tab" id="tab-' + s.id + '" aria-controls="panel-' + s.id + '" data-sec="' + k + '">' + s.ico +
      '<span class="t">' + s.titulo + '</span><span class="cuenta">' + d[s.id].length + '</span></button>').join('') + '</div>';
  const n = a.examenes.length;
  // Botón principal: practicar el último examen que tenga creador
  const practicar = [...d.examen].reverse().find(x => x.tipo === 'creador') || d.examen[d.examen.length - 1];
  const portada = '<section class="pa">' +
    topoSVG() +
    '<div class="pa-txt"><span class="pa-eyebrow">' + a.id + (a.ciclo ? ' · ' + esc(a.ciclo) : '') + ' · 1.º DAM</span>' +
      '<h1>' + esc(a.nombre) + '</h1>' +
      '<p>' + (n ? n + (n === 1 ? ' examen' : ' exámenes') + ': ' + a.examenes.map(e => esc(e.unidades)).join(' · ') : 'Todavía no hay exámenes') + '</p>' +
      ((p => p ? '<p class="pa-prox"><b>' + textoFalta(p.d) + '</b> · ' + esc(p.titulo) + ' · ' + fechaCorta(p.fecha) + '</p>' : '')(proximos().find(p => p.a === a))) +
      '</div><div class="pa-acc">' + (practicar ? '<a class="btn pa-btn" href="' + hrefDoc(a, practicar) + '">' + IC.play + 'Practicar ' + esc(practicar.e.unidades) + '</a>' : '') +
        (d.resumen.length && secs.length > 1 ? '<button class="btn pa-btn2" type="button" data-sec="' + secs.findIndex(s => s.id === 'resumen') + '">' + IC.doc + 'Ver resúmenes</button>' : '') + '</div></section>';
  // Temario: un nodo por examen con lo que tiene de cada apartado
  const ruta = n ? '<section class="ruta" aria-labelledby="h-ruta"><h2 id="h-ruta" class="mini">Temario</h2><ol class="ruta-lista">' + a.examenes.map((e, i) => {
      const tiene = secs.map(s => d[s.id].some(x => x.i === i));
      const resumen = secs.filter((s, k) => tiene[k]).map(s => s.titulo.toLowerCase()).join(', ');
      return '<li><button class="nodo" type="button" data-ex="' + i + '"' + (resumen ? '' : ' disabled') + ' aria-label="' + esc(e.unidades + ': ' + e.titulo + (resumen ? '. Tiene ' + resumen : '')) + '">' +
        '<span class="nodo-u">' + esc(e.unidades) + '</span><span class="nodo-t">' + esc(e.titulo) + '</span>' +
        '<span class="nodo-r" aria-hidden="true">' + secs.map((s, k) => '<span class="nodo-i' + (tiene[k] ? ' si' : '') + '" title="' + s.titulo + (tiene[k] ? '' : ': no hay') + '">' + s.ico + '</span>').join('') + '</span></button></li>';
    }).join('') + '</ol></section>' : '';
  mount(topBar(pestanas(a.id)) + topoSVG() +
    '<main class="page fade-in">' + portada +
    '<div class="seccion">' + selector + '<div class="slider"><div class="pista">' + paneles + '</div></div></div>' + ruta +
    (d.examen.length || d.ayuda.length ? '<p class="aviso">Los exámenes y las ayudas se abren dentro de este menú. Si alguno no guarda tu progreso o no se ve bien, usa «Abrir aparte» para abrirlo en su propia pestaña.</p>' : '') +
    '</main>', a);
  document.title = a.id + ' · Zona de repaso';

  const slider = app.querySelector('.slider'), pista = app.querySelector('.pista');
  const panels = [...pista.children], tabs = [...app.querySelectorAll('.sel')];
  const selEl = app.querySelector('.selector');
  // Alto del apartado que se ve: la lista de ejercicios es larga y no debe estirar los demás
  const altura = () => panels[idx].offsetHeight;
  // El selector se pega justo debajo de la barra superior, que en móvil ocupa dos filas
  const barra = app.querySelector('.top');
  const fijar = () => { if (!selEl.isConnected) return; const h = barra.offsetHeight + 8; selEl.style.top = h + 'px'; selEl.style.scrollMarginTop = (h + 8) + 'px'; };
  const mostrar = (k, foco) => {
    idx = Math.max(0, Math.min(secs.length - 1, k));
    selEl.style.setProperty('--i', idx);
    pista.style.transform = 'translateX(' + (-100 * idx) + '%)';
    tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(j === idx)); t.tabIndex = j === idx ? 0 : -1; });
    panels.forEach((p, j) => { p.inert = j !== idx; p.classList.toggle('activo', j === idx); });
    slider.style.height = altura() + 'px';
    history.replaceState(null, '', '#/' + a.id + (idx !== porDefecto ? '/' + secs[idx].id : ''));
    if (foco) tabs[idx].focus();
  };
  app.querySelectorAll('[data-sec]').forEach(b => b.addEventListener('click', () => {
    mostrar(+b.dataset.sec, false);
    if (b.closest('.pa')) selEl.scrollIntoView({ block: 'nearest', behavior: sinMovimiento() ? 'auto' : 'smooth' });
  }));
  // Nodo del temario: abre el apartado donde está ese examen y lo resalta
  app.querySelectorAll('.nodo').forEach(b => b.addEventListener('click', () => {
    const i = b.dataset.ex, sel = '.examen[data-ex="' + i + '"]';
    const k = panels[idx].querySelector(sel) ? idx : panels.findIndex(p => p.querySelector(sel));
    if (k < 0) return;
    mostrar(k, false);
    const card = panels[k].querySelector(sel);
    card.scrollIntoView({ block: 'center', behavior: sinMovimiento() ? 'auto' : 'smooth' });
    card.classList.remove('destacar'); void card.offsetWidth; card.classList.add('destacar');
  }));
  selEl.addEventListener('keydown', ev => {
    const m = { ArrowRight: idx + 1, ArrowLeft: idx - 1, Home: 0, End: secs.length - 1 }[ev.key];
    if (m !== undefined) { ev.preventDefault(); mostrar(m, true); }
  });
  // Deslizar con el dedo entre apartados
  let t0 = null;
  slider.addEventListener('touchstart', ev => { const t = ev.touches[0]; t0 = { x: t.clientX, y: t.clientY }; }, { passive: true });
  slider.addEventListener('touchend', ev => {
    if (!t0) return;
    const t = ev.changedTouches[0], dx = t.clientX - t0.x, dy = t.clientY - t0.y; t0 = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) mostrar(idx + (dx < 0 ? 1 : -1), false);
  }, { passive: true });
  const ajustar = () => { if (slider.isConnected) { slider.style.height = altura() + 'px'; fijar(); } };
  // Buscador de ejercicios: todas las palabras tienen que salir en el ejercicio; abre los grupos con resultados
  const pej = app.querySelector('#panel-ejercicios');
  if (pej) {
    pej.addEventListener('toggle', ajustar, true);
    const busc = pej.querySelector('.ej-buscar input');
    if (busc) busc.addEventListener('input', () => {
      const pal = sinTildes(busc.value).split(/\s+/).filter(Boolean);
      let n = 0;
      pej.querySelectorAll('.ej-grupo').forEach(g => {
        let v = 0;
        g.querySelectorAll('.ej-lista li').forEach(li => { const t = sinTildes(li.textContent + ' ' + g.querySelector('.ej-g').textContent); const ok = pal.every(p => t.includes(p)); li.hidden = !ok; if (ok) v++; });
        g.hidden = !v; g.open = pal.length ? v > 0 : g.hasAttribute('data-abierto'); n += v;
      });
      pej.querySelectorAll('.ej-unidad').forEach(u => { u.hidden = pal.length > 0 && !u.querySelector('.ej-grupo:not([hidden])'); });
      pej.querySelector('.ej-cuenta').textContent = pal.length ? n + ' de ' + d.ejercicios.length : d.ejercicios.length + ' ejercicios';
      pej.querySelector('.ej-nada').hidden = n > 0 || !pal.length;
      ajustar();
    });
  }
  addEventListener('resize', ajustar, sig());
  if (document.fonts) document.fonts.ready.then(ajustar);
  fijar();
  slider.classList.add('sin-anim'); mostrar(idx, false);
  requestAnimationFrame(() => requestAnimationFrame(() => slider.classList.remove('sin-anim')));
}

function vistaVisor(a, e, tipo, j, fallos) {
  const lista = { creador: [e.creador], ejercicio: [e.creador], real: e.reales, repaso: e.repasos, ayuda: e.ayudas }[tipo] || [];
  const doc = lista[tipo === 'creador' || tipo === 'ejercicio' ? 0 : j];
  // Un ejercicio suelto: lo abre su creador con ?ejercicio=<id>; asig le dice a qué lista volver
  const ej = tipo === 'ejercicio' ? documentos(a).ejercicios.find(x => x.e === e && x.id === j) : null;
  if (tipo === 'ejercicio' && !ej) return vistaAsignatura(a, 'ejercicios');
  if (!doc) return vistaAsignatura(a);
  // Los creadores y páginas HTML reciben el tema del menú para que no salga uno claro encima de otro oscuro
  /* Las páginas HTML llevan ?v=<versión de la publicación>: tras publicar no sale una copia vieja, y entre medias tira de caché.
     embed=1 les dice que van dentro del visor, para que encojan su portada */
  const html = tipo === 'creador' || tipo === 'ejercicio' || /\.html$/i.test(doc.ruta);
  // modo=fallos: el creador arranca directamente el examen con lo que fallaste
  const src = ruta(doc.ruta) + (html ? '?tema=' + tema + '&v=' + VERSION + (fallos && tipo === 'creador' ? '&modo=fallos' : '') + (ej ? '&ejercicio=' + encodeURIComponent(ej.id) + '&asig=' + a.id : '') + (doc.grupo ? '&grupo=' + encodeURIComponent(doc.grupo) : '') : '');
  const srcVisor = html ? src + '&embed=1' : src;
  const nombre = ej ? 'Ejercicio · ' + ej.nombre : doc.titulo || nombreDoc(e, tipo);
  const sec = seccionDe(tipo);
  const volver = '#/' + a.id + (sec === 'examen' ? '' : '/' + sec);
  // Solo una franja fina: volver y asignaturas. La barra con el logotipo es la del propio creador.
  mount('<div class="visor"><nav class="franja" aria-label="Menú de repaso"><a class="btn btn--ghost btn--sm" href="' + volver + '" aria-label="Volver a ' + esc(a.nombre) + '">' + IC.back + '<span class="txt">Volver</span></a>' +
    pestanas(a.id) + '<a class="btn btn--ghost btn--sm icon-btn" href="' + src + '" target="_blank" rel="noopener" aria-label="Abrir aparte" title="Abrir en una pestaña aparte">' + IC.ext + '</a></nav>' +
    // Los móviles no suelen enseñar un PDF dentro de un iframe: botón grande para abrirlo en el visor del teléfono
    (html ? '' : '<div class="pdf-movil"><span>¿No se ve el resumen?</span><a class="btn btn--primary" href="' + src + '" target="_blank" rel="noopener">' + IC.doc + 'Abrir PDF</a></div>') +
    '<iframe src="' + srcVisor + '" title="' + esc(nombre) + '"></iframe></div>', a);
  const activa = app.querySelector('.qtab[aria-current="true"]');
  if (activa) activa.scrollIntoView({ inline: 'center', block: 'nearest' });
  document.title = nombre + ' · ' + a.id;
  // Para «Sigue donde lo dejaste» en la portada
  try { localStorage.setItem(LS_ULT, JSON.stringify({ h: location.hash, n: nombre, a: a.id, t: Date.now() })); } catch (err) { /* sin almacenamiento */ }
}

function router() {
  const dec = s => { try { return decodeURIComponent(s); } catch (e) { return ''; } };
  const [id, exId, tipo, j] = location.hash.replace(/^#\/?/, '').split('/').map(dec);
  const a = ASIGNATURAS.find(x => x.id === (id || '').toUpperCase());
  if (!a) return vistaInicio();
  const e = exId && a.examenes.find(x => x.id === exId);
  if (e && ['creador', 'ejercicio', 'real', 'repaso', 'ayuda'].includes(tipo)) return vistaVisor(a, e, tipo, tipo === 'ejercicio' ? j : +j || 0, j === 'fallos');
  vistaAsignatura(a, exId);
  window.scrollTo(0, 0);
  const activa = app.querySelector('.qtab[aria-current="true"]');
  if (activa) activa.scrollIntoView({ inline: 'center', block: 'nearest' });
}

app.addEventListener('click', ev => {
  if (ev.target.closest('[data-buscar]')) return abrirBuscador();
  const rec = ev.target.closest('[data-recuerdo]');
  if (rec) return abrirRecuerdo(rec.dataset.recuerdo, rec.dataset.titulo);
  if (ev.target.closest('[data-tema]')) {
    tema = tema === 'light' ? 'dark' : 'light'; guardarTema(tema);
    const root = app.firstElementChild;
    root.classList.remove('concep', 'concep-dark'); root.classList.add(themeClass());
    document.body.classList.toggle('claro', tema === 'light');
    ev.target.closest('[data-tema]').innerHTML = tema === 'light' ? IC.moon : IC.sun;
  }
});
window.addEventListener('hashchange', router);
router();
