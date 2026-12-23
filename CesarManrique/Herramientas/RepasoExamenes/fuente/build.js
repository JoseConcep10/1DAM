// Construye RepasoExamenes.html juntando las piezas de esta carpeta.
// En local:                       deno run --allow-read --allow-write fuente/build.js
// En GitHub (Action) o con Node:  node fuente/build.js
const esDeno = typeof Deno !== 'undefined';
const fs = esDeno ? null : await import('node:fs');
const dir = esDeno
  ? decodeURIComponent(new URL('.', import.meta.url).pathname).replace(/^\/(\w:)/, '$1')
  : (await import('node:url')).fileURLToPath(new URL('.', import.meta.url));
const leer = f => esDeno ? Deno.readTextFileSync(dir + f) : fs.readFileSync(dir + f, 'utf8');
const escribir = (f, t) => esDeno ? Deno.writeTextFileSync(dir + f, t) : fs.writeFileSync(dir + f, t);
const js = f => leer(f).replace(/<\/script/gi, '<\\/script');
// Preguntas de recuerdo: un fichero por asignatura en fuente/recuerdo/ (RECUERDO['ASIG/examen/n'] = [...])
const listar = d => esDeno ? [...Deno.readDirSync(dir + d)].map(e => e.name) : fs.readdirSync(dir + d);
let recuerdo = 'const RECUERDO = {};\n';
try { for (const f of listar('recuerdo').filter(f => f.endsWith('.js')).sort()) recuerdo += js('recuerdo/' + f) + '\n'; } catch (e) { /* sin carpeta: sin preguntas */ }
const parts = { TOKENS: leer('concep.css'), CSS: leer('styles.css'), SIMBOLO: leer('simbolo.svg.html'), DATOS: js('datos.js'), EJERCICIOS: js('ejercicios.js'), RECUERDO: recuerdo, APP: js('app.js'), TECLAS: js('teclas.js') };
let t = leer('template.html');
for (const [k, v] of Object.entries(parts)) t = t.replace('/*' + k + '*/', () => v);
// Versión de la publicación: la usan los enlaces a los creadores para no tirar de una copia vieja
t = t.replace("'__VERSION__'", () => "'" + new Date().toISOString().replace(/\D/g, '').slice(0, 12) + "'");
escribir('../RepasoExamenes.html', t);

// Instalable y sin conexión: manifest e icono junto al menú; el service worker va en la raíz del repo
// (así controla también los creadores y los PDF). En el Escritorio no hay raíz de repo y no se escribe.
const version = (t.match(/const VERSION = '(\d+)'/) || [])[1] || 'dev';
const icono = leer('icono-marca.svg').trim();   // la O cortada, con cuadro negro
escribir('../icono.svg', icono);
escribir('../manifest.webmanifest', JSON.stringify({
  name: 'Zona de repaso · 1.º DAM', short_name: 'Zona de repaso', lang: 'es',
  start_url: 'RepasoExamenes.html', scope: '../../../', display: 'standalone',
  background_color: '#0B0B0C', theme_color: '#0B0B0C',
  icons: [{ src: 'icono.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }]
}, null, 2));
const raiz = dir + '../../../../';
const existe = p => { try { esDeno ? Deno.statSync(p) : fs.statSync(p); return true; } catch (e) { return false; } };
if (existe(raiz + '.github')) {
  const sw = leer('sw.js').replace("'__VERSION__'", () => "'" + version + "'");
  esDeno ? Deno.writeTextFileSync(raiz + 'sw.js', sw) : fs.writeFileSync(raiz + 'sw.js', sw);
  console.log('sw.js', version);
}
console.log('RepasoExamenes.html', t.length, 'bytes');
