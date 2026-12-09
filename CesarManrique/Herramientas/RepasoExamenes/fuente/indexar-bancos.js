// Saca el texto de las preguntas de los bancos de los creadores de examen y lo vuelca en fuente/indice-bancos.js
// (lo lee el buscador). Solo lectura de las carpetas de los creadores; nunca incluye respuestas ni soluciones.
// Uso, desde RepasoExamenes\: deno run --allow-read --allow-write fuente/indexar-bancos.js
const H = 'C:/Users/josef/Desktop/CesarManrique/Herramientas/';
const SALIDA = decodeURIComponent(new URL('indice-bancos.js', import.meta.url).pathname).replace(/^\/(\w:)/, '$1');
const MAX = 160;

const leer = (ruta) => {
  // Otro agente puede estar escribiendo el fichero: se reintenta si no parsea o está vacío
  for (let i = 0; i < 5; i++) {
    const t = Deno.readTextFileSync(H + ruta);
    if (t.trim()) return t;
    const fin = Date.now() + 500; while (Date.now() < fin) { /* espera */ }
  }
  throw new Error('fichero vacío: ' + ruta);
};
// Evalúa un fichero suelto (const BANK = [...]) y devuelve las variables pedidas
const cargar = (ruta, nombres) => {
  let ultimo;
  for (let i = 0; i < 4; i++) {
    try { return new Function(leer(ruta) + '\nreturn {' + nombres + '};')(); }
    catch (e) { ultimo = e; const fin = Date.now() + 700; while (Date.now() < fin) { /* reintento */ } }
  }
  throw new Error(ruta + ': ' + ultimo.message);
};

const ETIQ = 'b|i|u|em|strong|code|br|span|p|div|pre|sup|sub|ul|ol|li|a|kbd|small|table|tr|td|th';
const limpiar = (s, html) => {
  s = String(s == null ? '' : s);
  if (html) {
    s = s.replace(new RegExp('<\/?(?:' + ETIQ + ')(?:\s[^>]*)?\/?>', 'gi'), ' ')
      .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"');
  }
  s = s.replace(/\s+/g, ' ').trim();
  return s.length > MAX ? s.slice(0, MAX - 1).replace(/\s+\S*$/, m => m.length > 20 ? '' : m).trimEnd() + '…' : s;
};

const filas = []; // [asignatura, examen, texto]
const resumen = {};
const meter = (asig, ex, textos, html) => {
  const vistos = new Set();
  for (const t of textos) {
    const c = limpiar(t, html);
    if (!c || vistos.has(c)) continue;
    vistos.add(c); filas.push([asig, ex, c]);
  }
  resumen[asig + '/' + ex] = vistos.size;
};
const qs = (arr) => (arr || []).map(x => x.q);

