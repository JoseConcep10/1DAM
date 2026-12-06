// Prueba en el navegador cada pieza de los pasos de XPath y XSLT de TutorLND (con correr.js: node correr.js lnd ejecutar.js).
// Para cada hueco y cada pieza posible, rellena el paso y lo ejecuta con el XML del ejercicio y con el oculto (xml2):
//  - la solución tiene que ejecutarse sin error y devolver algo en los dos;
//  - una pieza que el tutor da por buena (ok) tiene que dar lo mismo que la solución;
//  - una pieza falsa o con explicación de error (bad) NO puede dar lo mismo, porque el tutor la aceptaría.
// Devuelve además el HTML de las hojas finales para compararlo con el XSLT de Java (xslt.js).
async (page) => {
  return await page.evaluate(() => {
    const T = window.__tutor, out = { problemas: [], avisos: [], probadas: 0, finales: {} };
    const igual = (s, a, n) => {
      if (s.run === 'xpath') { const x = T.xpRes(a, s.xml, n); return x.error ? { err: x.error } : { r: x }; }
      const x = T.xsltRun(a, s.xml, n); return x.err ? { err: x.err } : { r: canon(x.caja) };
    };
    const mismo = (s, a, b) => s.run === 'xpath' ? mismoResultado(a, b) : a === b;
    for (const ex of T.EXS) {
      ex.steps.forEach((s, k) => {
        if (!s.run) return;
        const nom = ex.id + ' paso ' + (k + 1);
        const sol = s.code.replace(/⟦(\w+)⟧/g, (m, h) => s.holes[h].ok[0]);
        const ref = [1, 2].map(n => igual(s, sol, n));
        ref.forEach((r, i) => {
          if (r.err) out.problemas.push(nom + ': la solución da error con xml' + (i + 1) + ': ' + r.err);
          else if (s.run === 'xpath' && r.r.tipo === 'nodos' && !r.r.nodos.length) out.problemas.push(nom + ': la solución no devuelve nada con xml' + (i + 1));
        });
        for (const h of s.holeIds) {
          const H = s.holes[h], ids = s.holeIds;
          const cands = new Set([...H.ok, ...(s.extra || []).map(e => e[0]), ...ids.filter(x => x !== h).map(x => s.holes[x].ok[0])]);
          for (const v of cands) {
            if (v === H.ok[0]) continue;
            if (H.set && ids.some(x => x !== h && s.holes[x].set === H.set && s.holes[x].ok.includes(v))) continue;
            out.probadas++;
            const txt = s.code.replace(/⟦(\w+)⟧/g, (m, x) => x === h ? v : s.holes[x].ok[0]);
            const rs = [1, 2].map(n => igual(s, txt, n));
            const same = rs.every((r, i) => !r.err && !ref[i].err && mismo(s, r.r, ref[i].r));
            const buena = H.ok.includes(v), falsa = (H.bad && H.bad[v]) || (s.extra || []).some(e => e[0] === v && !buena);
            const n = nom + ' hueco ' + h + ' ← «' + v + '»';
            if (buena && !same) out.problemas.push(n + ': se da por buena pero no da lo mismo que la solución' + (rs.find(r => r.err) ? ' (' + rs.find(r => r.err).err + ')' : ''));
            if (!buena && same) (falsa ? out.problemas : out.avisos).push(n + ': da lo mismo que la solución con los dos XML, así que el tutor la acepta' + (falsa ? ', pero el tutor dice que está mal' : ''));
          }
        }
      });
      if (ex.final && ex.final.xslt) { const r = T.xsltRun(ex.final.code, ex.final.xslt, 1); out.finales[ex.id] = r.err ? 'ERROR ' + r.err : r.caja.innerHTML; }
      if (ex.final && ex.final.xpaths) ex.final.xpaths.forEach(([q, e]) => { const r = T.xpRes(e, ex.final.xml, 1); if (r.error || (r.tipo === 'nodos' && !r.nodos.length)) out.problemas.push(ex.id + ' final: «' + e + '» ' + (r.error || 'no devuelve nada')); });
    }
    return out;
  });
}
