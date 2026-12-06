// Capturas de revisión de un tutor (con correr.js: node correr.js pro capturas.js). Para 1440, 768 y 375 px, en claro y oscuro:
//  1) portada; 2) primer paso de un ejercicio de código con una pieza mala ARRASTRADA con el ratón y «Comprobar»;
//  3) primer paso de un ejercicio de clasificar; 4) pantalla final de otro ejercicio.
// En cada pantalla mide si algo se sale por los lados. Guarda los PNG en CAPTURAS (variable de entorno) o en la carpeta temporal.
async (page) => {
  const path = require('path'), os = require('os'), fs = require('fs');
  const dir = process.env.CAPTURAS || path.join(os.tmpdir(), 'tutor-capturas');
  fs.mkdirSync(dir, { recursive: true });
  const url = page.url().split('?')[0], asig = /TutorLND/.test(url) ? 'lnd' : 'pro';
  const PLAN = asig === 'lnd' ? { code: 'pendientes', zonas: 'fallos', final: 'notas' } : { code: 'cuenta', zonas: 'teorema', final: 'burbuja' };
  const errores = [], informe = [];
  page.on('pageerror', e => errores.push(e.message));
  const desborde = () => page.evaluate(() => {
    const w = document.documentElement.clientWidth, fuera = [];
    if (document.documentElement.scrollWidth > w + 1) fuera.push('la página entera (' + document.documentElement.scrollWidth + ' > ' + w + ')');
    document.querySelectorAll('.chip, .slot, .zona, .esc, .btn, h1, h2, p, .salida, .codigo, .consola').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.width && (r.right > w + 1 || r.left < -1) && !el.closest('.codigo, .consola, .html-out')) fuera.push(el.className || el.tagName);
    });
    return [...new Set(fuera)].slice(0, 5);
  });
  const foto = async (nombre, full) => {
    const f = path.join(dir, nombre + '.png');
    await page.screenshot({ path: f, fullPage: !!full });
    const d = await desborde();
    informe.push(nombre + (d.length ? ' · SE SALE: ' + d.join(', ') : ' · sin desbordes'));
  };
  const abrir = id => page.evaluate(id => { document.querySelector('#home-btn').click(); document.querySelector(`.card[data-id="${id}"]`).click(); }, id);
  // Arrastra con el ratón de verdad la ficha «label» del montón hasta el hueco/zona «zona».
  const arrastrar = async (label, zona) => {
    const chip = page.locator('.pool [data-chip]').filter({ hasText: label }).first();
    await chip.scrollIntoViewIfNeeded();
    const a = await chip.boundingBox();
    const dst = page.locator(`[data-zone="${zona}"]`).first();
    await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
    await page.mouse.down();
    await dst.scrollIntoViewIfNeeded().catch(() => {});
    const b = await dst.boundingBox();
    for (let k = 1; k <= 8; k++) await page.mouse.move(a.x + a.width / 2 + (b.x + b.width / 2 - a.x - a.width / 2) * k / 8, a.y + a.height / 2 + (b.y + b.height / 2 - a.y - a.height / 2) * k / 8);
    await page.mouse.up();
    await page.waitForTimeout(120); // el motor ignora los clics 50 ms después de soltar
    return page.evaluate(z => !!document.querySelector(`[data-zone="${z}"] [data-chip]`) || document.querySelectorAll(`[data-zone="${z}"] .chip`).length > 0, zona);
  };
  for (const tema of ['light', 'dark']) for (const w of [1440, 768, 375]) {
    const tag = `${asig}-${w}-${tema === 'light' ? 'claro' : 'oscuro'}`;
    await page.setViewportSize({ width: w, height: w === 375 ? 812 : w === 768 ? 1024 : 900 });
    await page.goto(url + '?tema=' + tema);
    await page.evaluate(() => localStorage.clear());
    await page.goto(url + '?tema=' + tema);
    await foto(tag + '-1-portada');
    // 2) código: la primera pieza falsa arrastrada al primer hueco, el resto tocando; después «Comprobar»
    await abrir(PLAN.code);
    const s = await page.evaluate(id => { const ex = window.__tutor.EXS.find(e => e.id === id), s = ex.steps[0]; return { holes: s.holeIds, ok: s.holeIds.map(h => s.holes[h].ok[0]), malo: (s.extra || [])[0][0] }; }, PLAN.code);
    const llego = await arrastrar(s.malo, 'h:' + s.holes[0]);
    if (!llego) informe.push(tag + ' · el arrastre con el ratón NO ha dejado la pieza en el hueco');
    await page.evaluate(s => s.holes.slice(1).forEach((h, k) => {
      const c = [...document.querySelectorAll('.pool [data-chip]')].find(b => b.textContent === s.ok[k + 1]); if (!c) return;
      c.click(); document.querySelector(`[data-zone="h:${h}"]`).click();
    }), s);
    await page.click('#b-check');
    await page.locator('#fb').scrollIntoViewIfNeeded();
    await foto(tag + '-2-codigo', true);
    // 3) clasificar: una ficha arrastrada a la primera zona, sin comprobar
    await abrir(PLAN.zonas);
    const z = await page.evaluate(id => { const s = window.__tutor.EXS.find(e => e.id === id).steps[0]; return { label: s.zones[0].expect[0], zona: s.zones[0].id }; }, PLAN.zonas);
    if (!(await arrastrar(z.label, z.zona))) informe.push(tag + ' · el arrastre a la zona NO ha funcionado');
    await page.evaluate(() => window.scrollTo(0, 0));
    await foto(tag + '-3-zonas', true);
    // 4) final: se marca el ejercicio como acabado y se abre
    await page.evaluate(id => {
      const ex = window.__tutor.EXS.find(e => e.id === id), key = window.TUTOR.store;
      const db = JSON.parse(localStorage.getItem(key) || '{}');
      db[id] = { i: ex.steps.length, st: {}, solved: ex.steps.map((s, k) => k), sig: ex.steps.map(s => s.t + ':' + (s.holeIds || []).join(',')).join('|') };
      localStorage.setItem(key, JSON.stringify(db));
    }, PLAN.final);
    await page.goto(url + '?tema=' + tema);
    await abrir(PLAN.final);
    await foto(tag + '-4-final', true);
  }
  return { dir, informe, errores };
}