// ---- ITK ----
{
  const a = cargar('CreadorExamenITK/fuente/banco-ut1-2.js', 'BANK');
  meter('ITK', 'prl-ut1-2', qs(a.BANK));
  const b = cargar('CreadorExamenITK/fuente/banco-ut3-5.js', 'BANK,DESARROLLO');
  meter('ITK', 'prl-ut3-5', [...qs(b.BANK), ...qs(b.DESARROLLO)]);
}
// ---- ETS ----
{
  meter('ETS', 'ut1-2', qs(cargar('CreadorExamen/fuente/banco-ut1-2.js', 'BANK').BANK));
  meter('ETS', 'ut4-5', qs(cargar('CreadorExamen/fuente/banco-ut4-5.js', 'BANK').BANK));
}
// ---- DJK ----
for (const [ex, f] of [['ut1', 'banco-ut1.js'], ['ut2', 'banco-ut2.js']]) {
  const o = cargar('CreadorExamenDJK/fuente/' + f, 'BANK,DESARROLLO');
  meter('DJK', ex, [...qs(o.BANK), ...qs(o.DESARROLLO)]);
}
// ---- SSF ----
{
  const o = cargar('CreadorExamenSSF/fuente/banco-ut2.js', 'BANK,DESARROLLO');
  meter('SSF', 'ut2', [...qs(o.BANK), ...qs(o.DESARROLLO)]);
}
// ---- LND: EJ1 y EJ5 traen q; EJ2-EJ4 son ejercicios con XML/DTD y solo se les da un título por tema ----
{
  const o = cargar('CreadorExamenLND/fuente/banco-ut1-2.js', 'EJ1,EJ2,EJ3,EJ4,EJ5');
  meter('LND', 'ut1-2', [
    ...qs(o.EJ1),
    ...o.EJ2.map(x => 'Corrige los errores de este XML (' + x.tema + ')'),
    ...o.EJ3.map(x => '¿Es válido este XML según la DTD? (' + x.tema + ')'),
    ...o.EJ4.map(x => 'Completa los huecos de la DTD (' + x.tema + ')'),
    ...qs(o.EJ5)
  ]);
}
// ---- BAE UT1-4: ejercicios T-SQL de cada tema (solo el enunciado, sin la solución «sol») ----
{
  const dir = H + 'CreadorExamenBAE/fuente/temas/';
  const ficheros = [...Deno.readDirSync(dir)].map(e => e.name).filter(n => n.endsWith('.js')).sort();
  const g = globalThis; g.TEMAS = [];
  for (const f of ficheros) (0, eval)(leer('CreadorExamenBAE/fuente/temas/' + f));
  const textos = [];
  for (const t of g.TEMAS) for (const e of t.ejercicios || []) textos.push(e.enunciado);
  delete g.TEMAS;
  meter('BAE', 'ut1-4', textos);
}
// ---- BAE UT5: enunciados de E/R y de normalización (sin diagramas ni soluciones) ----
{
  const base = 'CreadorExamenBAE/fuente-ut5/bancos/';
  const g = globalThis; g.window = g; delete g.BANCO_ER; delete g.BANCO_NORM; delete g.ER; delete g.SOL;
  for (const f of ['ayuda', 'soluciones-clase', 'er-clase', 'er-nuevos', 'normalizacion']) (0, eval)(leer(base + f + '.js'));
  const er = (g.BANCO_ER || []).map(x => 'E/R · ' + x.titulo + ': ' + (Array.isArray(x.enunciado) ? x.enunciado.join(' ') : x.enunciado));
  const nm = (g.BANCO_NORM || []).map(x => 'Normalización · ' + x.titulo + (x.tabla ? ' (tabla ' + x.tabla + ')' : ''));
  meter('BAE', 'ut5', [...er, ...nm]);
  for (const k of ['window', 'BANCO_ER', 'BANCO_NORM', 'ER', 'SOL']) delete g[k];
}
// ---- PRO ----
{
  const rutaU1 = 'CrearPrograma/creadorExamenU1_Programación/fuente/';
  const rutaU2 = 'CrearPrograma/creadorExamenU2_Programación/fuente/';
  const texto = q => q.title + ': ' + q.statement;
  const g = globalThis;
  // UT1: pseudocódigo
  g.CE = {}; (0, eval)(leer(rutaU1 + 'bank.js'));
  meter('PRO', 'ut1', g.CE.BANK.map(texto), true);
  // UT2 y UT3: el mismo reparto que hace build.js (lista UT3, SOLO_UT3 y los filtros), leído de su fuente
  const build = leer(rutaU2 + 'build.js');
  const lista = build.match(/const UT3 = (\[[\s\S]*?\]);/)[1];
  const solo = build.match(/const SOLO_UT3_SRC = '([^']+)'/)[1];
  const UT3 = (0, eval)(lista); const SOLO = (0, eval)(solo);
  const nombres = ['bank.js', ...[...Deno.readDirSync(H + rutaU2)].map(e => e.name).filter(n => /^bank-.+\.js$/.test(n)).sort()];
  g.CE = {}; for (const f of nombres) (0, eval)(leer(rutaU2 + f));
  const todo = g.CE.BANK;
  meter('PRO', 'ut2', todo.filter(q => q.tema !== 'poo' && !SOLO.test(q.origen)).map(texto), true);
  meter('PRO', 'ut3', todo.filter(q => UT3.includes(q.id) || SOLO.test(q.origen)).map(texto), true);
  delete g.CE;
}

const cab = '// Generado por indexar-bancos.js: no editar a mano\n';
const cuerpo = 'const BANCOS = [' + filas.map(f => '\n' + JSON.stringify(f)).join(',') + '\n];\n';
const out = cab + cuerpo;
Deno.writeTextFileSync(SALIDA, out);
for (const [k, v] of Object.entries(resumen)) console.log(k.padEnd(14), v);
console.log('Total', filas.length, 'entradas ·', (new TextEncoder().encode(out).length / 1024).toFixed(1), 'KB');
