# Repaso de exámenes · 1.º DAM

Web: https://joseconcep10.github.io/1DAM/

## Cómo editar la web

Todo lo que se ve en el menú sale de la carpeta
`CesarManrique/Herramientas/RepasoExamenes/fuente/`:

| Fichero | Qué contiene |
|---|---|
| `datos.js` | Las asignaturas, sus colores y los exámenes, resúmenes y ayudas de cada una |
| `app.js` | El funcionamiento: carrusel, apartados, visor… |
| `styles.css` | El aspecto |
| `template.html`, `concep.css`, `simbolo.svg.html` | La base de la página y la marca |
| `build.js` | Junta todo en `RepasoExamenes.html` |

1. Cambia los ficheros de `fuente/`, en tu ordenador o en github.com con el lápiz («Edit this file»).
2. Haz commit y push a `main`.
3. En un par de minutos la web se actualiza sola: la Action **Publicar la web** (pestaña *Actions*) construye el menú y lo publica. Si sale en rojo, ábrela para ver el error.

Para probarlo antes en tu ordenador: `node fuente/build.js` (o `deno run --allow-read --allow-write fuente/build.js`) dentro de `CesarManrique/Herramientas/RepasoExamenes`, y abre `RepasoExamenes.html`.

## Normas para no pisarnos

- **No edites `RepasoExamenes.html` a mano.** Se genera desde `fuente/` y cualquier cambio directo se pierde en la siguiente publicación.
- Haz `git pull` antes de empezar a trabajar.
- Un documento nuevo (PDF, creador…) se sube en su carpeta y se enlaza en `datos.js` con una ruta relativa al menú, igual que los que ya hay.
- Si dos personas cambian las mismas líneas a la vez, git avisará de un conflicto al subir: hablad antes de resolverlo.
