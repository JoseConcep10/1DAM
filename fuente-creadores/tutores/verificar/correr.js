// Prueba un tutor sin el Playwright de la app: node fuente-creadores/tutores/verificar/correr.js pro [script.js]
// Abre un Chrome sin ventana (el Chrome instalado), va a http://localhost:8099/CesarManrique/Herramientas/Tutor<ASIG>.html
// (antes: node servidor-local.js) y ejecuta recorrer.js (o el script que se pase), que es una función async (page) => {...}.
// Playwright se toma de la caché de npx; se puede indicar otro con la variable PLAYWRIGHT.
const fs = require('fs'), path = require('path');
function buscarPlaywright() {
  if (process.env.PLAYWRIGHT) return require(process.env.PLAYWRIGHT);
  const npx = path.join(process.env.LOCALAPPDATA || '', 'npm-cache', '_npx');
  for (const d of fs.existsSync(npx) ? fs.readdirSync(npx) : []) {
    const p = path.join(npx, d, 'node_modules', 'playwright');
    if (fs.existsSync(p)) return require(p);
  }
  throw new Error('No encuentro Playwright: indica su carpeta en la variable PLAYWRIGHT');
}
(async () => {
  const asig = (process.argv[2] || 'pro').toUpperCase();
  const script = path.resolve(process.argv[3] || path.join(__dirname, 'recorrer.js'));
  const fn = eval('(' + fs.readFileSync(script, 'utf8').replace(/^(\s*\/\/.*\n)*/, '') + ')');
  const { chromium } = buscarPlaywright();
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
    await page.goto(`http://localhost:8099/CesarManrique/Herramientas/Tutor${asig}.html`);
    console.log(JSON.stringify(await fn(page), null, 1));
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
