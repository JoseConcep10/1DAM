// Comprueba con el analizador de Java el XML y las DTD de TutorLND: node fuente-creadores/tutores/verificar/xml.js [carpeta-temporal]
// - Trozos que el tutor da por bien o mal formados, nombres de etiqueta, contactos de la agenda y cambios del hospital.
// - Cada pieza de cada hueco de los pasos de XML y DTD: con las buenas el documento queda bien formado (o válido);
//   con las malas, no. Si una mala deja el documento válido, el hueco tiene que explicar por qué no se acepta
//   (bad[pieza]); si no lo explica, es un problema.
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
global.window = {};
require(path.join(__dirname, '..', 'lnd', 'datos.js'));
const T = window.TUTOR, EX = id => T.ejercicios.find(e => e.id === id);
const tmp = process.argv[2] || path.join(os.tmpdir(), 'tutor-xml');
fs.rmSync(tmp, { recursive: true, force: true });
fs.mkdirSync(tmp, { recursive: true });

const DECL = '<?xml version="1.0" encoding="UTF-8"?>\n';
const casos = []; // { nom, doc, quiere: 'ok' | 'no', explica?: texto }
const caso = (nom, doc, quiere, explica) => casos.push({ nom, doc, quiere, explica });
const fill = (code, holes, pick) => code.replace(/⟦(\w+)⟧/g, (m, h) => pick[h] !== undefined ? pick[h] : holes[h].ok[0]);
const sinMarcas = s => s.replace(/^«|»$/g, '');

// 1) formado: trozos y nombres
const fo = EX('formado');
fo.steps[1].zones.forEach(z => z.expect.forEach(t => caso('formado · trozo ' + t, t, z.id === 'bien' ? 'ok' : 'no')));
fo.steps[2].zones.forEach(z => z.expect.forEach(t => caso('formado · nombre ' + t, t.replace(/>$/, '/>'), z.id === 'vale' ? 'ok' : 'no',
  t === '<xmlDatos>' ? 'reservado por la norma; el tutor avisa de que algunos programas lo aceptan' : '')));

// 2) agenda: cada contacto con la DTD
const va = EX('valida'), AGENDA = va.dado[2];
va.steps[1].slots.forEach(sl => caso('valida · ' + sl.id + ' ' + sinMarcas(sl.txt), DECL + '<!DOCTYPE agenda [\n' + AGENDA + '\n]>\n<agenda>' + sinMarcas(sl.txt) + '</agenda>', sl.expect === 'Valida' ? 'ok' : 'no'));

// 3) hospital: cada cambio del paso 2 sobre el XML con la DTD buena
const ho = EX('hospital-dtd'), HX = ho.dado[2], HDTD = ho.final.code;
const CAMBIO = {
  'prioridad="alta" en una cita': x => x.replace('prioridad="urgente"', 'prioridad="alta"'),
  'especialista="m9"': x => x.replace('especialista="m2"', 'especialista="m9"'),
  'Dos médicos con id="m1"': x => x.replace('<medico id="m2">', '<medico id="m1">'),
  '<medico id="1">': x => x.replace('<medico id="m1">', '<medico id="1">'),
  'Una cita sin el atributo medico': x => x.replace('<cita medico="m2">', '<cita>'),
  '<fecha> antes que <paciente>': x => x.replace('<paciente>Pedro Díaz</paciente><fecha>2026-12-02</fecha>', '<fecha>2026-12-02</fecha><paciente>Pedro Díaz</paciente>'),
  'Dos <observaciones> en una cita': x => x.replace('<observaciones>Dolor persistente</observaciones>', '<observaciones>Dolor persistente</observaciones><observaciones>Otra</observaciones>'),
  '<medicos></medicos> vacío': x => x.replace(/<medicos>[\s\S]*?<\/medicos>/, '<medicos></medicos>'),
  'Una etiqueta <telefono> nueva en un médico': x => x.replace('<especialidad>Cardiología</especialidad></medico>', '<especialidad>Cardiología</especialidad><telefono>1</telefono></medico>'),
  '<citas></citas> vacío': x => x.replace(/<citas>[\s\S]*?<\/citas>/, '<citas></citas>'),
  'Quitar las observaciones de la primera cita': x => x.replace(/\s*<observaciones>Dolor persistente<\/observaciones>/, ''),
  'especialista="m1" en la segunda cita': x => x.replace('<cita medico="m2">', '<cita medico="m2" especialista="m1">'),
  'prioridad="normal" en la segunda cita': x => x.replace('<cita medico="m2">', '<cita medico="m2" prioridad="normal">')
};
caso('hospital · XML tal cual', DECL + HDTD + '\n' + HX, 'ok');
ho.steps[1].zones.forEach(z => z.expect.forEach(t => {
  const f = CAMBIO[t];
  if (!f) { console.log('FALTA el cambio de «' + t + '» en xml.js'); return; }
  const x = f(HX);
  if (x === HX) console.log('El cambio «' + t + '» no ha cambiado nada: revisa xml.js');
  caso('hospital · ' + t, DECL + HDTD + '\n' + x, z.id === 'si' ? 'ok' : 'no');
}));

