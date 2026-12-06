// Monta un tutor paso a paso: node fuente-creadores/tutores/montar.js <asig>
// Sale CesarManrique/Herramientas/Tutor<ASIG>.html con:
//   la cabecera de TutorBD (favicon, fuentes, su <style> y la marca ProAMP), comun/extra.css,
//   <asig>/datos.js (define window.TUTOR), los scripts extra de <asig>/montar.json y comun/tutor.js.
// TutorBD solo se lee, nunca se cambia. montar.json (opcional): { "app": "TutorLND", "scripts": ["../../lnd_ut3/motor.js"] }
const fs = require('fs'), path = require('path');
const asig = (process.argv[2] || '').toLowerCase();
if (!/^[a-z0-9]+$/.test(asig)) { console.error('Uso: node montar.js <asig>   (por ejemplo: pro)'); process.exit(1); }
const aqui = __dirname, dir = path.join(aqui, asig);
const herr = path.join(aqui, '..', '..', 'CesarManrique', 'Herramientas');
const leer = f => fs.readFileSync(f, 'utf8').replace(/^﻿/, '');
const conf = fs.existsSync(path.join(dir, 'montar.json')) ? JSON.parse(leer(path.join(dir, 'montar.json'))) : {};
const app = conf.app || 'Tutor' + asig.toUpperCase();

const bd = leer(path.join(herr, 'TutorBD.html'));
const iStyle = bd.indexOf('</style>');
const cabeza = bd.slice(0, iStyle + '</style>'.length);
const link = bd.match(/<link rel="stylesheet" href="proamp-creadores\.css[^"]*">/);
const lockup = bd.match(/<button class="lockup"[\s\S]*?<\/button>/);
if (iStyle < 0 || !link || !lockup || !cabeza.includes('<title>TutorBD</title>') || !lockup[0].includes('class="app">TutorBD<')) throw new Error('TutorBD ha cambiado: revisa los cortes de montar.js');
const marca = lockup[0].replace(/<img [^>]*>/, '').replace('class="app">TutorBD<', 'class="app">' + app + '<');

const scripts = [path.join(dir, 'datos.js'), ...(conf.scripts || []).map(s => path.join(dir, s)), path.join(aqui, 'comun', 'tutor.js')];
const html = cabeza.replace('<title>TutorBD</title>', '<title>' + app + '</title>') + '\n' + link[0] + '\n<style>\n' + leer(path.join(aqui, 'comun', 'extra.css')) + '</style>\n</head>\n<body>\n<header class="top">\n  ' + marca + `
  <span class="sp"></span>
  <span class="ex-name" id="ex-name"></span>
  <button class="btn ghost icono" id="tema-btn" type="button" title="Cambiar tema" aria-label="Cambiar tema claro u oscuro"></button>
</header>
<main id="app"></main>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
` + scripts.map(f => '<script>\n' + leer(f).trim() + '\n</script>\n').join('') + '</body>\n</html>\n';
const out = path.join(herr, app + '.html');
fs.writeFileSync(out, html);
console.log('montado', out, html.length, 'bytes');
