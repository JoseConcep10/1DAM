// Monta creadorExamenLND_UT3.html a partir de la cabecera de UT1-2 y de los trozos de esta carpeta.
// Corta UT1-2 por marcas (</style> y </noscript>), no por números de línea, y al final pasa la marca ProAMP.
const fs = require('fs'), path = require('path');
const aqui = __dirname, base = 'C:/Users/espacegamers/Documents/AMPWEB/repaso-jose/CesarManrique/Herramientas/CreadorExamenLND/';
const T = fs.readFileSync(base + 'creadorExamenLND_UT1-2.html', 'utf8');
const iS = T.indexOf('\n</style>'); let iN = T.indexOf('</noscript>') + '</noscript>'.length; if (T[iN] === '\r') iN++;
let cab = T.slice(0, iS)
  .replace('<title>Creador de examen UT1–UT2 · Lenguajes de Marcas</title>', '<title>Creador de examen UT3 · Lenguajes de Marcas</title>')
  .replace('content="Creador de examen de Lenguajes de Marcas: XML, DTD y teoría básica, como el examen real."', 'content="Creador de examen de Lenguajes de Marcas: XPath y XSLT, con las expresiones y las hojas corregidas al ejecutarlas."');
if (!cab.includes('examen UT3 ·') || !cab.includes('XPath y XSLT')) throw new Error('cabecera');
const resto = T.slice(iS + 1, iN);
if (!resto.startsWith('</style>') || !resto.trimEnd().endsWith('</noscript>')) throw new Error('resto');
const t = f => fs.readFileSync(path.join(aqui, f), 'utf8');
const html = cab + '\n' + t('estilos.css') + resto +
  '\n<script>\nconst CONFIG = {"id":"lnd_ut3","unidades":"UT3","titulo":"XPath y XSLT"};\n</script>\n<script>\n' + t('banco.js') + '</script>\n<script>\n' + t('motor.js') + '</script>\n<script>\n' + t('app.js') + '\n</script>\n</body>\n</html>\n';
const final = require(path.join(aqui, '..', 'marca', 'marca.js')).marcar(html).t;
fs.writeFileSync(base + 'creadorExamenLND_UT3.html', final);
console.log('montado', final.length);