// 4) pasos de código de XML y DTD: cada pieza en cada hueco
const COMPONER = {
  fallos: c => c,
  especiales: c => c,
  huecos: c => EX('huecos').dado[2].replace('<!DOCTYPE instituto SYSTEM "instituto.dtd">', '<!DOCTYPE instituto [\n' + c + '\n]>'),
  liga: c => DECL + c + '\n' + EX('liga').dado[2],
  'hospital-dtd': c => DECL + c + '\n' + HX
};
caso('fallos · XML del enunciado', EX('fallos').dado[2], 'no');
for (const ex of T.ejercicios) {
  if (!COMPONER[ex.id]) continue;
  if (ex.final.code) caso(ex.id + ' · solución final', COMPONER[ex.id] === COMPONER.liga || COMPONER[ex.id] === COMPONER.fallos || COMPONER[ex.id] === COMPONER.especiales ? ex.final.code : COMPONER[ex.id](ex.final.code), 'ok');
  ex.steps.forEach((s, k) => {
    if (!s.holes || s.run) return;
    const ids = Object.keys(s.holes);
    caso(`${ex.id} paso ${k + 1} · bien relleno`, COMPONER[ex.id](fill(s.code, s.holes, {})), 'ok');
    for (const h of ids) {
      const cands = new Set([...s.holes[h].ok, ...(s.extra || []).map(e => e[0]), ...ids.filter(x => x !== h).map(x => s.holes[x].ok[0])]);
      for (const v of cands) {
        if (v === s.holes[h].ok[0]) continue;
        const buena = s.holes[h].ok.includes(v);
        // Pieza ajena: es la buena de otro hueco o una falsa pensada para otro hueco. Aunque el documento quede bien
        // formado, el contenido es otro; el tutor dice que esa pieza no es de este hueco.
        const ajena = !buena && !(s.holes[h].bad && s.holes[h].bad[v]) && ids.some(x => x !== h && (s.holes[x].ok.includes(v) || (s.holes[x].bad && s.holes[x].bad[v])));
        caso(`${ex.id} paso ${k + 1} · hueco ${h} ← «${v}»`, COMPONER[ex.id](fill(s.code, s.holes, { [h]: v })), buena ? 'ok' : 'no', !buena && ((s.holes[h].bad && s.holes[h].bad[v]) || (ajena && 'es la pieza de otro hueco')));
      }
    }
  });
}

casos.forEach((c, i) => fs.writeFileSync(path.join(tmp, 'c' + String(i).padStart(4, '0') + '.xml'), c.doc));
const out = execFileSync('java', [path.join(__dirname, 'Validar.java'), tmp], { encoding: 'utf8', maxBuffer: 1 << 24 });
const res = {};
out.trim().split(/\r?\n/).forEach(l => { const [f, estado, msg] = l.split('\t'); res[+f.slice(1, 5)] = { estado, msg }; });
const problemas = [], avisos = [];
const cuenta = {};
casos.forEach((c, i) => {
  const r = res[i], acepta = r.estado === 'BIEN' || r.estado === 'VALIDO';
  cuenta[r.estado] = (cuenta[r.estado] || 0) + 1;
  if (c.quiere === 'ok' && !acepta) problemas.push(`${c.nom}: el tutor lo da por bueno, pero Java dice ${r.estado}: ${r.msg}`);
  if (c.quiere === 'no' && acepta) (c.explica ? avisos : problemas).push(`${c.nom}: el tutor lo rechaza, pero Java dice ${r.estado}` + (c.explica ? ` (el tutor lo explica: ${c.explica})` : ' y el tutor no explica por qué'));
});
console.log('casos:', casos.length, cuenta);
console.log('\nPROBLEMAS (' + problemas.length + ')\n' + problemas.join('\n'));
console.log('\nAVISOS (' + avisos.length + ')\n' + avisos.join('\n'));
