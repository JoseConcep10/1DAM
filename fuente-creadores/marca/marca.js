// Cambia la marca visible de Concep a ProAMP. Idempotente: se puede pasar varias veces.
// No toca clases ni claves en minúscula (concep, concep-dark, concep.*), ni comentarios.
const fs = require('fs'), path = require('path');
const H = 'C:/Users/espacegamers/Documents/AMPWEB/repaso-jose/CesarManrique/Herramientas/';
const DAGA_CUERPO = '<g transform="rotate(180 50 110)">' +
  '<path class="chispa" fill="#D98C5F" d="M44 104 C40 84 50 66 47 44 C46 34 42 22 34 6 C41 13 45 19 47 25 C48 17 48 12 48 7 C54 20 56 32 56 46 C57 66 61 86 57 104 Z"/>' +
  '<path d="M51 100 V78 L48 72 V50" fill="none" stroke-width="2.6" stroke-linecap="round" style="stroke:var(--bg,#fff)"/>' +
  '<g fill="currentColor"><path d="M40 108 C33 103 28 97 25 90 C31 95 36 98 42 101 Z M60 108 C67 103 72 97 75 90 C69 95 64 98 58 101 Z"/>' +
  '<path d="M33 122 L27 118 L28 126 Z M67 122 L73 118 L72 126 Z"/>' +
  '<path d="M45 138 H55 L56 145 L54 147 L56 154 L54 156 L56 163 L54 165 L55 172 H45 L46 165 L44 163 L46 156 L44 154 L46 147 L44 145 Z"/>' +
  '<path d="M36 186 C38 177 44 172 50 172 C56 172 62 177 64 186 L60 181 L58 187 L54 180 L50 186 L46 180 L42 187 L40 181 Z"/></g>' +
  '<circle cx="50" cy="122" r="16" fill="none" stroke="currentColor" stroke-width="5"/>' +
  '<path class="chispa" fill="#D98C5F" d="M50 112 L55 122 L50 133 L45 122 Z"/></g>';
const SIMBOLO = '<symbol id="concep-simbolo" viewBox="16 26 68 194">' + DAGA_CUERPO + '</symbol>';
const favSvg = fs.readFileSync(path.join(__dirname, 'favicon.svg'), 'utf8').trim();
const FAVICON = '<link rel="icon" href="data:image/svg+xml,' + encodeURIComponent(favSvg).replace(/'/g, '%27') + '">';
const LOCK_VIEJO = '<svg viewBox="0 0 200 200" aria-hidden="true"><use href="#concep-simbolo"/></svg><span class="c-wordmark">Concep</span>';
const LOCK_NUEVO = '<svg viewBox="0 0 68 194" aria-hidden="true"><use href="#concep-simbolo"/></svg><span class="c-wordmark">Pro<b>AMP</b></span>';

function marcar(t) {
  const n = {};
  const rep = (clave, re, nuevo) => { t = t.replace(re, (...m) => { n[clave] = (n[clave] || 0) + 1; return typeof nuevo === 'function' ? nuevo(...m) : nuevo; }); };
  rep('simbolo', /<symbol id="concep-simbolo" viewBox="0 0 200 200">[\s\S]*?<\/symbol>/g, SIMBOLO);
  rep('lockup', new RegExp(LOCK_VIEJO.replace(/[.*+?^${}()|[\]\\/]/g, '\$&'), 'g'), LOCK_NUEVO);
  rep('eyebrow', />(?:Concep|CONCEP) · /g, '>ProAMP · ');
  rep('favicon', /<link rel="icon" href="data:image\/svg\+xml,(?![^"]*%238B3A2F)[^"]*">/gi, FAVICON);
  rep('titulo', /Repaso de exámenes · CONCEP/g, 'Repaso de exámenes · ProAMP');
  // TutorBD: daga en línea + palabra en texto (la imagen se queda oculta porque su JS la usa)
  rep('tutor-svg', /(<button class="lockup" id="home-btn"[^>]*>\s*)<svg viewBox="0 0 200 200" aria-hidden="true">[\s\S]*?<\/svg>/g, (m, a) => a + '<svg viewBox="16 26 68 194" aria-hidden="true">' + DAGA_CUERPO + '</svg>');
  rep('tutor-img', /(<img src="data:image\/png;base64,[^"]*" alt=")CONCEP(">)(?!\s*<span class="c-wordmark">)/g, (m, a, b) => a + b + '<span class="c-wordmark">Pro<b>AMP</b></span>');
  return { t, n };
}
module.exports = { marcar, SIMBOLO, FAVICON };

if (require.main === module) {
  const lista = [];
  (function andar(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) andar(p); else if (/\.html$/.test(e.name) && !/RepasoExamenes\.html$|examen-real\.html$/.test(e.name)) lista.push(p); } })(H);
  lista.push(H + 'RepasoExamenes/fuente/app.js');
  for (const f of process.argv.length > 2 ? process.argv.slice(2) : lista) {
    const a = fs.readFileSync(f, 'utf8'), { t, n } = marcar(a);
    if (t !== a) fs.writeFileSync(f, t);
    console.log(path.relative(H, f).padEnd(70), JSON.stringify(n));
  }
}
