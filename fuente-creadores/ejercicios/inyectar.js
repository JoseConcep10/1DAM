// Mete el modo práctica (base.js + base.css + el adaptador de cada creador) al final de los 14 creadores.
// Idempotente: sustituye lo que hay entre las marcas. Se pasa después de montar LND UT3.
//   node fuente-creadores/ejercicios/inyectar.js
const fs = require('fs'), path = require('path');
const H = path.join(__dirname, '..', '..', 'CesarManrique', 'Herramientas');
const ini = '<!-- Modo práctica: inicio -->', fin = '<!-- Modo práctica: fin -->';
// Marcas antiguas (versión ProAMP de Andrew): se quitan si aparecen
const VIEJAS = [['<!-- ProAMP · modo práctica: inicio -->', '<!-- ProAMP · modo práctica: fin -->']];
const leer = f => fs.readFileSync(path.join(__dirname, f), 'utf8').replace(/<\/script/gi, '<\/script');
for (const [ruta, ad] of require('./creadores')) {
  const f = path.join(H, ruta);
  let t = fs.readFileSync(f, 'utf8');
  for (const [i0, f0] of VIEJAS) { const a0 = t.indexOf(i0); if (a0 >= 0) { const b0 = t.indexOf(f0, a0); t = t.slice(0, a0).replace(/\n$/, '') + t.slice(b0 + f0.length).replace(/^\n/, ''); } }
  const a = t.indexOf(ini);
  if (a >= 0) { const b = t.indexOf(fin, a); t = t.slice(0, a).replace(/\n$/, '') + t.slice(b + fin.length).replace(/^\n/, ''); }
  const bloque = ini + '\n<style>\n' + leer('base.css') + '</style>\n<script>\n' + leer('base.js') + '</script>\n<script>\n' + leer('adaptadores/' + ad + '.js') + '</script>\n' + fin + '\n';
  const k = t.lastIndexOf('</body>');
  if (k < 0) throw new Error('sin </body>: ' + ruta);
  t = t.slice(0, k) + bloque + t.slice(k);
  fs.writeFileSync(f, t);
  console.log(ruta.padEnd(66), ad);
}
