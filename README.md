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

La rama `main` es la que se publica y solo la cambia el administrador (JoseConcep10). Los demás mandáis **propuestas** (pull requests): no se publican hasta que él las acepta, y puede descartarlas o deshacerlas.

**Desde github.com (lo más fácil):**
1. Abre el fichero de `fuente/` que quieras cambiar y pulsa el lápiz («Edit this file»).
2. Haz el cambio y pulsa **Commit changes…** → elige **Create a new branch for this commit and start a pull request** → **Propose changes** → **Create pull request**.
3. Explica en la descripción qué has cambiado y por qué. Si te piden algo, puedes seguir editando en la misma rama.

**Desde tu ordenador:**
1. `git pull`, y luego `git switch -c andrew/lo-que-cambias`.
2. Cambia los ficheros, haz commit y `git push -u origin andrew/lo-que-cambias`.
3. Abre el pull request desde el enlace que te da git o desde la pestaña *Pull requests*.

Cuando la propuesta se acepta, la Action **Publicar la web** (pestaña *Actions*) construye el menú y lo publica en un par de minutos.

Para probarlo antes en tu ordenador: `node fuente/build.js` (o `deno run --allow-read --allow-write fuente/build.js`) dentro de `CesarManrique/Herramientas/RepasoExamenes`, y abre `RepasoExamenes.html`.

## Normas para no pisarnos

- **No edites `RepasoExamenes.html` a mano.** Se genera desde `fuente/` y cualquier cambio directo se pierde en la siguiente publicación.
- Haz `git pull` antes de empezar a trabajar y una rama nueva para cada propuesta.
- Un documento nuevo (PDF, creador…) se sube en su carpeta y se enlaza en `datos.js` con una ruta relativa al menú, igual que los que ya hay.
- Propuestas pequeñas y de un solo tema: así se pueden aceptar o deshacer por separado.
