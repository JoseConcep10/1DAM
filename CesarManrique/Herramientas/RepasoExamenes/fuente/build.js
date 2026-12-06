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
const parts = { TOKENS: leer('concep.css'), CSS: leer('styles.css'), PROAMP: leer('proamp.css'), SIMBOLO: leer('simbolo.svg.html'), DATOS: js('datos.js'), EJERCICIOS: js('ejercicios.js'), APP: js('app.js'), PROAMPJS: js('proamp.js') };
let t = leer('template.html');
for (const [k, v] of Object.entries(parts)) t = t.replace('/*' + k + '*/', () => v);
// Versión de la publicación: la usan los enlaces a los creadores para no tirar de una copia vieja
t = t.replace("'__VERSION__'", () => "'" + new Date().toISOString().replace(/\D/g, '').slice(0, 12) + "'");
escribir('../RepasoExamenes.html', t);
console.log('RepasoExamenes.html', t.length, 'bytes');
