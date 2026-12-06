// Mete el modo práctica (base.js + base.css + el adaptador de cada creador) al final de los 14 creadores.
// Idempotente: sustituye lo que hay entre las marcas. Se pasa después de marca.js y de montar LND UT3.
//   node fuente-creadores/ejercicios/inyectar.js
const fs = require('fs'), path = require('path');
const H = path.join(__dirname, '..', '..', 'CesarManrique', 'Herramientas');
const ini = '<!-- ProAMP · modo práctica: inicio -->', fin = '<!-- ProAMP · modo práctica: fin -->';
const leer = f => fs.readFileSync(path.join(__dirname, f), 'utf8').replace(/<\/script/gi, '<\/script');
for (const [ruta, ad] of require('./creadores')) {
  const f = path.join(H, ruta);
  let t = fs.readFileSync(f, 'utf8');
  const a = t.indexOf(ini);
  if (a >= 0) { const b = t.indexOf(fin, a); t = t.slice(0, a).replace(/\n$/, '') + t.slice(b + fin.length).replace(/^\n/, ''); }
  const bloque = ini + '\n<style>\n' + leer('base.css') + '</style>\n<script>\n' + leer('base.js') + '</script>\n<script>\n' + leer('adaptadores/' + ad + '.js') + '</script>\n' + fin + '\n';
  const k = t.lastIndexOf('</body>');
  if (k < 0) throw new Error('sin </body>: ' + ruta);
  t = t.slice(0, k) + bloque + t.slice(k);
  fs.writeFileSync(f, t);
  console.log(ruta.padEnd(66), ad);
}
