// Compara las hojas XSLT finales de TutorLND ejecutadas con el motor del navegador (lo que guardó ejecutar.js)
// y con el procesador XSLT de Java. Uso:
//   node correr.js lnd ejecutar.js > ejecutar.json
//   node xslt.js ejecutar.json [carpeta-temporal]
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
global.window = {};
require(path.join(__dirname, '..', 'lnd', 'datos.js'));
const T = window.TUTOR;
const nav = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).finales;
const tmp = process.argv[3] || path.join(os.tmpdir(), 'tutor-xslt');
fs.mkdirSync(tmp, { recursive: true });
// Texto de cada celda, cabecera y párrafo, en orden: lo que se ve de la tabla.
// Java escribe las tildes como entidades HTML (&oacute;): se pasan a letras antes de comparar.
const ent = s => s.replace(/&([a-zA-Z])(acute|tilde|uml);/g, (m, l, k) => (l + { acute: '́', tilde: '̃', uml: '̈' }[k]).normalize('NFC'))
  .replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n)).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const celdas = html => [...html.replace(/\r/g, '').matchAll(/<(td|th|p|h1|h2)[^>]*>([\s\S]*?)<\/\1>/g)].map(m => m[1] + ':' + ent(m[2].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim());
let fallos = 0;
for (const ex of T.ejercicios.filter(e => e.final && e.final.xslt)) {
  const x = T.xml[ex.final.xslt];
  const fx = path.join(tmp, ex.id + '.xml'), fs1 = path.join(tmp, ex.id + '.xsl');
  fs.writeFileSync(fx, x.xml); fs.writeFileSync(fs1, ex.final.code);
  const java = execFileSync('java', [path.join(__dirname, 'Transformar.java'), fx, fs1], { encoding: 'utf8' });
  const a = celdas(nav[ex.id] || ''), b = celdas(java);
  const igual = a.length > 0 && a.join('|') === b.join('|');
  if (!igual) fallos++;
  console.log(ex.id + ': ' + (igual ? 'igual en el navegador y en Java (' + a.length + ' celdas)' : 'DISTINTO'));
  if (!igual) { console.log('  navegador:', a.join(' | ')); console.log('  java:     ', b.join(' | ')); }
  else console.log('  ' + a.slice(0, 14).join(' | ') + ' …');
}
console.log(fallos ? '\n' + fallos + ' hojas distintas' : '\nTodas las hojas dan lo mismo.');
