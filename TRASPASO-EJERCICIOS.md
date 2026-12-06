# Traspaso: apartado «Ejercicios» (2026-12-05, sin terminar)
Rama local `proamp` (NUNCA push). Hecho: fusión de los 8 commits de José (f35b38d): tema claro fijo, carrusel quieto, créditos, ETS con marca y `proamp-creadores.css?v=13`. NO publicar (orden nueva): todo en local. No tocar `Tutor*.html` (menos TutorBD) ni `fuente-creadores/tutores/` (otras sesiones); commits con rutas concretas, nunca `git add -A`. `marca.js` solo con rutas concretas.

## Diseño decidido (falta escribirlo)
- `fuente-creadores/ejercicios/sandbox.js` (HECHO): ejecuta los `<script>` de un creador en Node con DOM falso y lee sus globales. Probado en los 11 HTML: BANK, DESARROLLO, TEMAS, BANCO_ER/NORM, EJ1-5, CE.BANK. LND UT3 falla al parsear XML en app.js, pero su banco carga.
- `ejercicios/base.js`+`base.css`: `window.PX` común (id = `?ejercicio=`, `asig`, `lista()`, `otro()`, `ir()`, `aLista()`: si está en el iframe del menú pone `parent.location.hash='#/ASIG/ejercicios'`, si no va a `RepasoExamenes.html#/ASIG/ejercicios`). Barra fija: Comprobar · Ver la solución · Otro ejercicio; arriba «← Ejercicios».
- Un adaptador por familia `{lista(), abrir(id)}`. `extraer.js` llama a `PX.lista()` en el sandbox y escribe `RepasoExamenes/fuente/ejercicios.js` (`EJERCICIOS[nombreArchivo] = [[id,tipo,tema,texto,n]]`). `inyectar.js` mete base+adaptador entre marcas antes de `</body>` (idempotente). Así ids iguales en ambos lados.
- REGLA: el objeto `examen` de práctica lleva siempre `corregido:false` (así `guardarAlSalir`, `data-ir=inicio` y la nota no guardan nada); el estado corregido lo lleva PX. Las casillas de ideas las maneja PX (escucha en captura y para la propagación).
- Test (DJK, ITK, SSF, ETS): por TEMA (`t-k`), pregunta a pregunta con «Siguiente», resumen «X de N». Desarrollo `d-i`, multi `m-i`, enlazar `e-i` sueltos. ETS separa caso/teoría. Render con htmlTest/htmlDev/htmlMulti/htmlEnl/htmlPregunta(it,0,c).
- BAE UT1-4: `c-<tema>` CREATE e `id` de cada SELECT; `cargarMotor()`, `examen={practica:true,tema,items:[it]}`, cajaTabla+htmlItem, Corrector.corregirSelect/Create.
- BAE UT5: `er-/rel-/norm-<id>`; cuerpoER/Rel/Norm + corregir(e) + bloqueCorreccion(e,r,true); `refrescar` apuntando a PX y volver a `inicio` al salir. No tocar `EX`.
- LND UT1-2: `1..5-i`; examen con todos los ej rellenos (el elegido en su sitio), EJS[k](c). LND UT3: series XPath/errores por XML, huecos/hojas/teoría sueltos; rellenar `ej3.ok=[]`, `ej4.r={total:0}`; montar con `montar.js`.
- PRO U2/U3: `CE.app.go('practice', id)` + MutationObserver que añade «Otro ejercicio» y «Ejercicios» a la barra. U1: `__CEX` (D, go, gradeQuestion, setViewing); práctica en `D.enCurso` con `antes` guardado, se intercepta `data-cmd=submit` y se restaura al salir y al cargar.
- Menú (`fuente/app.js`): 4.º apartado Examen·Ejercicios·Resumen·Ayuda; `documentos()` añade `ejercicios` desde EJERCICIOS; `tot` genérico; `altura()` = panel activo; ruta `#/A/ex/ejercicio/<id>` → visor con `&ejercicio=&asig=`; lista por unidad > tipo (`details`) con buscador y «Aprender paso a paso» si el examen tiene `ayudas`. `build.js` mete ejercicios.js. Textos con `humanizer`.

## Después
Revisión Playwright (servidor-local.js, 8099; 14 creadores bien/mal, 1440/768/375, claro/oscuro), traspasos, DESIGN y diario (sin publicar).
