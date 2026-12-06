// Banco de ejercicios de Lenguajes de Marcas (1.º DAM, UT3): XPath y XSLT.
// JavaScript plano, sin import/export. Se incrusta en un <script>.
// Cada examen usa un solo XML (como el examen real). xml2 son otros datos con la misma forma que no se
// enseñan: la respuesta tiene que dar lo mismo que la buena con los dos, para que no valga hacerla a medida.

// Una ficha del XML: <etq attrs>, y debajo una línea por cada grupo de campos.
const ficha = (etq, attrs, lineas) => '    <' + etq + Object.entries(attrs).filter(([, v]) => v != null).map(([k, v]) => ' ' + k + '="' + v + '"').join('') + '>\n' +
  lineas.map(l => '      ' + l.map(([k, v]) => '<' + k + '>' + v + '</' + k + '>').join('')).join('\n') + '\n    </' + etq + '>';
const documento = (raiz, attrs, lista, fichas) => '<?xml version="1.0" encoding="UTF-8"?>\n<' + raiz + Object.entries(attrs).map(([k, v]) => ' ' + k + '="' + v + '"').join('') + '>\n  <' + lista + '>\n' +
  fichas.join('\n') + '\n  </' + lista + '>\n</' + raiz + '>';
// La hoja entera a partir de sus plantillas.
const HOJA = cuerpo => '<?xml version="1.0" encoding="UTF-8"?>\n<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">\n  <xsl:output method="html" indent="yes"/>\n' + cuerpo + '\n</xsl:stylesheet>';

const hospital = (nombre, ps) => documento('hospital', { nombre }, 'pacientes', ps.map(([id, tipo, n, e, c, esp, est]) =>
  ficha('paciente', { id, tipo }, [[['nombre', n], ['edad', e], ['ciudad', c]], [['especialidad', esp], ['estado', est]]])));
const instituto = (nombre, as) => documento('instituto', { nombre, curso: '2026-2027' }, 'alumnos', as.map(([id, conv, repite, ap, n, nota, g]) =>
  ficha('alumno', { id, convocatoria: conv, repite }, [[['apellidos', ap], ['nombre', n], ['nota', nota]], [['grupo', g]]])));
const biblioteca = (nombre, ls) => documento('biblioteca', { nombre }, 'libros', ls.map(([id, genero, prestado, t, a, anio, pag]) =>
  ficha('libro', { id, genero, prestado }, [[['titulo', t], ['autor', a]], [['anio', anio], ['paginas', pag]]])));
const tienda = (nombre, ps) => documento('tienda', { nombre }, 'productos', ps.map(([id, categoria, oferta, n, m, precio, stock]) =>
  ficha('producto', { id, categoria, oferta }, [[['nombre', n], ['marca', m]], [['precio', precio], ['stock', stock]]])));

