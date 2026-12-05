# Plan: terminar la copia y publicarla en mabemoba/proamp (2026-12-05)

**HECHO el 2026-12-05:** los 8 pasos completos. Publicado en https://mabemoba.github.io/proamp/ (commit 8fe6235). Estado actual en TRASPASO.md.

Andrew (5-12-2026, en el chat): «si es completamente funcional súbela a mi propio repositorio llamado proamp en GitHub, sustituye a la antigua y pon esta, pero solamente cuando tenga todos los ejercicios y funcionalidades hechos de todas las asignaturas; quita inglés, el resto pon todas». Ha dado libertad total de consumo y NO quiere preguntas: decidir con sentido común y seguir.

## Estado comprobado (Playwright, 5-12)
- Menú: teclado, botones, puntos, selector, visor y los 30 documentos enlazados funcionan.
- 10 de 13 creadores hacen un examen entero, corrigen y dan nota sin errores JS: BAE UT1-4, BAE UT5, ITK UT1-2, ITK UT3-5, ETS simulador y UT4-5, DJK UT1 y UT2, SSF UT2, LND UT1-2.
- Sin probar a fondo: los 3 de Programación (CrearPrograma/…U1, U2, U3): llevan editor de Java/pseudocódigo/diagramas. Falta escribir código, Ejecutar, Entregar y ver la nota.

## Lo que falta (en este orden)
1. **Probar Programación U1, U2 y U3** de principio a fin (código que compile y ejecute, entrega y nota). Arreglar solo si falla por el estilo nuevo (`Herramientas/proamp-creadores.css`).
2. **Crear el creador que falta: LND UT3 «XPath y XSLT»** (datos.js: LND, examen `ut3`, ahora solo tiene resumen). Copiar el patrón de `CreadorExamenLND/creadorExamenLND_UT1-2.html` (misma estructura, clases y tokens; enlazar `../proamp-creadores.css`). Contenido sacado de `LenguajesDeMarcas/UT3/Apuntes/UT3_T05_Resumen_examen_UT3.pdf` (leerlo entero). Corrección automática en el navegador: XPath con `document.evaluate` comparando nodos con la expresión buena; XSLT con `XSLTProcessor` comparando la tabla HTML resultante. Varias versiones por ejercicio (banco). Añadir `creador: { ruta: '../CreadorExamenLND/creadorExamenLND_UT3.html' }` en datos.js y reconstruir (`node fuente/build.js` en RepasoExamenes).
3. **Quitar Inglés (IKL)**: borrar su objeto de `ASIGNATURAS` en datos.js (el dibujo IKL de app.js:38 puede quedarse) y no publicar `CesarManrique/Inglés`.
4. **«Ayuda» vacía** en 6 asignaturas: en el diseño de José es opcional (herramientas de apoyo, solo BAE tiene TutorBD). No bloquea la publicación; no inventar tutores.
5. **Marca ProAMP** (es la web de Andrew): logo de la daga de ProAMP + «Pro**AMP**» en Jost (copiar el SVG y el favicon de `Documents\AMPWEB\proamp\web`). Cambiar solo texto visible: app.js:52 (LOCKUP), app.js:268 («Concep · 1.º DAM · 2026-2027» → «ProAMP · …»), app.js:280, template.html título; en los 14 creadores los textos «Concep»/«CONCEP» visibles y el símbolo `#concep-simbolo` / el SVG del lockup del TutorBD. NUNCA tocar clases ni claves en minúscula (`concep`, `concep-dark`, `concep.` de localStorage). Añadir al aviso del menú una línea de créditos: exámenes basados en el repaso de 1.º DAM de JoseConcep10 (github.com/JoseConcep10/1DAM).
6. **Revisión final** con Playwright a 1440 y 390 px (menú, una asignatura, visor, 3 creadores) y sin errores JS.
7. **Publicar** (reglas de Andrew: UN commit y UN push, con calma; al compañero le bloquearon la cuenta por ir rápido):
   - Copia de seguridad: zip de `Documents\AMPWEB\proamp\web` (sin `.git`) en `Documents\AMPWEB\proamp\copia-web-v12-2026-12-05.zip`.
   - En `proamp\web` (repo git de github.com/mabemoba/proamp, Pages desde main): borrar los archivos de la ProAMP antigua (no `.git`) y poner: `index.html` que redirige a `CesarManrique/Herramientas/RepasoExamenes/RepasoExamenes.html` (como el de José), el árbol `CesarManrique` sin `Inglés`, `.nojekyll`. NO copiar `.github`, `servidor-local.js`, `INICIAR.bat`, `TRASPASO.md`, `PLAN-PUBLICAR.md`, capturas ni el README de José.
   - Poner `?v=13` en los `<link>` a `proamp-creadores.css` de los creadores.
   - `git add -A`, un commit y un push. Esperar ~2 min y comprobar https://mabemoba.github.io/proamp/ (portada, una asignatura y un creador). Enseñársela a Andrew con `Start-Process https://mabemoba.github.io/proamp/` (siempre la portada).
8. **Cerrar**: actualizar `Documents\AMPWEB\proamp\TRASPASO.md` y `DESIGN.md` (la ProAMP publicada es ahora este repaso), la memoria `proamp-proyecto.md`, `repaso-jose\TRASPASO.md` y una entrada en `Documents\AMPWEB\DIARIO_DESARROLLO.md`.

## Para trabajar
- Servidor local: `node servidor-local.js` en `Documents\AMPWEB\repaso-jose` (puerto 8099; se para al cerrar la sesión que lo lanzó).
- Capturas de revisión con Playwright (herramientas `mcp__plugin_playwright_playwright__*`).
- Responder en español, llamarle Andrew. Reglas globales en `~\.claude\CLAUDE.md`.
