// Comprueba el pseudocódigo de TutorPRO (UT1) ejecutándolo: node fuente-creadores/tutores/verificar/pseudo.js
// Traduce el pseudocódigo del curso a JavaScript (MIENTRAS, HACER … HASTA QUE, PARA … INCREMENTANDO/DECREMENTANDO EN,
// SI … SI NO … FIN SI, LEER, MOSTRAR, ←, MOD, ≠ ≥ ≤ =) y lo ejecuta con las mismas entradas que el tutor.
// Como en java.js: las piezas buenas dan la salida esperada; las malas no se ejecutan, se cuelgan o cambian la salida.
const path = require('path');
global.window = {};
require(path.join(__dirname, '..', 'pro', 'datos.js'));
const T = window.TUTOR;
// Varias tandas de datos: la del tutor, otra con todos negativos y otra con todos positivos, para pillar «mayor ← 0» y similares.
const ENTRADA = { cuenta: [[]], centinela: [[4, -3, 0, 7, -1], [-2, -8, -5, -1], [3, 9, 5, -1]] };

function expr(e) {
  return e.replace(/≥/g, '>=').replace(/≤/g, '<=').replace(/≠/g, '!=').replace(/\bMOD\b/g, '%')
    .replace(/(^|[^<>!=])=(?!=)/g, '$1==').replace(/\bY\b/g, '&&').replace(/\bO\b/g, '||').replace(/\bNO\b/g, '!');
}
function traducir(src) {
  const js = [];
  for (const raw of src.split('\n')) {
    const l = raw.trim(); let m;
    if (!l || l.startsWith('//') || /^(PROGRAMA|ENTORNO|INICIO$|FIN PROGRAMA)/.test(l) || /^[\wáéíóúñ, ]+: *(entero|cadena|real|carácter|lógico)$/.test(l)) continue;
    if ((m = l.match(/^MIENTRAS (.+) HACER$/))) js.push(`while (${expr(m[1])}) { if (++vueltas > 1e5) throw 'cuelga';`);
    else if (l === 'FIN MIENTRAS' || l === 'FIN SI' || l === 'FIN PARA') js.push('}');
    else if ((m = l.match(/^SI (.+) ENTONCES$/))) js.push(`if (${expr(m[1])}) {`);
    else if (l === 'SI NO') js.push('} else {');
    else if (l === 'HACER') js.push('do { if (++vueltas > 1e5) throw "cuelga";');
    else if ((m = l.match(/^HASTA QUE (.+)$/))) js.push(`} while (!(${expr(m[1])}));`);
    else if ((m = l.match(/^PARA (\S+) ← (.+) HASTA (.+) (INCREMENTANDO|DECREMENTANDO) EN (.+)$/))) {
      const paso = (m[4] === 'DECREMENTANDO' ? '-' : '') + '(' + expr(m[5]) + ')';
      js.push(`for (${m[1]} = ${expr(m[2])}; (${paso}) > 0 ? ${m[1]} <= ${expr(m[3])} : ${m[1]} >= ${expr(m[3])}; ${m[1]} += ${paso}) { if (++vueltas > 1e5) throw 'cuelga';`);
    }
    else if ((m = l.match(/^LEER (\S+)$/))) js.push(`${m[1]} = entrada.shift();`);
    else if ((m = l.match(/^MOSTRAR (.+)$/))) js.push(`mostrar(${expr(m[1])});`);
    else if ((m = l.match(/^(\S+) ← (.+)$/))) js.push(`${m[1]} = ${expr(m[2])};`);
    else throw new Error('no entiendo la línea: ' + l);
  }
  return js.join('\n');
}
function ejecutar1(src, entrada) {
  let js;
  try { js = traducir(src); } catch (e) { return { tipo: 'no se entiende', msg: e.message }; }
  const sal = [];
  const mostrar = (...p) => sal.push(p.map(String).reduce((a, b) => a + (a && !/ $/.test(a) && !/^ /.test(b) ? ' ' : '') + b, ''));
  const vars = [...new Set(js.match(/[A-Za-záéíóúñ]\w*(?= =[^=])/g) || [])];
  try { new Function('mostrar', 'entrada', `let vueltas = 0; let ${vars.join(', ') || '_'};\n${js}`)(mostrar, [...entrada]); }
  catch (e) { return { tipo: e === 'cuelga' ? 'se cuelga' : 'error', msg: String(e.message || e) }; }
  return { tipo: 'ok', sal: sal.filter(l => !/^Introduce/.test(l)).join('\n') };
}
function ejecutar(src, tandas) {
  const rs = tandas.map(t => ejecutar1(src, t)), mal = rs.find(r => r.tipo !== 'ok');
  return mal || { tipo: 'ok', sal: rs.map(r => r.sal).join('\n---\n') };
}
const primera = r => r.tipo === 'ok' ? r.sal.split('\n---\n')[0] : r.sal;
const fill = (code, holes, pick) => code.replace(/⟦(\w+)⟧/g, (m, h) => pick[h] !== undefined ? pick[h] : holes[h].ok[0]);

const problemas = [], avisos = [];
for (const ex of T.ejercicios.filter(e => e.final.lang === 'pseudo')) {
  const ent = ENTRADA[ex.id];
  const base = ejecutar(ex.final.code, ent);
  if (primera(base) !== ex.final.sal) problemas.push(`${ex.id} (final): ${base.tipo} ${base.msg || ''}\n${base.sal}\n--- el tutor dice:\n${ex.final.sal}`);
  ex.steps.forEach((s, k) => {
    if (!s.holes) return;
    const entero = /^PROGRAMA/.test(s.code.trim());
    const prog = pick => { const t = fill(s.code, s.holes, pick); return entero ? t : ex.final.code.replace(fill(s.code, s.holes, {}), t); };
    if (!entero && !ex.final.code.includes(fill(s.code, s.holes, {}))) { problemas.push(`${ex.id} paso ${k + 1}: no aparece en el programa final`); return; }
    const bueno = ejecutar(prog({}), ent);
    if (bueno.tipo !== 'ok') { problemas.push(`${ex.id} paso ${k + 1}: bien relleno da ${bueno.tipo} ${bueno.msg}`); return; }
    if (bueno.sal !== ex.final.sal) avisos.push(`${ex.id} paso ${k + 1}: bien relleno muestra (compárese con la salida final):\n${bueno.sal}`);
    const ids = Object.keys(s.holes);
    let n = 0;
    for (const h of ids) {
      const cands = new Set([...s.holes[h].ok, ...(s.extra || []).map(e => e[0]), ...ids.filter(x => x !== h).map(x => s.holes[x].ok[0])]);
      for (const v of cands) {
        if (v === s.holes[h].ok[0]) continue;
        const r = ejecutar(prog({ [h]: v }), ent), igual = r.tipo === 'ok' && r.sal === bueno.sal, buena = s.holes[h].ok.includes(v);
        n++;
        if (buena && !igual) problemas.push(`${ex.id} paso ${k + 1} hueco ${h} ← «${v}»: aceptada pero ${r.tipo === 'ok' ? 'da otra salida' : r.tipo}`);
        if (!buena && igual) avisos.push(`${ex.id} paso ${k + 1} hueco ${h} ← «${v}»: se rechaza, pero da la misma salida`);
      }
    }
    console.log(`${ex.id} paso ${k + 1}: ${n} variantes probadas`);
  });
}
console.log('\nPROBLEMAS (' + problemas.length + ')\n' + problemas.join('\n'));
console.log('\nAVISOS (' + avisos.length + ')\n' + avisos.join('\n'));