const DATOS = [
  {
    tema: 'Hospital', archivo: 'hospital.xml',
    xml: hospital('Hospital del Norte', [
      ['p1', 'ordinario', 'Ana', 25, 'La Orotava', 'Dermatología', 'pendiente'],
      ['p2', 'urgente', 'Elena', 73, 'La Laguna', 'Cardiología', 'atendido'],
      ['p3', 'ordinario', 'Bruno', 41, 'Santa Cruz', 'Traumatología', 'pendiente'],
      ['p4', 'urgente', 'Carlos', 67, 'La Laguna', 'Cardiología', 'pendiente'],
      ['p5', null, 'Diego', 9, 'Puerto de la Cruz', 'Pediatría', 'pendiente'],
      ['p6', 'ordinario', 'Fátima', 70, 'La Orotava', 'Cardiología', 'atendido'],
      ['p7', 'urgente', 'Eva', 52, 'Santa Cruz', 'Neurología', 'pendiente'],
      ['p8', 'ordinario', 'Gonzalo', 16, 'La Laguna', 'Traumatología', 'atendido']
    ]),
    xml2: hospital('Hospital del Sur', [
      ['p1', 'urgente', 'Marta', 40, 'Santa Cruz', 'Cardiología', 'pendiente'],
      ['p2', 'ordinario', 'Luis', 66, 'La Orotava', 'Cardiología', 'pendiente'],
      ['p3', null, 'Nerea', 12, 'La Laguna', 'Pediatría', 'atendido'],
      ['p4', 'urgente', 'Óscar', 81, 'Puerto de la Cruz', 'Neurología', 'pendiente'],
      ['p5', 'ordinario', 'Iván', 30, 'La Laguna', 'Cardiología', 'atendido'],
      ['p6', 'urgente', 'Julia', 65, 'Santa Cruz', 'Traumatología', 'pendiente'],
      ['p7', 'urgente', 'Enzo', 17, 'La Orotava', 'Traumatología', 'pendiente']
    ]),
    xpath: [
      { q: 'Los nombres de todos los pacientes.', ok: '//paciente/nombre' },
      { q: 'El nombre del hospital (es un atributo del elemento raíz).', ok: '/hospital/@nombre' },
      { q: 'Los pacientes de más de 40 años.', ok: '//paciente[edad>40]' },
      { q: 'Los nombres de los pacientes urgentes.', ok: "//paciente[@tipo='urgente']/nombre" },
      { q: 'La ciudad del paciente con id p3.', ok: "//paciente[@id='p3']/ciudad" },
      { q: 'Cuántos pacientes están pendientes.', ok: "count(//paciente[estado='pendiente'])" },
      { q: 'Los nombres de los pacientes pendientes de Cardiología.', ok: "//paciente[estado='pendiente' and especialidad='Cardiología']/nombre" },
      { q: 'El último paciente.', ok: '//paciente[last()]' },
      { q: 'Los pacientes que no tienen el atributo tipo.', ok: '//paciente[not(@tipo)]' },
      { q: 'Los nombres de los pacientes que viven en La Laguna o en Santa Cruz.', ok: "//paciente[ciudad='La Laguna' or ciudad='Santa Cruz']/nombre" },
      { q: 'La edad del segundo paciente.', ok: '//paciente[2]/edad' },
      { q: 'Los pacientes cuyo nombre empieza por E.', ok: "//paciente[starts-with(nombre,'E')]" }
    ],
    errores: [
      { mal: "//paciente[@estado='pendiente']", q: 'los pacientes pendientes', ok: "//paciente[estado='pendiente']", porque: 'estado es un elemento, no un atributo: sobra la @.' },
      { mal: "//paciente[tipo='urgente']", q: 'los pacientes urgentes', ok: "//paciente[@tipo='urgente']", porque: 'tipo es un atributo: le falta la @.' },
      { mal: '//paciente[estado=pendiente]/nombre', q: 'los nombres de los pacientes pendientes', ok: "//paciente[estado='pendiente']/nombre", porque: 'Sin comillas, pendiente se toma como un elemento hijo y no como un texto.' },
      { mal: '//paciente[0]', q: 'el primer paciente', ok: '//paciente[1]', porque: 'En XPath se cuenta desde 1, no desde 0.' },
      { mal: '/paciente', q: 'todos los pacientes', ok: '//paciente', porque: 'Una / al principio exige que paciente sea el raíz, y el raíz es hospital. Vale //paciente o la ruta completa.' },
      { mal: '//Paciente[edad>60]', q: 'los pacientes de más de 60 años', ok: '//paciente[edad>60]', porque: 'XPath distingue mayúsculas: la etiqueta es paciente.' },
      { mal: '//paciente/@id/nombre', q: 'el nombre del paciente p4', ok: "//paciente[@id='p4']/nombre", porque: 'Un atributo no tiene hijos: la condición sobre @id va entre corchetes.' },
      { mal: "//paciente[especialidad='cardiología']", q: 'los pacientes de Cardiología', ok: "//paciente[especialidad='Cardiología']", porque: 'Los textos se comparan tal cual: Cardiología lleva mayúscula.' }
    ],
    huecos: [
      {
        enun: 'Tabla con los pacientes pendientes, de más edad a menos, con nombre, edad, tipo y prioridad: «Prioridad por edad» si tienen 65 años o más y «Seguimiento» si no. Arriba, el número de pendientes.',
        xsl: HOJA(`  <xsl:template match="/">
    <html><body>
      <h1>Pacientes pendientes</h1>
      <p>Pendientes: <xsl:value-of select="__1__"/></p>
      <table border="1">
        <tr><th>Nombre</th><th>Edad</th><th>Tipo</th><th>Prioridad</th></tr>
        <xsl:for-each select="__2__">
          <xsl:sort select="edad" data-type="__3__" order="descending"/>
          <tr>
            <td><xsl:value-of select="nombre"/></td>
            <td><xsl:value-of select="edad"/></td>
            <td><xsl:value-of select="__4__"/></td>
            <td>
              <xsl:choose>
                <xsl:when test="__5__">Prioridad por edad</xsl:when>
                <xsl:otherwise>Seguimiento</xsl:otherwise>
              </xsl:choose>
            </td>
          </tr>
        </xsl:for-each>
      </table>
    </body></html>
  </xsl:template>`),
        huecos: [
          { ok: ["count(//paciente[estado='pendiente'])"], explicacion: 'count() con el mismo filtro que la tabla, para que el número cuadre con las filas.' },
          { ok: ["//paciente[estado='pendiente']", "/hospital/pacientes/paciente[estado='pendiente']"], explicacion: 'El filtro va en el select del for-each, entre corchetes. estado es un elemento: sin @.' },
          { ok: ['number'], explicacion: 'Las edades son números: sin data-type="number" se ordenan como texto, comparando carácter a carácter, y «9» cuenta como mayor que «73».' },
          { ok: ['@tipo'], explicacion: 'tipo es un atributo: con select="tipo" la celda sale vacía.' },
          { ok: ['edad &gt;= 65', 'edad >= 65'], explicacion: '65 o más es &gt;= 65. El > puede ir tal cual o como &gt;.' }
        ]
      },
      {
        enun: 'Tabla con los pacientes urgentes ordenados por nombre, con id, nombre, ciudad y una columna que ponga «Mayor» si tienen más de 65 años (si no, vacía). Debajo, el total de urgentes.',
        xsl: HOJA(`  <xsl:template match="/">
    <html><body>
      <h1>Urgencias</h1>
      <table border="1">
        <tr><th>Id</th><th>Nombre</th><th>Ciudad</th><th>Aviso</th></tr>
        <xsl:apply-templates select="__1__">
          <xsl:sort select="nombre"/>
        </xsl:apply-templates>
      </table>
      <p>Total de urgentes: <xsl:value-of select="__2__"/></p>
    </body></html>
  </xsl:template>
  <xsl:template match="__3__">
    <tr>
      <td><xsl:value-of select="__4__"/></td>
      <td><xsl:value-of select="nombre"/></td>
      <td><xsl:value-of select="ciudad"/></td>
      <td><xsl:if test="__5__">Mayor</xsl:if></td>
    </tr>
  </xsl:template>`),
        huecos: [
          { ok: ["//paciente[@tipo='urgente']"], explicacion: 'apply-templates elige los nodos: solo los pacientes con el atributo tipo igual a urgente.' },
          { ok: ["count(//paciente[@tipo='urgente'])"], explicacion: 'count() con el mismo filtro que la tabla.' },
          { ok: ['paciente'], explicacion: 'La regla de cada fila es para el elemento paciente. Sin ella se aplica la regla por defecto y sale el texto pegado.' },
          { ok: ['@id'], explicacion: 'id es un atributo: va con @.' },
          { ok: ['edad &gt; 65', 'edad > 65'], explicacion: 'Más de 65 es &gt; 65 (o > tal cual).' }
        ]
      }
    ],
    hojas: [
      {
        enun: 'Haz una hoja XSLT que muestre una tabla con los pacientes de Cardiología (nombre, edad y estado), ordenados de mayor a menor edad. Encima de la tabla, un párrafo con «Pacientes de Cardiología: N».',
        xsl: HOJA(`  <xsl:template match="/">
    <html><body>
      <h1>Cardiología</h1>
      <p>Pacientes de Cardiología: <xsl:value-of select="count(//paciente[especialidad='Cardiología'])"/></p>
      <table border="1">
        <tr><th>Nombre</th><th>Edad</th><th>Estado</th></tr>
        <xsl:for-each select="//paciente[especialidad='Cardiología']">
          <xsl:sort select="edad" data-type="number" order="descending"/>
          <tr>
            <td><xsl:value-of select="nombre"/></td>
            <td><xsl:value-of select="edad"/></td>
            <td><xsl:value-of select="estado"/></td>
          </tr>
        </xsl:for-each>
      </table>
    </body></html>
  </xsl:template>`)
      },
      {
        enun: 'Haz una hoja XSLT con una tabla de todos los pacientes ordenados por nombre: id, nombre, ciudad y una columna «Edad» que diga «Menor» si tienen menos de 18 años y «Adulto» si no. Encima, un párrafo con «Total de pacientes: N».',
        xsl: HOJA(`  <xsl:template match="/">
    <html><body>
      <h1>Pacientes</h1>
      <p>Total de pacientes: <xsl:value-of select="count(//paciente)"/></p>
      <table border="1">
        <tr><th>Id</th><th>Nombre</th><th>Ciudad</th><th>Edad</th></tr>
        <xsl:for-each select="//paciente">
          <xsl:sort select="nombre"/>
          <tr>
            <td><xsl:value-of select="@id"/></td>
            <td><xsl:value-of select="nombre"/></td>
            <td><xsl:value-of select="ciudad"/></td>
            <td>
              <xsl:choose>
                <xsl:when test="edad &lt; 18">Menor</xsl:when>
                <xsl:otherwise>Adulto</xsl:otherwise>
              </xsl:choose>
            </td>
          </tr>
        </xsl:for-each>
      </table>
    </body></html>
  </xsl:template>`)
      }
    ]
  },
  {
    tema: 'Instituto', archivo: 'instituto.xml',
    xml: instituto('IES Las Dunas', [
      ['a1', 'junio', null, 'Pérez Díaz', 'Laura', 8.5, '1DAM-A'],
      ['a2', 'septiembre', 'si', 'Martín Ramos', 'Hugo', 4, '1DAM-B'],
      ['a3', 'junio', null, 'González Ruiz', 'Sara', 10, '1DAM-B'],
      ['a4', 'junio', null, 'Suárez León', 'Iker', 6.5, '1DAM-A'],
      ['a5', 'septiembre', null, 'Hernández Gil', 'Nerea', 5, '1DAM-A'],
      ['a6', 'junio', 'si', 'Castro Vera', 'Pablo', 3.5, '1DAM-B'],
      ['a7', 'junio', null, 'Alonso Cruz', 'Marta', 7, '1DAM-A'],
      ['a8', 'septiembre', null, 'Benítez Mora', 'Raúl', 2.75, '1DAM-B']
    ]),
    xml2: instituto('IES Teide', [
      ['a1', 'junio', null, 'Rodríguez Paz', 'Ainhoa', 6, '1DAM-B'],
      ['a2', 'junio', null, 'Acosta Lima', 'Bruno', 9, '1DAM-A'],
      ['a3', 'septiembre', 'si', 'Díaz Rey', 'Carla', 6, '1DAM-A'],
      ['a4', 'junio', null, 'Vega Sosa', 'Daniel', 5, '1DAM-B'],
      ['a5', 'junio', null, 'Morales Pino', 'Elsa', 7.5, '1DAM-A'],
      ['a6', 'septiembre', null, 'Arencibia Gil', 'Fabio', 8, '1DAM-B'],
      ['a7', 'junio', 'si', 'Ortega Luz', 'Gara', 4.9, '1DAM-B'],
      ['a8', 'junio', null, 'Cabrera Sol', 'Íñigo', 10, '1DAM-A']
    ]),
    xpath: [
      { q: 'Los apellidos de todos los alumnos.', ok: '//alumno/apellidos' },
      { q: 'El nombre del instituto (es un atributo del elemento raíz).', ok: '/instituto/@nombre' },
      { q: 'Los alumnos de la convocatoria de junio.', ok: "//alumno[@convocatoria='junio']" },
      { q: 'Los nombres de los alumnos con un 5 o más.', ok: '//alumno[nota>=5]/nombre' },
      { q: 'Cuántos alumnos hay en el grupo 1DAM-A.', ok: "count(//alumno[grupo='1DAM-A'])" },
      { q: 'Los alumnos que repiten (los que tienen el atributo repite).', ok: '//alumno[@repite]' },
      { q: 'La nota del alumno con id a4.', ok: "//alumno[@id='a4']/nota" },
      { q: 'Los nombres de los alumnos de junio que tienen menos de un 5.', ok: "//alumno[@convocatoria='junio' and nota<5]/nombre" },
      { q: 'El primer alumno.', ok: '//alumno[1]' },
      { q: 'La suma de todas las notas.', ok: 'sum(//nota)' },
      { q: 'Los id de todos los alumnos.', ok: '//alumno/@id' },
      { q: 'Los alumnos cuyos apellidos contienen «ez».', ok: "//alumno[contains(apellidos,'ez')]" }
    ],
    errores: [
      { mal: "//alumno[convocatoria='junio']", q: 'los alumnos de junio', ok: "//alumno[@convocatoria='junio']", porque: 'convocatoria es un atributo: le falta la @.' },
      { mal: '//alumno[@nota>=5]', q: 'los alumnos con un 5 o más', ok: '//alumno[nota>=5]', porque: 'nota es un elemento, no un atributo: sobra la @.' },
      { mal: '//alumno[grupo=1DAM-A]', q: 'los alumnos del grupo 1DAM-A', ok: "//alumno[grupo='1DAM-A']", porque: 'El texto va entre comillas: sin ellas la expresión ni siquiera es válida.' },
      { mal: '//alumno[0]/nombre', q: 'el nombre del primer alumno', ok: '//alumno[1]/nombre', porque: 'En XPath se cuenta desde 1.' },
      { mal: '/alumno', q: 'todos los alumnos', ok: '//alumno', porque: 'Con / al principio alumno tendría que ser el raíz, y el raíz es instituto.' },
      { mal: "//Alumno[@repite='si']", q: 'los alumnos que repiten', ok: "//alumno[@repite='si']", porque: 'XPath distingue mayúsculas: la etiqueta es alumno.' },
      { mal: '//alumno/@id/nota', q: 'la nota del alumno a3', ok: "//alumno[@id='a3']/nota", porque: 'Un atributo no tiene hijos: la condición sobre @id va entre corchetes.' },
      { mal: "//alumno[nota>=5 or @convocatoria='junio']", q: 'los alumnos de junio que han aprobado', ok: "//alumno[nota>=5 and @convocatoria='junio']", porque: 'Con or basta con que se cumpla una de las dos condiciones; hacen falta las dos: and.' }
    ],
    huecos: [
      {
        enun: 'Tabla con los alumnos de junio ordenados por apellidos, con id, apellidos, nombre, nota y la calificación en letra (9 o más SOBRESALIENTE, 7 o más NOTABLE, 6 o más BIEN, 5 o más SUFICIENTE y si no INSUFICIENTE). Arriba, cuántos alumnos son de junio.',
        xsl: HOJA(`  <xsl:template match="/">
    <html><body>
      <h1>Notas de junio</h1>
      <p>Alumnos de junio: <xsl:value-of select="__1__"/></p>
      <table border="1">
        <tr><th>Id</th><th>Apellidos</th><th>Nombre</th><th>Nota</th><th>Calificación</th></tr>
        <xsl:for-each select="__2__">
          <xsl:sort select="__3__"/>
          <tr>
            <td><xsl:value-of select="__4__"/></td>
            <td><xsl:value-of select="apellidos"/></td>
            <td><xsl:value-of select="nombre"/></td>
            <td><xsl:value-of select="nota"/></td>
            <td>
              <xsl:choose>
                <xsl:when test="nota &gt;= 9">SOBRESALIENTE</xsl:when>
                <xsl:when test="nota &gt;= 7">NOTABLE</xsl:when>
                <xsl:when test="__5__">BIEN</xsl:when>
                <xsl:when test="nota &gt;= 5">SUFICIENTE</xsl:when>
                <xsl:otherwise>INSUFICIENTE</xsl:otherwise>
              </xsl:choose>
            </td>
          </tr>
        </xsl:for-each>
      </table>
    </body></html>
  </xsl:template>`),
        huecos: [
          { ok: ["count(//alumno[@convocatoria='junio'])"], explicacion: 'count() con el mismo filtro que la tabla. convocatoria es un atributo.' },
          { ok: ["//alumno[@convocatoria='junio']"], explicacion: 'Solo los alumnos de junio: convocatoria es un atributo.' },
          { ok: ['apellidos'], explicacion: 'Se ordena por el elemento apellidos; al ser texto no hace falta data-type.' },
          { ok: ['@id'], explicacion: 'id es un atributo: va con @.' },
          { ok: ['nota &gt;= 6', 'nota >= 6'], explicacion: 'Los when se miran en orden y gana el primero que se cumple: aquí ya se sabe que la nota es menor que 7.' }
        ]
      },
      {
        enun: 'Tabla con todos los alumnos de la nota más alta a la más baja, con nombre, apellidos, nota, convocatoria y «Repite» en la última columna si tienen el atributo repite. Debajo, cuántos han aprobado (5 o más) de cuántos hay.',
        xsl: HOJA(`  <xsl:template match="/">
    <html><body>
      <h1>Listado del curso</h1>
      <table border="1">
        <tr><th>Nombre</th><th>Apellidos</th><th>Nota</th><th>Convocatoria</th><th>Observaciones</th></tr>
        <xsl:apply-templates select="//alumno">
          <xsl:sort select="nota" __1__ order="__2__"/>
        </xsl:apply-templates>
      </table>
      <p>Aprobados: <xsl:value-of select="__3__"/> de <xsl:value-of select="count(//alumno)"/></p>
    </body></html>
  </xsl:template>
  <xsl:template match="alumno">
    <tr>
      <td><xsl:value-of select="nombre"/></td>
      <td><xsl:value-of select="apellidos"/></td>
      <td><xsl:value-of select="nota"/></td>
      <td><xsl:value-of select="__4__"/></td>
      <td><xsl:if test="__5__">Repite</xsl:if></td>
    </tr>
  </xsl:template>`),
        huecos: [
          { ok: ['data-type="number"', "data-type='number'"], explicacion: 'Las notas son números: sin data-type="number" se ordenan como texto y el 10 sale el último.' },
          { ok: ['descending'], explicacion: 'De la más alta a la más baja: order="descending".' },
          { ok: ['count(//alumno[nota&gt;=5])', 'count(//alumno[nota>=5])'], explicacion: 'count() de los alumnos con nota 5 o más.' },
          { ok: ['@convocatoria'], explicacion: 'convocatoria es un atributo: va con @.' },
          { ok: ['@repite', "@repite='si'"], explicacion: 'Basta con preguntar si tiene el atributo: test="@repite".' }
        ]
      }
    ],
    hojas: [
      {
        enun: 'Haz una hoja XSLT con una tabla de los alumnos del grupo 1DAM-A ordenados de mayor a menor nota, con nombre, apellidos, nota y una columna «Resultado» con «Aprobado» si la nota es 5 o más y «Suspenso» si no. Encima, un párrafo con «Aprobados del grupo: N».',
        xsl: HOJA(`  <xsl:template match="/">
    <html><body>
      <h1>Grupo 1DAM-A</h1>
      <p>Aprobados del grupo: <xsl:value-of select="count(//alumno[grupo='1DAM-A' and nota &gt;= 5])"/></p>
      <table border="1">
        <tr><th>Nombre</th><th>Apellidos</th><th>Nota</th><th>Resultado</th></tr>
        <xsl:for-each select="//alumno[grupo='1DAM-A']">
          <xsl:sort select="nota" data-type="number" order="descending"/>
          <tr>
            <td><xsl:value-of select="nombre"/></td>
            <td><xsl:value-of select="apellidos"/></td>
            <td><xsl:value-of select="nota"/></td>
            <td>
              <xsl:choose>
                <xsl:when test="nota &gt;= 5">Aprobado</xsl:when>
                <xsl:otherwise>Suspenso</xsl:otherwise>
              </xsl:choose>
            </td>
          </tr>
        </xsl:for-each>
      </table>
    </body></html>
  </xsl:template>`)
      },
      {
        enun: 'Haz una hoja XSLT con una tabla de los alumnos de septiembre ordenados por apellidos, con id, apellidos, nombre, nota y una columna «Repite» que ponga «Sí» si tienen el atributo repite (si no, vacía). Encima, un párrafo con «Alumnos de septiembre: N de M».',
        xsl: HOJA(`  <xsl:template match="/">
    <html><body>
      <h1>Convocatoria de septiembre</h1>
      <p>Alumnos de septiembre: <xsl:value-of select="count(//alumno[@convocatoria='septiembre'])"/> de <xsl:value-of select="count(//alumno)"/></p>
      <table border="1">
        <tr><th>Id</th><th>Apellidos</th><th>Nombre</th><th>Nota</th><th>Repite</th></tr>
        <xsl:for-each select="//alumno[@convocatoria='septiembre']">
          <xsl:sort select="apellidos"/>
          <tr>
            <td><xsl:value-of select="@id"/></td>
            <td><xsl:value-of select="apellidos"/></td>
            <td><xsl:value-of select="nombre"/></td>
            <td><xsl:value-of select="nota"/></td>
            <td><xsl:if test="@repite">Sí</xsl:if></td>
          </tr>
        </xsl:for-each>
      </table>
    </body></html>
  </xsl:template>`)
      }
    ]
  },
  {
    tema: 'Biblioteca', archivo: 'biblioteca.xml',
    xml: biblioteca('Biblioteca Municipal', [
      ['l1', 'novela', 'si', 'La sombra del viento', 'Carlos Ruiz Zafón', 2001, 576],
      ['l2', 'poesía', null, 'Veinte poemas de amor', 'Pablo Neruda', 1924, 96],
      ['l3', 'novela', 'si', 'Cien años de soledad', 'Gabriel García Márquez', 1967, 471],
      ['l4', 'ensayo', null, 'El mundo de Sofía', 'Jostein Gaarder', 1991, 638],
      ['l5', 'novela', null, 'Nada', 'Carmen Laforet', 1945, 288],
      ['l6', 'poesía', 'si', 'Campos de Castilla', 'Antonio Machado', 1912, 176],
      ['l7', 'ensayo', null, 'Breve historia del tiempo', 'Stephen Hawking', 1988, 256],
      ['l8', 'novela', null, 'Rayuela', 'Julio Cortázar', 1963, 600]
    ]),
    xml2: biblioteca('Biblioteca del Puerto', [
      ['l1', 'ensayo', 'si', 'Sapiens', 'Yuval Noah Harari', 2011, 500],
      ['l2', 'novela', null, 'Patria', 'Fernando Aramburu', 2016, 648],
      ['l3', 'poesía', null, 'Poeta en Nueva York', 'Federico García Lorca', 1940, 160],
      ['l4', 'novela', 'si', 'Marina', 'Carlos Ruiz Zafón', 1999, 300],
      ['l5', 'novela', null, 'El túnel', 'Ernesto Sabato', 1948, 158],
      ['l6', 'poesía', null, 'Rimas', 'Gustavo Adolfo Bécquer', 1871, 120],
      ['l7', 'ensayo', 'si', 'Cosmos', 'Carl Sagan', 1980, 365]
    ]),
    xpath: [
      { q: 'Los títulos de todos los libros.', ok: '//libro/titulo' },
      { q: 'Los libros del género novela.', ok: "//libro[@genero='novela']" },
      { q: 'Los títulos de los libros de más de 400 páginas.', ok: '//libro[paginas>400]/titulo' },
      { q: 'El autor del libro con id l5.', ok: "//libro[@id='l5']/autor" },
      { q: 'Cuántos libros están prestados.', ok: "count(//libro[@prestado='si'])" },
      { q: 'Los libros publicados antes de 1950.', ok: '//libro[anio<1950]' },
      { q: 'Los títulos de las novelas que no están prestadas.', ok: "//libro[@genero='novela' and not(@prestado)]/titulo" },
      { q: 'El último libro.', ok: '//libro[last()]' },
      { q: 'El género (es un atributo) de todos los libros.', ok: '//libro/@genero' },
      { q: 'La suma de las páginas de todos los libros.', ok: 'sum(//paginas)' },
      { q: 'Los títulos que empiezan por C.', ok: "//titulo[starts-with(.,'C')]" },
      { q: 'Los autores de los libros de poesía.', ok: "//libro[@genero='poesía']/autor" }
    ],
    errores: [
      { mal: "//libro[genero='novela']", q: 'las novelas', ok: "//libro[@genero='novela']", porque: 'genero es un atributo: le falta la @.' },
      { mal: '//libro[@paginas>300]', q: 'los libros de más de 300 páginas', ok: '//libro[paginas>300]', porque: 'paginas es un elemento, no un atributo: sobra la @.' },
      { mal: '//libro[@genero=ensayo]', q: 'los ensayos', ok: "//libro[@genero='ensayo']", porque: 'Sin comillas, ensayo se toma como un elemento hijo y no como un texto.' },
      { mal: '//libro[0]/titulo', q: 'el título del primer libro', ok: '//libro[1]/titulo', porque: 'En XPath se cuenta desde 1.' },
      { mal: '/libro/titulo', q: 'los títulos de todos los libros', ok: '//libro/titulo', porque: 'Con / al principio libro tendría que ser el raíz, y el raíz es biblioteca.' },
      { mal: "//Libro[@prestado='si']", q: 'los libros prestados', ok: "//libro[@prestado='si']", porque: 'XPath distingue mayúsculas: la etiqueta es libro.' },
      { mal: '//libro/@id/titulo', q: 'el título del libro l2', ok: "//libro[@id='l2']/titulo", porque: 'Un atributo no tiene hijos: la condición sobre @id va entre corchetes.' },
      { mal: '//libro[anio>1950 or anio<2000]', q: 'los libros publicados entre 1950 y 2000', ok: '//libro[anio>1950 and anio<2000]', porque: 'Con or vale cualquier año (todos cumplen una de las dos); hacen falta las dos condiciones: and.' }
    ],
    huecos: [
      {
        enun: 'Tabla con las novelas de la más antigua a la más nueva, con título, autor, año y «Prestado» en la última columna si tienen el atributo prestado. Arriba, cuántas novelas hay.',
        xsl: HOJA(`  <xsl:template match="/">
    <html><body>
      <h1>Novelas</h1>
      <p>Novelas: <xsl:value-of select="__1__"/></p>
      <table border="1">
        <tr><th>Título</th><th>Autor</th><th>Año</th><th>Estado</th></tr>
        <xsl:for-each select="__2__">
          <xsl:sort select="__3__" data-type="number"/>
          <tr>
            <td><xsl:value-of select="__4__"/></td>
            <td><xsl:value-of select="autor"/></td>
            <td><xsl:value-of select="anio"/></td>
            <td><xsl:if test="__5__">Prestado</xsl:if></td>
          </tr>
        </xsl:for-each>
      </table>
    </body></html>
  </xsl:template>`),
        huecos: [
          { ok: ["count(//libro[@genero='novela'])"], explicacion: 'count() con el mismo filtro que la tabla.' },
          { ok: ["//libro[@genero='novela']"], explicacion: 'Solo las novelas: genero es un atributo.' },
          { ok: ['anio'], explicacion: 'Se ordena por el año; ascending es el orden por defecto.' },
          { ok: ['titulo'], explicacion: 'Dentro del for-each la ruta es relativa: titulo.' },
          { ok: ['@prestado', "@prestado='si'"], explicacion: 'Basta con preguntar si tiene el atributo: test="@prestado".' }
        ]
      },
      {
        enun: 'Tabla con todos los libros ordenados por título, con título, género y tamaño: «Largo» si tienen más de 500 páginas, «Medio» si tienen más de 200 y «Corto» en otro caso. Debajo, el total de libros.',
        xsl: HOJA(`  <xsl:template match="/">
    <html><body>
      <h1>Catálogo</h1>
      <table border="1">
        <tr><th>Título</th><th>Género</th><th>Tamaño</th></tr>
        <xsl:apply-templates select="__1__">
          <xsl:sort select="__2__"/>
        </xsl:apply-templates>
      </table>
      <p>Total de libros: <xsl:value-of select="__3__"/></p>
    </body></html>
  </xsl:template>
  <xsl:template match="libro">
    <tr>
      <td><xsl:value-of select="titulo"/></td>
      <td><xsl:value-of select="__4__"/></td>
      <td>
        <xsl:choose>
          <xsl:when test="__5__">Largo</xsl:when>
          <xsl:when test="paginas &gt; 200">Medio</xsl:when>
          <xsl:otherwise>Corto</xsl:otherwise>
        </xsl:choose>
      </td>
    </tr>
  </xsl:template>`),
        huecos: [
          { ok: ['//libro', '/biblioteca/libros/libro'], explicacion: 'Todos los libros, en cualquier nivel: //libro.' },
          { ok: ['titulo'], explicacion: 'Se ordena por el título (texto, sin data-type).' },
          { ok: ['count(//libro)'], explicacion: 'count() de todos los libros.' },
          { ok: ['@genero'], explicacion: 'genero es un atributo: va con @.' },
          { ok: ['paginas &gt; 500', 'paginas > 500'], explicacion: 'Más de 500 es &gt; 500. Va el primero porque gana el primer when que se cumple.' }
        ]
      }
    ],
    hojas: [
      {
        enun: 'Haz una hoja XSLT con una tabla de los libros prestados ordenados por título, con título, autor y género. Encima, un párrafo con «Libros prestados: N de M».',
        xsl: HOJA(`  <xsl:template match="/">
    <html><body>
      <h1>Préstamos</h1>
      <p>Libros prestados: <xsl:value-of select="count(//libro[@prestado='si'])"/> de <xsl:value-of select="count(//libro)"/></p>
      <table border="1">
        <tr><th>Título</th><th>Autor</th><th>Género</th></tr>
        <xsl:for-each select="//libro[@prestado='si']">
          <xsl:sort select="titulo"/>
          <tr>
            <td><xsl:value-of select="titulo"/></td>
            <td><xsl:value-of select="autor"/></td>
            <td><xsl:value-of select="@genero"/></td>
          </tr>
        </xsl:for-each>
      </table>
    </body></html>
  </xsl:template>`)
      },
      {
        enun: 'Haz una hoja XSLT con una tabla de todos los libros, del más antiguo al más nuevo, con título, año y una columna «Época»: «Siglo XXI» si el año es 2001 o posterior, «Siglo XX» si es 1901 o posterior y «Anterior» en otro caso. Encima, un párrafo con «Total de libros: N».',
        xsl: HOJA(`  <xsl:template match="/">
    <html><body>
      <h1>Libros por época</h1>
      <p>Total de libros: <xsl:value-of select="count(//libro)"/></p>
      <table border="1">
        <tr><th>Título</th><th>Año</th><th>Época</th></tr>
        <xsl:for-each select="//libro">
          <xsl:sort select="anio" data-type="number"/>
          <tr>
            <td><xsl:value-of select="titulo"/></td>
            <td><xsl:value-of select="anio"/></td>
            <td>
              <xsl:choose>
                <xsl:when test="anio &gt;= 2001">Siglo XXI</xsl:when>
                <xsl:when test="anio &gt;= 1901">Siglo XX</xsl:when>
                <xsl:otherwise>Anterior</xsl:otherwise>
              </xsl:choose>
            </td>
          </tr>
        </xsl:for-each>
      </table>
    </body></html>
  </xsl:template>`)
      }
    ]
  },
  {
    tema: 'Tienda', archivo: 'tienda.xml',
    xml: tienda('Informática Atlántico', [
      ['t1', 'portátil', 'si', 'ZenBook 14', 'Asus', 899.99, 4],
      ['t2', 'monitor', null, 'UltraGear 27', 'LG', 279.5, 0],
      ['t3', 'periférico', null, 'MX Master 3S', 'Logitech', 99.9, 15],
      ['t4', 'portátil', null, 'IdeaPad 3', 'Lenovo', 549, 7],
      ['t5', 'monitor', 'si', 'Odyssey G5', 'Samsung', 249, 2],
      ['t6', 'periférico', null, 'K120', 'Logitech', 12.5, 40],
      ['t7', 'portátil', null, 'MacBook Air', 'Apple', 1199, 0],
      ['t8', 'periférico', 'si', 'Kraken X', 'Razer', 39.99, 9]
    ]),
    xml2: tienda('Informática Teide', [
      ['t1', 'monitor', null, 'ProArt 24', 'Asus', 329, 3],
      ['t2', 'portátil', 'si', 'Vivobook 15', 'Asus', 499, 0],
      ['t3', 'periférico', null, 'G502', 'Logitech', 49.9, 22],
      ['t4', 'portátil', null, 'ThinkPad E14', 'Lenovo', 899, 5],
      ['t5', 'periférico', 'si', 'BlackWidow', 'Razer', 19.99, 1],
      ['t6', 'monitor', null, 'E2422H', 'Dell', 159, 10],
      ['t7', 'portátil', null, 'Swift Go', 'Acer', 1000, 2]
    ]),
    xpath: [
      { q: 'Los nombres de todos los productos.', ok: '//producto/nombre' },
      { q: 'Los productos de la categoría monitor.', ok: "//producto[@categoria='monitor']" },
      { q: 'Los nombres de los productos que cuestan más de 500 €.', ok: '//producto[precio>500]/nombre' },
      { q: 'Los productos sin stock (stock igual a 0).', ok: '//producto[stock=0]' },
      { q: 'Cuántos productos están en oferta.', ok: "count(//producto[@oferta='si'])" },
      { q: 'La marca del producto con id t6.', ok: "//producto[@id='t6']/marca" },
      { q: 'Los nombres de los productos de Logitech.', ok: "//producto[marca='Logitech']/nombre" },
      { q: 'Los portátiles que cuestan menos de 1000 €.', ok: "//producto[@categoria='portátil' and precio<1000]" },
      { q: 'El primer producto.', ok: '//producto[1]' },
      { q: 'Las unidades que hay en stock entre todos los productos (la suma).', ok: 'sum(//stock)' },
      { q: 'Los nombres de los productos que no están en oferta.', ok: '//producto[not(@oferta)]/nombre' },
      { q: 'Los precios de los productos de Asus o de Lenovo.', ok: "//producto[marca='Asus' or marca='Lenovo']/precio" }
    ],
    errores: [
      { mal: "//producto[categoria='monitor']", q: 'los monitores', ok: "//producto[@categoria='monitor']", porque: 'categoria es un atributo: le falta la @.' },
      { mal: '//producto[@precio<100]', q: 'los productos de menos de 100 €', ok: '//producto[precio<100]', porque: 'precio es un elemento, no un atributo: sobra la @.' },
      { mal: '//producto[marca=Logitech]/nombre', q: 'los nombres de los productos de Logitech', ok: "//producto[marca='Logitech']/nombre", porque: 'Sin comillas, Logitech se toma como un elemento hijo y no como un texto.' },
      { mal: '//producto[0]', q: 'el primer producto', ok: '//producto[1]', porque: 'En XPath se cuenta desde 1.' },
      { mal: '/producto/nombre', q: 'los nombres de todos los productos', ok: '//producto/nombre', porque: 'Con / al principio producto tendría que ser el raíz, y el raíz es tienda.' },
      { mal: '//Producto[stock=0]', q: 'los productos sin stock', ok: '//producto[stock=0]', porque: 'XPath distingue mayúsculas: la etiqueta es producto.' },
      { mal: '//producto/@id/precio', q: 'el precio del producto t4', ok: "//producto[@id='t4']/precio", porque: 'Un atributo no tiene hijos: la condición sobre @id va entre corchetes.' },
      { mal: "//producto[@oferta='si' or precio<100]", q: 'los productos en oferta que cuestan menos de 100 €', ok: "//producto[@oferta='si' and precio<100]", porque: 'Con or basta con una de las dos condiciones; hacen falta las dos: and.' }
    ],
    huecos: [
      {
        enun: 'Tabla con los portátiles del más caro al más barato, con nombre, marca, precio y disponibilidad: «Agotado» si el stock es 0, «Últimas unidades» si quedan menos de 5 y «Disponible» en otro caso.',
        xsl: HOJA(`  <xsl:template match="/">
    <html><body>
      <h1>Portátiles</h1>
      <table border="1">
        <tr><th>Nombre</th><th>Marca</th><th>Precio</th><th>Disponibilidad</th></tr>
        <xsl:for-each select="__1__">
          <xsl:sort select="precio" data-type="number" order="__2__"/>
          <tr>
            <td><xsl:value-of select="nombre"/></td>
            <td><xsl:value-of select="__3__"/></td>
            <td><xsl:value-of select="precio"/></td>
            <td>
              <xsl:choose>
                <xsl:when test="__4__">Agotado</xsl:when>
                <xsl:when test="__5__">Últimas unidades</xsl:when>
                <xsl:otherwise>Disponible</xsl:otherwise>
              </xsl:choose>
            </td>
          </tr>
        </xsl:for-each>
      </table>
    </body></html>
  </xsl:template>`),
        huecos: [
          { ok: ["//producto[@categoria='portátil']"], explicacion: 'Solo los portátiles: categoria es un atributo.' },
          { ok: ['descending'], explicacion: 'Del más caro al más barato: order="descending".' },
          { ok: ['marca'], explicacion: 'Dentro del for-each la ruta es relativa: marca.' },
          { ok: ['stock = 0', 'stock=0'], explicacion: 'Sin stock es stock = 0. Va el primero porque gana el primer when que se cumple.' },
          { ok: ['stock &lt; 5'], explicacion: 'Menos de 5 es &lt; 5: el < tal cual rompe la hoja, porque la hoja también es XML.' }
        ]
      },
      {
        enun: 'Tabla con todos los productos ordenados por nombre, con id, nombre, categoría, precio y «¡Oferta!» en la última columna si están en oferta. Debajo, cuántos productos están en oferta.',
        xsl: HOJA(`  <xsl:template match="/">
    <html><body>
      <h1>Catálogo</h1>
      <table border="1">
        <tr><th>Id</th><th>Nombre</th><th>Categoría</th><th>Precio</th><th>Oferta</th></tr>
        <xsl:apply-templates select="//producto">
          <xsl:sort select="__1__"/>
        </xsl:apply-templates>
      </table>
      <p>Productos en oferta: <xsl:value-of select="__2__"/></p>
    </body></html>
  </xsl:template>
  <xsl:template match="__3__">
    <tr>
      <td><xsl:value-of select="@id"/></td>
      <td><xsl:value-of select="nombre"/></td>
      <td><xsl:value-of select="__4__"/></td>
      <td><xsl:value-of select="precio"/></td>
      <td><xsl:if test="__5__">¡Oferta!</xsl:if></td>
    </tr>
  </xsl:template>`),
        huecos: [
          { ok: ['nombre'], explicacion: 'Se ordena por el nombre (texto, sin data-type).' },
          { ok: ["count(//producto[@oferta='si'])"], explicacion: 'count() de los productos con el atributo oferta.' },
          { ok: ['producto'], explicacion: 'La regla de cada fila es para el elemento producto.' },
          { ok: ['@categoria'], explicacion: 'categoria es un atributo: va con @.' },
          { ok: ["@oferta='si'", '@oferta'], explicacion: 'Se pregunta por el atributo oferta.' }
        ]
      }
    ],
    hojas: [
      {
        enun: 'Haz una hoja XSLT con una tabla de los periféricos del más barato al más caro, con nombre, marca, precio, stock y una columna «Aviso» que ponga «Pedir más» si quedan menos de 10 unidades (si no, vacía). Encima, un párrafo con «Periféricos: N».',
        xsl: HOJA(`  <xsl:template match="/">
    <html><body>
      <h1>Periféricos</h1>
      <p>Periféricos: <xsl:value-of select="count(//producto[@categoria='periférico'])"/></p>
      <table border="1">
        <tr><th>Nombre</th><th>Marca</th><th>Precio</th><th>Stock</th><th>Aviso</th></tr>
        <xsl:for-each select="//producto[@categoria='periférico']">
          <xsl:sort select="precio" data-type="number"/>
          <tr>
            <td><xsl:value-of select="nombre"/></td>
            <td><xsl:value-of select="marca"/></td>
            <td><xsl:value-of select="precio"/></td>
            <td><xsl:value-of select="stock"/></td>
            <td><xsl:if test="stock &lt; 10">Pedir más</xsl:if></td>
          </tr>
        </xsl:for-each>
      </table>
    </body></html>
  </xsl:template>`)
      },
      {
        enun: 'Haz una hoja XSLT con una tabla de los productos en oferta ordenados por nombre, con nombre, categoría, precio y una columna «Gama»: «Alta» si cuesta 500 € o más, «Media» si cuesta 100 € o más y «Básica» en otro caso. Encima, un párrafo con «Ofertas: N de M productos».',
        xsl: HOJA(`  <xsl:template match="/">
    <html><body>
      <h1>Ofertas</h1>
      <p>Ofertas: <xsl:value-of select="count(//producto[@oferta='si'])"/> de <xsl:value-of select="count(//producto)"/> productos</p>
      <table border="1">
        <tr><th>Nombre</th><th>Categoría</th><th>Precio</th><th>Gama</th></tr>
        <xsl:for-each select="//producto[@oferta='si']">
          <xsl:sort select="nombre"/>
          <tr>
            <td><xsl:value-of select="nombre"/></td>
            <td><xsl:value-of select="@categoria"/></td>
            <td><xsl:value-of select="precio"/></td>
            <td>
              <xsl:choose>
                <xsl:when test="precio &gt;= 500">Alta</xsl:when>
                <xsl:when test="precio &gt;= 100">Media</xsl:when>
                <xsl:otherwise>Básica</xsl:otherwise>
              </xsl:choose>
            </td>
          </tr>
        </xsl:for-each>
      </table>
    </body></html>
  </xsl:template>`)
      }
    ]
  }
];

