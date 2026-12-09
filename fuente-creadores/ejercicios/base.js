// Modo práctica (aporte de Andrew). Con ?ejercicio=<id> el creador abre ese ejercicio solo, con su propia corrección.
// Común a todos los creadores: cada uno registra un adaptador { lista(), abrir(id), accion(nombre), cambio(ev), salir() }.
// lista() también la usa extraer.js (en Node) para hacer el índice del menú, así que los id salen de un solo sitio.
(function () {
  'use strict';
  const qs = new URLSearchParams(location.search);
  const enMenu = () => { try { return window.parent !== window && /RepasoExamenes/i.test(window.parent.location.pathname); } catch (e) { return false; } };
  const PX = window.PX = {
    id: qs.get('ejercicio'),
    asig: (qs.get('asig') || '').replace(/[^A-Za-z]/g, '').toUpperCase(),
    activo: false, ad: null,
    registrar(ad) { PX.ad = ad; },
    lista() { try { return PX.ad ? PX.ad.lista() : []; } catch (e) { return []; } },
    item(id) { return PX.lista().find(x => x.id === id) || null; },
    urlLista() { return location.href.replace(/\/Herramientas\/.*$/, '/Herramientas/') + 'RepasoExamenes/RepasoExamenes.html' + (PX.asig ? '#/' + PX.asig + '/ejercicios' : ''); },
    aLista() {
      if (enMenu() && PX.asig) { window.parent.location.hash = '#/' + PX.asig + '/ejercicios'; return; }
      location.href = PX.urlLista();
    },
    // Otro ejercicio del mismo tipo, al azar (si no hay más de ese tipo, de cualquiera)
    otro(id) {
      const l = PX.lista(), act = l.find(x => x.id === id);
      const mismo = l.filter(x => x.id !== id && act && x.tipo === act.tipo);
      const pool = mismo.length ? mismo : l.filter(x => x.id !== id);
      return pool.length ? pool[Math.floor(Math.random() * pool.length)].id : id;
    },
    ir(id) {
      PX.id = id; PX.activo = true;
      try { const u = new URL(location.href); u.searchParams.set('ejercicio', id); history.replaceState(history.state, '', u); } catch (e) { /* sin URL: no pasa nada */ }
      // Dentro del menú, su enlace sigue al ejercicio que se ve (sin recargar el visor: replaceState no dispara hashchange)
      if (enMenu()) try { const p = window.parent, h = p.location.hash, k = h.indexOf('/ejercicio/'); if (k >= 0) p.history.replaceState(p.history.state, '', h.slice(0, k) + '/ejercicio/' + encodeURIComponent(id)); } catch (e) { /* otro origen: no pasa nada */ }
      PX.ad.abrir(id);
    },
    arrancar() {
      if (!PX.id || !PX.ad) return;
      if (PX.item(PX.id)) PX.ir(PX.id); else PX.aLista();
    },
    // Piezas de pantalla para los creadores que usan mount() y topBar()
    cab(tipo, tema, derecha) {
      return topBar('<button class="btn btn--ghost btn--sm" data-px="lista">' + (IC.back || '') + 'Ejercicios</button><div class="modulo"><b>Práctica</b><span>' + esc(tipo + (tema ? ' · ' + tema : '')) + '</span></div>', derecha);
    },
    // hecho: ya se ha comprobado. botones: [[accion, texto, principal]] que se ponen en lugar de los de siempre
    barra(hecho, botones, otroTxt) {
      const b = (a, t, p) => '<button class="btn' + (p ? ' btn--primary' : '') + '" type="button" data-px="' + a + '">' + t + '</button>';
      const izq = botones ? botones.map(x => b(x[0], x[1], x[2])).join('')
        : hecho ? b('repetir', 'Intentar otra vez')
        : b('comprobar', (IC.check || '') + 'Comprobar', true) + b('solucion', 'Ver la solución');
      return '<div class="barra-fija px-barra"><div class="in">' + izq + '<span class="px-msg" id="px-msg" role="status"></span><span class="px-grow"></span>' +
        b('otro', otroTxt || 'Otro ejercicio', hecho && !botones) + '</div></div>';
    },
    msg(t) { const m = document.getElementById('px-msg'); if (m) m.textContent = t; },
    // Quita el «Ejercicio 3» o «Pregunta 1» del examen y pone lo que toca en la práctica
    // (si el tipo ya sale en la cabecera de la pregunta, pone «Ejercicio» para no repetirlo)
    etiqueta(html, txt) {
      const m = html.match(/<span class="n">(?:Pregunta|Ejercicio) \d+<\/span>\s*<span>(?:·\s*)?([^<]*)<\/span>/);
      const tit = m ? m[1].trim().toLowerCase() : '', low = String(txt).toLowerCase();
      const t = html.includes('>' + esc(txt) + '<') || (tit && (low.startsWith(tit) || tit.startsWith(low))) ? 'Ejercicio' : esc(txt);
      return html.replace(/<span class="n">(?:Pregunta|Ejercicio) \d+<\/span>/, '<span class="n">' + t + '</span>').replace(/<span class="pts" id="pe\d"[^>]*>[^<]*<\/span>/, ''); }
  };
  document.addEventListener('click', ev => {
    const b = ev.target.closest && ev.target.closest('[data-px]');
    if (b) {
      ev.preventDefault(); ev.stopPropagation();
      const a = b.dataset.px;
      if (a === 'lista') return PX.aLista();
      if (a === 'otro') return PX.ir(PX.otro(PX.id));
      if (PX.ad && PX.ad.accion) PX.ad.accion(a, b);
      return;
    }
    // Salir al inicio del creador por el logotipo: se deja la práctica sin guardar nada
    if (PX.activo && ev.target.closest && ev.target.closest('[data-ir="inicio"], [data-cmd="home"]')) { PX.activo = false; if (PX.ad && PX.ad.salir) PX.ad.salir(); }
  }, true);
  document.addEventListener('change', ev => { if (PX.activo && PX.ad && PX.ad.cambio && PX.ad.cambio(ev)) ev.stopPropagation(); }, true);
})();
