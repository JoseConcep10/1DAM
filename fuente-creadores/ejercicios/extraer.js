// Hace el índice de ejercicios del menú (RepasoExamenes/fuente/ejercicios.js) leyendo los creadores ya montados.
// Cada creador sabe sus ejercicios (PX.lista() de su adaptador): aquí solo se ejecutan en Node y se apunta lo que dicen.
//   node fuente-creadores/ejercicios/extraer.js
const fs = require('fs'), path = require('path');
const { cargar } = require('./sandbox');
const H = path.join(__dirname, '..', '..', 'CesarManrique', 'Herramientas');
const corto = (s, n) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s; };
const out = {};
let total = 0;
for (const [ruta] of require('./creadores')) {
  const r = cargar(path.join(H, ruta));
  const l = r.leer('JSON.stringify(typeof PX !== "undefined" ? PX.lista() : null)');
  const lista = l ? JSON.parse(l) : null;
  if (!lista || !lista.length) throw new Error('Sin ejercicios: ' + ruta + ' ' + JSON.stringify(r.errores));
  const ids = new Set();
  lista.forEach(x => { if (ids.has(x.id)) throw new Error('id repetido ' + x.id + ' en ' + ruta); ids.add(x.id); });
  out[path.basename(ruta)] = lista.map(x => { const f = [x.id, x.tipo, x.tema || '', corto(x.txt, 120)]; if (x.n) f.push(x.n); return f; });
  total += lista.length;
  console.log(ruta.padEnd(66), String(lista.length).padStart(4));
}
const js = '// Generado por fuente-creadores/ejercicios/extraer.js a partir de los creadores: no se edita a mano.\n' +
  '// EJERCICIOS[archivo del creador] = [[id, tipo, tema, texto, nº de preguntas si es una serie], …]\n' +
  'const EJERCICIOS = ' + JSON.stringify(out) + ';\n';
fs.writeFileSync(path.join(H, 'RepasoExamenes', 'fuente', 'ejercicios.js'), js);
console.log('ejercicios.js:', total, 'ejercicios,', js.length, 'bytes');