// EJ5: preguntas cortas de teoría (se corrigen marcando ideas).
const TEORIA = [
  { q: '¿Qué diferencia hay entre XPath y XSLT?',
    modelo: 'XPath es un lenguaje de expresiones para seleccionar datos de un XML, como si fueran rutas de carpetas. XSLT es un lenguaje, escrito también en XML, con reglas para transformar un XML en otro documento (normalmente una página HTML). Dentro de la hoja XSLT se usa XPath para elegir los datos.',
    ideas: ['XPath selecciona nodos o datos de un XML', 'XSLT transforma un XML en otro documento, normalmente HTML', 'XSLT usa XPath dentro para elegir los datos', 'La hoja XSLT también es un documento XML'] },
  { q: '¿Qué diferencia hay entre / y // en una expresión XPath?',
    modelo: 'Una / al principio empieza desde la raíz (ruta absoluta) y en medio indica un hijo directo, como paciente/nombre. // busca en cualquier nivel por debajo, sin importar cuántos elementos haya en medio, como //nombre.',
    ideas: ['/ al principio empieza desde la raíz', '/ en medio es un hijo directo', '// busca en cualquier nivel por debajo'] },
  { q: '¿Cómo se enlaza un documento XML con su hoja XSLT?',
    modelo: 'Con la instrucción de procesamiento <?xml-stylesheet href="hoja.xsl" type="text/xsl"?>, que se escribe entre la declaración XML y el elemento raíz.',
    ideas: ['Con la instrucción xml-stylesheet', 'href lleva el nombre del archivo .xsl', 'type="text/xsl"', 'Va después de la declaración y antes del elemento raíz'] },
  { q: '¿Para qué sirve xsl:for-each y qué cambia dentro de él?',
    modelo: 'Repite su contenido una vez por cada nodo que devuelve el select. Dentro, el «sitio» es cada uno de esos nodos, así que las rutas son relativas: se escribe nombre o @tipo en vez de la ruta completa.',
    ideas: ['Repite el contenido por cada nodo del select', 'Dentro, el nodo actual es cada uno de ellos', 'Por eso las rutas son relativas (nombre, @tipo)'] },
  { q: '¿Por qué hace falta data-type="number" en un xsl:sort por edad?',
    modelo: 'Porque si no, xsl:sort ordena como texto y compara carácter a carácter: «9» sale después de «73» porque el 9 es mayor que el 7. Con data-type="number" compara el valor de los números.',
    ideas: ['Sin él ordena como texto', 'Compara carácter a carácter: «9» va después de «73»', 'Con number compara el valor numérico'] },
  { q: '¿Qué diferencia hay entre xsl:if y xsl:choose?',
    modelo: 'xsl:if solo tiene una condición y no tiene «si no». xsl:choose permite varios xsl:when y un xsl:otherwise para el resto de casos; los when se comprueban en orden y se queda con el primero que se cumple.',
    ideas: ['xsl:if no tiene «si no»', 'xsl:choose tiene varios when y un otherwise', 'Los when se miran en orden y gana el primero que se cumple'] },
  { q: '¿Por qué en una hoja XSLT se escribe test="edad &lt; 18" y no test="edad < 18"?',
    modelo: 'Porque la hoja XSLT es un documento XML y tiene que estar bien formada. Un < dentro del valor de un atributo rompe el XML, así que se escribe como &lt;. El > sí puede ir tal cual.',
    ideas: ['La hoja XSLT es XML y tiene que estar bien formada', 'Un < dentro de un atributo rompe el XML', 'Se escribe &lt;', 'El > puede ir tal cual'] },
  { q: '¿Qué devuelve //paciente[edad>70]/nombre? ¿Y count(//paciente)?',
    modelo: 'La primera devuelve los elementos nombre de los pacientes con más de 70 años (no el paciente entero, solo su nombre). count(//paciente) devuelve un número: cuántos pacientes hay en el documento.',
    ideas: ['Los elementos nombre de los pacientes con más de 70 años', 'No devuelve el paciente entero, solo su nombre', 'count() devuelve un número: cuántos pacientes hay'] },
  { q: '¿Qué diferencia hay entre usar xsl:for-each y xsl:apply-templates?',
    modelo: 'Con for-each todo se hace en una plantilla: se recorren los nodos en el sitio. Con apply-templates se llama a las reglas (xsl:template match) de los nodos elegidos, que se escriben aparte, como funciones. Los dos pueden dar el mismo resultado.',
    ideas: ['for-each lo hace todo en una plantilla', 'apply-templates llama a las reglas template match de esos nodos', 'Las reglas se escriben aparte, como funciones', 'Pueden dar el mismo resultado'] },
  { q: '¿Qué pasa si escribes <xsl:apply-templates/> y no hay ninguna regla para esos nodos?',
    modelo: 'Se aplica la regla por defecto, que vuelca todo el texto de los nodos seguido y sin formato. Por eso, si en la página sale «texto pegado», suele faltar una plantilla.',
    ideas: ['Se aplica la regla por defecto', 'Vuelca todo el texto seguido, sin formato', 'Suele indicar que falta una plantilla'] },
  { q: 'Explica qué seleccionan //paciente[1], //paciente[last()] y //paciente[@tipo].',
    modelo: '//paciente[1] es el primer paciente (en XPath se cuenta desde 1), //paciente[last()] el último y //paciente[@tipo] los pacientes que tienen el atributo tipo, valga lo que valga.',
    ideas: ['[1] es el primero, se cuenta desde 1', '[last()] es el último', '[@tipo] son los que tienen el atributo tipo'] },
  { q: '¿Para qué sirve xsl:value-of y qué diferencia hay entre select="tipo" y select="@tipo"?',
    modelo: 'xsl:value-of escribe en la salida el valor de lo que selecciona. select="tipo" busca un elemento hijo llamado tipo y select="@tipo" un atributo. Si el dato es un atributo y se escribe sin @, la celda sale vacía.',
    ideas: ['value-of escribe el valor de lo que selecciona', 'tipo es un elemento hijo', '@tipo es un atributo', 'Si te equivocas, la celda sale vacía'] },
  { q: '¿La transformación XSLT modifica el XML original?',
    modelo: 'No. La hoja lee el XML y crea un documento nuevo; el XML no cambia. Por eso, para mostrar solo algunos datos se pone un filtro en la XSLT, nunca se borran datos del XML.',
    ideas: ['No lo modifica', 'Crea un documento nuevo', 'Para filtrar se cambia la XSLT, no el XML'] },
  { q: '¿Para qué sirven xsl:variable y xsl:text?',
    modelo: 'xsl:variable guarda un valor que después no se puede cambiar, y se usa escribiendo $nombre. xsl:text escribe un texto literal tal cual, y es útil para controlar los espacios.',
    ideas: ['xsl:variable guarda un valor que no se puede cambiar', 'La variable se usa con $nombre', 'xsl:text escribe texto literal', 'Sirve para controlar los espacios'] }
];
