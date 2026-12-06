// Prueba de ?grupo=<id> (con correr.js: node correr.js pro grupo.js). Abre cada tutor como lo abre el menú
// (?tema=light&v=…&grupo=…&embed=1) y mira que el grupo quede arriba, bajo la barra, con la raya de cobre un momento.
// También: grupo que no existe y sin grupo (portada arriba, sin marca) y con «reducir movimiento» (salto sin animación).
// Guarda capturas de la pantalla en CAPTURAS (variable de entorno) o en la carpeta temporal.
async (page) => {
  const path = require('path'), os = require('os'), fs = require('fs');
  const dir = process.env.CAPTURAS || path.join(os.tmpdir(), 'tutor-capturas');
  fs.mkdirSync(dir, { recursive: true });
  const base = page.url().split('?')[0].replace(/Tutor\w+\.html$/, '');
  const errores = [], informe = [];
  page.on('pageerror', e => errores.push(e.message));
  const medir = () => page.evaluate(() => {
    const m = document.querySelector('.grupo.marcado'), barra = document.querySelector('.top').offsetHeight;
    return { y: Math.round(window.scrollY), marcado: m ? m.dataset.grupo : null,
      arriba: m ? Math.round(m.getBoundingClientRect().top - barra) : null,
      cobre: m ? getComputedStyle(m, '::before').backgroundColor : null };
  });
  const CASOS = [['PRO', 'u2'], ['PRO', 'teo'], ['PRO', 'u3'], ['LND', 'xpath'], ['LND', 'xml'], ['ETS', 'ut34'], ['ETS', 'ut12'],
    ['ITK', 'ut12'], ['ITK', 'ut35'], ['DJK', 'ut1'], ['DJK', 'ut2'], ['SSF', null], ['PRO', 'noexiste']];
  for (const w of [1440, 375]) {
    await page.setViewportSize({ width: w, height: w === 375 ? 812 : 900 });
    for (const [a, g] of CASOS) {
      if (w === 375 && !['u2', 'xpath', 'ut34'].includes(g)) continue;
      await page.goto(base + 'Tutor' + a + '.html?tema=light&v=20261206&' + (g ? 'grupo=' + g + '&' : '') + 'embed=1');
      await page.waitForTimeout(1100); // lo que tarda el desplazamiento suave
      const r = await medir();
      const existe = await page.evaluate(g => !!document.querySelector(`.grupo[data-grupo="${g}"]`), g);
      let ok;
      if (g && existe) ok = r.marcado === g && (Math.abs(r.arriba - 16) <= 2 || await page.evaluate(() => Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight));
      else ok = r.y === 0 && !r.marcado;
      informe.push(`${w} ${a} ${g || '(sin grupo)'}: ${ok ? 'bien' : 'MAL'} · ${JSON.stringify(r)}${g && !existe && g !== 'noexiste' ? ' · EL GRUPO NO EXISTE' : ''}`);
      if (['u2', 'xpath', 'ut34'].includes(g)) await page.screenshot({ path: path.join(dir, `grupo-${a}-${g}-${w}.png`) });
    }
  }
  // La raya se quita sola
  await page.goto(base + 'TutorPRO.html?tema=dark&grupo=u3&embed=1');
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(dir, 'grupo-PRO-u3-oscuro.png') });
  await page.waitForTimeout(3000);
  informe.push('la raya se quita a los 2,6 s: ' + ((await medir()).marcado ? 'NO' : 'sí'));
  // Reducir movimiento: el salto es inmediato
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(base + 'TutorLND.html?tema=light&grupo=xpath&embed=1');
  await page.waitForTimeout(150);
  const q = await medir();
  informe.push('reducir movimiento: ' + (q.marcado === 'xpath' && Math.abs(q.arriba - 16) <= 2 ? 'salta sin animación' : 'MAL ' + JSON.stringify(q)));
  await page.emulateMedia({ reducedMotion: null });
  return { dir, informe, errores };
}
