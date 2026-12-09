// Comprueba con Java de verdad los pasos de código de TutorPRO: node fuente-creadores/tutores/verificar/java.js [carpeta-temporal]
// 1) Cada programa final compila y su salida es la que enseña el tutor.
// 2) Cada paso, relleno con las piezas buenas, está dentro del programa final.
// 3) Cada pieza que se puede poner en cada hueco: las buenas dan la misma salida; las malas no compilan,
//    se cuelgan o cambian la salida. Si una mala da la misma salida, se avisa (el tutor la rechazaría y quizá vale).
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
global.window = {};
require(path.join(__dirname, '..', 'pro', 'datos.js'));
const T = window.TUTOR;
const tmp = process.argv[2] || path.join(os.tmpdir(), 'tutor-java');
fs.mkdirSync(tmp, { recursive: true });

// Cada ejercicio se prueba con varias tandas: la primera es la del tutor (su salida se compara con la que enseña);
// las otras usan otros datos para pillar piezas malas que con el ejemplo dan lo mismo por casualidad.
const CONF = {
  pintar2: { pre: 'enum Forma { CUADRADO, TRIANGULO }', tandas: [{ main: 'pintarValores(Forma.CUADRADO, 4); pintarValores(Forma.TRIANGULO, 4);' }, { main: 'pintarValores(Forma.CUADRADO, 5); pintarValores(Forma.TRIANGULO, 2);' }] },
  ejercicio3: { quitar: /^Introduce/, tandas: [{ main: 'ejercicio3();', input: '4 7 0 10 11 -5 3 8 -1\n' }, { main: 'ejercicio3();', input: '2 0 0 10 -1\n' }] },
  ejercicio4: { tandas: [{ main: 'ejercicio4("Anita lava la tina");' }, { main: 'ejercicio4("Hola que tal");' }] },
  quehace: { quitar: /^Introduce/, tandas: [{ main: 'ejercicio5();', input: 'A m 7\n' }, { main: 'ejercicio5();', input: 'E z ?\n' }] },
  matriz: { tandas: [{ main: 'pintarValores(3);' }, { main: 'pintarValores(4);' }] },
  // Math.random() se cambia por una lista fija para que la salida sea siempre la misma.
  burbuja: { azar: true, tandas: [{ main: 'ejercicio3();', azar: [5, 2, 9, 0, 7, 2, 10, 3, 2, 8] }, { main: 'ejercicio3();', azar: [10, 10, 1, 1, 1, 0, 3, 3, 4, 10] }] },
  cifrado: { tandas: [{ main: 'ejercicio4("Hola mundo", \'o\');' }, { main: 'ejercicio4("OSO oso ruido", \'O\');' }] },
};

// Respuestas que se aceptan a propósito aunque con algún dato salga otra cosa (el tutor lo explica).
const ACEPTADAS = { 'burbuja|mcmp|veces[k] >= veces[moda]': 'con empate en la moda sale el último valor; el tutor explica que con > sale el primero y con >= el último' };

let n = 0;
function fuente(id, code, t) {
  const c = CONF[id], k = ++n;
  let cuerpo = code;
  let azar = '';
  if (t.azar) {
    cuerpo = cuerpo.replace(/Math\.random\(\)/g, 'Azar.r()');
    azar = `static class Azar { static double[] xs = {${t.azar.map(v => (v + 0.5) / 11).join(', ')}}; static int i = 0; static double r() { return xs[i++ % xs.length]; } }\n`;
  }
  const java = `import java.util.*;\npublic class V${k} {\n${azar}${c.pre || ''}\n${cuerpo}\npublic static void main(String[] args) { ${t.main} }\n}\n`;
  const f = path.join(tmp, `V${k}.java`);
  fs.writeFileSync(f, java);
  return f;
}
function ejecutar1(id, code, t) {
  const f = fuente(id, code, t), c = CONF[id];
  return new Promise(res => {
    const p = spawn('java', ['-Dfile.encoding=UTF-8', '-Dstdout.encoding=UTF-8', f], { cwd: tmp });
    let out = '', err = '', fin = false;
    const reloj = setTimeout(() => { fin = true; p.kill(); res({ tipo: 'se cuelga' }); }, 15000);
    p.stdout.on('data', d => { out += d; if (out.length > 200000 && !fin) { fin = true; clearTimeout(reloj); p.kill(); res({ tipo: 'se cuelga (salida sin fin)' }); } });
    p.stderr.on('data', d => { err += d; });
    p.on('close', code => {
      if (fin) return; clearTimeout(reloj);
      if (/error:/.test(err) && !out) return res({ tipo: 'no compila', msg: (err.match(/error: .*/) || [''])[0] });
      if (code !== 0) return res({ tipo: 'excepción', msg: (err.match(/Exception.*/) || [err.slice(0, 120)])[0] });
      let lines = out.replace(/\r/g, '').replace(/\n$/, '').split('\n');
      if (c.quitar) lines = lines.filter(l => !c.quitar.test(l));
      res({ tipo: 'ok', sal: lines.join('\n') });
    });
    if (t.input) p.stdin.write(t.input);
    p.stdin.end();
  });
}
async function ejecutar(id, code, solo1) {
  const ts = solo1 ? CONF[id].tandas.slice(0, 1) : CONF[id].tandas, rs = [];
  for (const t of ts) { const r = await ejecutar1(id, code, t); if (r.tipo !== 'ok') return r; rs.push(r.sal); }
  return { tipo: 'ok', sal: rs.join('\n---\n') };
}
async function pool(tareas, k = 4) {
  const out = []; let i = 0;
  await Promise.all(Array.from({ length: k }, async () => { while (i < tareas.length) { const j = i++; out[j] = await tareas[j](); } }));
  return out;
}

