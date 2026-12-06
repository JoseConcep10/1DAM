// Práctica para BAE UT1–UT4: un CREATE TABLE o una consulta SELECT suelta, con Ejecutar y la corrección del creador.
(function () {
  'use strict';
  const TIPOS = { filtro: 'Filtros y orden', funciones: 'Funciones', agregado: 'Totales', group: 'GROUP BY', having: 'HAVING' };
  const plano = h => String(h).replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  function lista() {
    return TEMAS.flatMap(t => [{ id: 'c-' + t.id, tipo: 'CREATE TABLE', tema: t.nombre, txt: 'Crea la tabla ' + t.crear.tabla }]
      .concat(t.ejercicios.map(e => ({ id: e.id, tipo: TIPOS[e.tipo] || e.tipo, tema: t.nombre, txt: plano(enunciado(e.enunciado)) }))));
  }
  let S = null;   // { id, t, c, tipo }
  async function abrir(id) {
    const create = id.startsWith('c-');
    const t = create ? TEMAS.find(x => 'c-' + x.id === id) : TEMAS.find(x => x.ejercicios.some(e => e.id === id));
    const ej = create ? null : t.ejercicios.find(e => e.id === id);
    S = { id, t, c: false, tipo: create ? 'CREATE TABLE' : TIPOS[ej.tipo] || ej.tipo };
    await cargarMotor();
    bdTema(t);
    examen = { modo: 'practica', practica: true, tema: t, corregido: false, guardado: false, items: [create ? { tipo: 'create', texto: '' } : { tipo: 'select', ej, texto: '', prev: 0 }] };
    pintar();
  }
  function pintar() {
    const it = examen.items[0];
    mount(PX.cab(S.tipo, S.t.nombre) + '<main class="examen-page fade-in px-page">' + cajaTabla(S.t) + PX.etiqueta(htmlItem(it, 0, S.c), 'Ejercicio') + '</main>' + PX.barra(S.c));
    document.querySelectorAll('textarea.sql').forEach(ta => { try { ajustar(ta); } catch (e) { /* sin ajuste */ } });
    document.title = 'Práctica · ' + S.tipo + ' · Bases de datos';
  }
  function comprobar(forzar) {
    const it = examen.items[0], t = S.t;
    if (!forzar && !it.texto.trim()) { PX.msg('Escribe la consulta o pulsa «Ver la solución».'); return; }
    try { it.corr = it.tipo === 'create' ? Corrector.corregirCreate(t.crear, it.texto, () => new Motor.BD()) : Corrector.corregirSelect(it.ej, it.texto, bdTema(t)); }
    catch (e) { it.corr = { puntos: 0, problemas: [], error: e.message, motivo: 'No se pudo corregir.', sol: it.tipo === 'create' ? Corrector.solucionCreate(t.crear) : it.ej.sol, esperado: null }; }
    S.c = true; pintar();
  }
  PX.registrar({
    lista, abrir,
    accion(a) {
      if (a === 'comprobar') return comprobar(false);
      if (a === 'solucion') return comprobar(true);
      if (a === 'repetir') { S.c = false; examen.items[0].corr = null; examen.items[0].run = ''; return pintar(); }
    },
    salir() { examen = null; }
  });
  PX.arrancar();
})();
