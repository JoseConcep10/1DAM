// Recorre un tutor entero en el navegador (Playwright: browser_run_code_unsafe con este archivo).
// Antes, navegar al tutor (TutorPRO.html o TutorLND.html). Para cada paso de cada ejercicio:
//   1) lo hace con un fallo y comprueba que sale «Hay … que corregir» con una explicación sin «undefined»;
//   2) en el primer paso de cada ejercicio prueba también «Ver solución»;
//   3) lo hace bien tocando fichas y huecos y comprueba «¡Correcto!»; al final, la pantalla de resultado.
async (page) => {
  const errores = [];
  page.on('pageerror', e => errores.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errores.push('console: ' + m.text()); });
  const url = page.url().split('?')[0];
  await page.goto(url);
  await page.evaluate(() => localStorage.clear());
  await page.goto(url);
  const informe = await page.evaluate(async () => {
    const out = [], T = window.__tutor;
    const q = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)];
    const fbTxt = () => (q('#fb') || {}).textContent || '';
    const pon = (label, zona) => {
      const c = qa('.pool [data-chip]').find(b => b.textContent === label);
      if (!c) throw new Error('no encuentro la ficha «' + label + '»');
      c.click();
      const z = q(`[data-zone="${CSS.escape(zona)}"]`);
      if (!z) throw new Error('no encuentro el hueco ' + zona);
      z.click();
    };
    const token = (group, v, slot) => {
      const t = qa('[data-drag]').find(b => b.dataset.drag === 't|' + group + '|' + v);
      if (!t) throw new Error('no encuentro la etiqueta ' + v);
      t.click(); q(`[data-zone="${CSS.escape(slot)}"]`).click();
    };
    const hacer = (s, fallo) => {
      if (s.kind === 'code') {
        let malo = null;
        if (fallo) {
          const ex = (s.extra || []).map(e => e[0]);
          for (const h of s.holeIds) { const m = ex.find(l => !s.holes[h].ok.includes(l)); if (m) { malo = [h, m]; break; } }
          if (!malo) { const h = s.holeIds[0], otro = s.holeIds.find(x => !s.holes[h].ok.includes(s.holes[x].ok[0])); malo = otro ? [h, s.holes[otro].ok[0]] : null; }
        }
        if (malo) pon(malo[1], 'h:' + malo[0]);
        s.holeIds.forEach(h => { if (!malo || h !== malo[0]) { if (!qa('.pool [data-chip]').some(b => b.textContent === s.holes[h].ok[0])) return; pon(s.holes[h].ok[0], 'h:' + h); } });
        return !!malo;
      }
      if (s.kind === 'slots') {
        s.slots.forEach((sl, k) => {
          const ok = Array.isArray(sl.expect) ? sl.expect[0] : sl.expect;
          const vals = s.tokens.find(t => t[0] === sl.group)[1];
          const v = fallo && k === 0 ? vals.find(x => x !== ok && !(Array.isArray(sl.expect) && sl.expect.includes(x))) : ok;
          token(sl.group, v, sl.id);
        });
        return true;
      }
      s.zones.forEach((z, k) => z.expect.forEach((l, j) => {
        const otra = s.zones[(k + 1) % s.zones.length].id;
        pon(l, fallo && k === 0 && j === 0 ? otra : z.id);
      }));
      return true;
    };
    for (const ex of T.EXS) {
      q('#home-btn').click();
      q(`.card[data-id="${ex.id}"]`).click();
      for (let k = 0; k < ex.steps.length; k++) {
        const s = ex.steps[k], nom = ex.id + ' paso ' + (k + 1);
        try {
          if (hacer(s, true)) {
            q('#b-check').click();
            if (!q('.fb.mal')) out.push(nom + ': con un fallo no sale «Hay … que corregir» → ' + fbTxt().slice(0, 160));
            if (/undefined|null|NaN/.test(fbTxt())) out.push(nom + ': explicación rara → ' + fbTxt().slice(0, 200));
            if (k === 0) {
              const bs = q('#b-sol');
              if (!bs) out.push(nom + ': no aparece «Ver solución» tras fallar');
              else { bs.click(); if (!q('.fb.sol')) out.push(nom + ': «Ver solución» no enseña la solución'); if (/undefined|null|NaN/.test(fbTxt())) out.push(nom + ': solución rara'); }
            }
          }
          q('#b-reset').click();
          hacer(s, false);
          q('#b-check').click();
          if (!q('.fb.ok')) out.push(nom + ': bien hecho no sale «¡Correcto!» → ' + fbTxt().slice(0, 300));
          if (/undefined|null|NaN/.test(fbTxt())) out.push(nom + ': resumen raro → ' + fbTxt().slice(0, 200));
          const nx = q('#b-next'); if (!nx) { out.push(nom + ': no hay botón de seguir'); break; }
          nx.click();
        } catch (e) { out.push(nom + ': ' + e.message); break; }
      }
      if (!q('.paso.final')) out.push(ex.id + ': no llega a la pantalla final');
      else if (/undefined|null|NaN/.test(q('.paso.final').textContent)) out.push(ex.id + ': final raro');
    }
    q('#home-btn').click();
    const hechos = qa('.card.hecho').length, total = qa('.card').length;
    return { fallos: out, hechos, total };
  });
  return { ...informe, errores };
}