const fill = (code, holes, pick) => code.replace(/⟦(\w+)⟧/g, (m, h) => pick[h] !== undefined ? pick[h] : holes[h].ok[0]);
// Busca las líneas del paso (rellenas con las piezas buenas) dentro del programa final, en orden; entre ellas puede
// haber otras líneas (lo que el paso deja para luego, como «// … (paso 2)», o líneas que el paso no enseña).
// Devuelve el programa final con las líneas de los huecos cambiadas por las de «pick», o null si no lo encuentra.
function sustituir(final, s, pick) {
  const F = final.split('\n'), Ft = F.map(l => l.trim());
  const P = s.code.split('\n').filter(l => l.trim() && !/^\s*\/\/.*\(paso \d/.test(l));
  const Pt = P.map(l => fill(l, s.holes, {}).trim());
  for (let st = 0; st < Ft.length; st++) {
    if (Ft[st] !== Pt[0]) continue;
    const map = [st]; let i = st;
    for (let j = 1; j < Pt.length; j++) { i = Ft.indexOf(Pt[j], i + 1); if (i < 0) break; map.push(i); }
    if (map.length < Pt.length) continue;
    const G = [...F];
    P.forEach((l, j) => { if (l.includes('⟦')) G[map[j]] = fill(l, s.holes, pick); });
    return G.join('\n');
  }
  return null;
}

(async () => {
  const problemas = [], avisos = [];
  const tareas = [], meta = [];
  for (const ex of T.ejercicios) {
    if (!CONF[ex.id] || (process.env.SOLO && ex.id !== process.env.SOLO)) continue;
    const final = ex.final.code;
    tareas.push(() => ejecutar(ex.id, final, true)); meta.push({ ex, base: 1 });
    tareas.push(() => ejecutar(ex.id, final)); meta.push({ ex, base: 2 });
    ex.steps.forEach((s, k) => {
      if (!s.holes) return;
      if (!sustituir(final, s, {})) { problemas.push(ex.id + ' paso ' + (k + 1) + ': el paso relleno no aparece en el programa final'); return; }
      const ids = Object.keys(s.holes);
      for (const h of ids) {
        const cands = new Set([...s.holes[h].ok, ...(s.extra || []).map(e => e[0]), ...ids.filter(x => x !== h).map(x => s.holes[x].ok[0])]);
        for (const v of cands) {
          if (v === s.holes[h].ok[0]) continue;
          const prog = sustituir(final, s, { [h]: v });
          tareas.push(() => ejecutar(ex.id, prog));
          meta.push({ ex, paso: k + 1, h, v, buena: s.holes[h].ok.includes(v) });
        }
      }
    });
  }
  console.log('variantes:', tareas.length);
  const res = await pool(tareas);
  const ref = {}, resumen = {};
  res.forEach((r, i) => {
    const m = meta[i];
    if (m.base === 1 && !(r.tipo === 'ok' && r.sal === m.ex.final.sal)) problemas.push(m.ex.id + ' (final): ' + r.tipo + ' ' + (r.msg || '') + '\n--- sale:\n' + r.sal + '\n--- el tutor dice:\n' + m.ex.final.sal);
    if (m.base === 2) ref[m.ex.id] = r.sal;
  });
  res.forEach((r, i) => {
    const m = meta[i];
    if (m.base) return;
    const igual = r.tipo === 'ok' && r.sal === ref[m.ex.id];
    const nom = m.ex.id + ' paso ' + m.paso + ' hueco ' + m.h + ' ← «' + m.v + '»';
    const clave = r.tipo === 'ok' ? (igual ? 'misma salida' : 'otra salida') : r.tipo;
    resumen[clave] = (resumen[clave] || 0) + 1;
    const conocida = ACEPTADAS[m.ex.id + '|' + m.h + '|' + m.v];
    if (m.buena && !igual && conocida) avisos.push(nom + ': aceptada a propósito (' + conocida + ')');
    else if (m.buena && !igual) problemas.push(nom + ': es una respuesta aceptada pero ' + (r.tipo === 'ok' ? 'da otra salida' : r.tipo) + ' ' + (r.msg || '') + (r.tipo === 'ok' ? '\n' + r.sal + '\n--- esperada:\n' + ref[m.ex.id] : ''));
    if (!m.buena && igual) avisos.push(nom + ': se rechaza, pero da la misma salida con todos los datos de prueba');
  });
  console.log('resultado de las piezas:', resumen);
  console.log('\nPROBLEMAS (' + problemas.length + ')\n' + problemas.join('\n'));
  console.log('\nAVISOS (' + avisos.length + ')\n' + avisos.join('\n'));
})();
