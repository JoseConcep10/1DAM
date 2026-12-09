/* TutorLND: ejercicios guiados de Lenguajes de Marcas (1.º DAM), con el formato de los exámenes reales
   de UT1-UT2 (XML y DTD) y de UT3 (XPath y XSLT) que siguen los creadores CreadorExamenLND.
   Los XML de XPath y XSLT son los del banco de lnd_ut3 (hospital e instituto, con sus xml2 ocultos).
   Formato: ver comun/tutor.js. */
(() => {
/* ---------- XML de UT3 (mismos datos que fuente-creadores/lnd_ut3/banco.js) ---------- */
const ficha = (etq, attrs, lineas) => '    <' + etq + Object.entries(attrs).filter(([, v]) => v != null).map(([k, v]) => ' ' + k + '="' + v + '"').join('') + '>\n' +
  lineas.map(l => '      ' + l.map(([k, v]) => '<' + k + '>' + v + '</' + k + '>').join('')).join('\n') + '\n    </' + etq + '>';
const documento = (raiz, attrs, lista, fichas) => '<?xml version="1.0" encoding="UTF-8"?>\n<' + raiz + Object.entries(attrs).map(([k, v]) => ' ' + k + '="' + v + '"').join('') + '>\n  <' + lista + '>\n' +
  fichas.join('\n') + '\n  </' + lista + '>\n</' + raiz + '>';
const hospital = (nombre, ps) => documento('hospital', { nombre }, 'pacientes', ps.map(([id, tipo, n, e, c, esp, est]) =>
  ficha('paciente', { id, tipo }, [[['nombre', n], ['edad', e], ['ciudad', c]], [['especialidad', esp], ['estado', est]]])));
const instituto = (nombre, as) => documento('instituto', { nombre, curso: '2026-2027' }, 'alumnos', as.map(([id, conv, repite, ap, n, nota, g]) =>
  ficha('alumno', { id, convocatoria: conv, repite }, [[['apellidos', ap], ['nombre', n], ['nota', nota]], [['grupo', g]]])));
const HOJA = cuerpo => '<?xml version="1.0" encoding="UTF-8"?>\n<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">\n  <xsl:output method="html" indent="yes"/>\n' + cuerpo + '\n</xsl:stylesheet>';

const XML = {
  hospital: {
    archivo: 'hospital.xml',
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
    ])
  },
  instituto: {
    archivo: 'instituto.xml',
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
    ])
  }
};

/* ---------- XML de UT1 y UT2 ---------- */
// Ejercicio de los cinco fallos: el primero del banco del examen real (Biblioteca).
const BIBLIO = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<biblioteca>',
  '  <libro isbn=978-84-01 prestado="no">',
  '    <titulo>La ciudad y los perros</titulo>',
  '    <autor>Mario Vargas Llosa</Autor>',
  '    <editorial>Alfaguara & Hijos</editorial>',
  '    <precio moneda="EUR" moneda="USD">19.95</precio>',
  '  </libro>',
  '  <libro isbn="978-84-02" prestado="si">',
  '    <titulo>Cien años de soledad</titulo>',
  '    <autor>Gabriel García Márquez</autor>',
  '    <agotado>',
  '  </libro>',
  '</biblioteca>'
];
const BIB_FALLO = {
  3: 'El valor del atributo isbn va sin comillas.',
  5: 'Abre con <autor> y cierra con </Autor>: XML distingue mayúsculas.',
  6: 'Hay un & suelto en el texto.',
  7: 'El atributo moneda sale dos veces en el mismo elemento.',
  12: '<agotado> es un elemento vacío y no se cierra.'
};
const linea = i => 'Línea ' + i + ' · ' + BIBLIO[i - 1].trim();

const LIGA_XML = `<liga>
  <equipo>
    <nombre>CD Tenerife</nombre>
    <ciudad>Santa Cruz</ciudad>
    <jugador posicion="portero"><nombre>Juan Soriano</nombre><nacionalidad>España</nacionalidad></jugador>
    <jugador posicion="delantero"><nombre>Ángel Rodríguez</nombre><nacionalidad>España</nacionalidad></jugador>
  </equipo>
  <equipo>
    <nombre>UD Atlántico</nombre>
    <ciudad>Las Palmas</ciudad>
    <jugador posicion="defensa"><nombre>Mario Suárez</nombre><nacionalidad>Uruguay</nacionalidad></jugador>
  </equipo>
</liga>`;

const HOSP_XML = `<hospital>
  <medicos>
    <medico id="m1"><nombre>Ana Ruiz</nombre><especialidad>Cardiología</especialidad></medico>
    <medico id="m2"><nombre>Luis Gil</nombre><especialidad>Neurología</especialidad></medico>
  </medicos>
  <citas>
    <cita medico="m1" prioridad="urgente" especialista="m2">
      <paciente>Marta López</paciente><fecha>2026-12-01</fecha>
      <observaciones>Dolor persistente</observaciones>
    </cita>
    <cita medico="m2">
      <paciente>Pedro Díaz</paciente><fecha>2026-12-02</fecha>
    </cita>
  </citas>
</hospital>`;

const INST_XML = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE instituto SYSTEM "instituto.dtd">
<instituto>
  <grupo turno="diurno">
    <nombre>1DAM</nombre>
    <alumno><nombre>Luis</nombre><email>luis@ejemplo.com</email></alumno>
    <alumno><nombre>Marta</nombre></alumno>
  </grupo>
  <grupo>
    <nombre>1ASIR</nombre>
  </grupo>
</instituto>`;

const AGENDA_DTD = `<!ELEMENT agenda (contacto+)>
<!ELEMENT contacto (nombre, telefono+, email?)>
<!ATTLIST contacto id ID #REQUIRED>
<!ELEMENT nombre (#PCDATA)>
<!ELEMENT telefono (#PCDATA)>
<!ELEMENT email (#PCDATA)>`;
// Contactos de una agenda (cada uno dentro de <agenda>…</agenda>). Los textos se quitan para que se vea la forma.
const AG = {
  a: '<contacto id="c1"><nombre/><telefono/><telefono/><email/></contacto>',
  b: '<contacto id="c1"><nombre/><email/></contacto>',
  c: '<contacto id="c2"><nombre/><email/><telefono/></contacto>',
  d: '<contacto><nombre/><telefono/></contacto>',
  e: '<contacto id="c3"><nombre/><telefono/><email/><email/></contacto>',
  f: '<contacto id="4"><nombre/><telefono/></contacto>',
  g: '<contacto id="c5"><nombre/><telefono/></contacto>'
};

/* ---------- Hojas XSLT ---------- */
const HOJA_PEND = (cnt, sel, dt, ord, tipo, test) => HOJA(`  <xsl:template match="/">
    <html><body>
      <h1>Pacientes pendientes</h1>
      <p>Pendientes: <xsl:value-of select="${cnt}"/></p>
      <table border="1">
        <tr><th>Nombre</th><th>Edad</th><th>Tipo</th><th>Prioridad</th></tr>
        <xsl:for-each select="${sel}">
          <xsl:sort select="edad" data-type="${dt}" order="${ord}"/>
          <tr>
            <td><xsl:value-of select="nombre"/></td>
            <td><xsl:value-of select="edad"/></td>
            <td><xsl:value-of select="${tipo}"/></td>
            <td>
              <xsl:choose>
                <xsl:when test="${test}">Prioridad por edad</xsl:when>
                <xsl:otherwise>Seguimiento</xsl:otherwise>
              </xsl:choose>
            </td>
          </tr>
        </xsl:for-each>
      </table>
    </body></html>
  </xsl:template>`);

const HOJA_NOTAS = (m, sel, s, id, w1, w2, w3, w4, otro) => HOJA(`  <xsl:template match="${m}">
    <html><body>
      <h1>Notas de junio</h1>
      <p>Alumnos de junio: <xsl:value-of select="count(//alumno[@convocatoria='junio'])"/></p>
      <table border="1">
        <tr><th>Id</th><th>Apellidos</th><th>Nombre</th><th>Nota</th><th>Calificación</th></tr>
        <xsl:for-each select="${sel}">
          <xsl:sort select="${s}"/>
          <tr>
            <td><xsl:value-of select="${id}"/></td>
            <td><xsl:value-of select="apellidos"/></td>
            <td><xsl:value-of select="nombre"/></td>
            <td><xsl:value-of select="nota"/></td>
            <td>
              <xsl:choose>
                <xsl:when test="${w1}">SOBRESALIENTE</xsl:when>
                <xsl:when test="${w2}">NOTABLE</xsl:when>
                <xsl:when test="${w3}">BIEN</xsl:when>
                <xsl:when test="${w4}">SUFICIENTE</xsl:when>
                ${otro}
              </xsl:choose>
            </td>
          </tr>
        </xsl:for-each>
      </table>
    </body></html>
  </xsl:template>`);

const H = id => '⟦' + id + '⟧';

window.TUTOR = {
  store: 'tutorlnd.v1',
  temaKey: 'tutorlnd.tema',
  eyebrow: 'Lenguajes de Marcas · UT1, UT2 y UT3',
  intro: 'Los ejercicios del examen práctico, partidos en pasos cortos: corregir un XML, decir si valida con su DTD, completar una DTD, escribir XPath y completar hojas XSLT. Arrastra cada pieza a su hueco (o tócala y luego toca el hueco) y pulsa «Comprobar». Las expresiones XPath y las hojas se ejecutan de verdad con el XML del ejercicio.',
  grupos: [
    ['xml', 'UT1 · XML bien formado', 'Las reglas, los fallos típicos del ejercicio de corregir y los caracteres especiales.'],
    ['dtd', 'UT2 · DTD y validación', '¿Valida o no?, completar una DTD y escribirla entera, con ID e IDREF.'],
    ['xpath', 'UT3 · XPath', 'Rutas, condiciones y funciones sobre hospital.xml, y el ejercicio de corregir expresiones.'],
    ['xslt', 'UT3 · XSLT', 'Completar hojas que sacan una tabla HTML: for-each, sort, value-of y choose.']
  ],
  xml: XML,
  ejercicios: [
/* =====================================================================
   UT1 · XML
   ===================================================================== */
{
  id: 'formado', grupo: 'xml', tag: 'Teoría y reglas', top: 1,
  t: 'XML bien formado', sub: 'XML frente a HTML, las reglas de un XML bien formado y los nombres',
  enun: [
    'El primer ejercicio del examen de UT1-UT2 pregunta qué es HTML, qué es XML y en qué se diferencian. En el resto del examen necesitas tener claras las reglas de un XML **bien formado**.',
    'Aquí repasas las dos cosas: primero las diferencias y después las reglas, con trozos de XML que tienes que separar.'],
  steps: [
    {
      t: 'XML o HTML', kind: 'slots', task: 'Di de qué lenguaje es cada frase: XML, HTML o los dos.',
      how: '<b>XML</b> sirve para guardar e intercambiar datos: dice qué significa cada dato y las etiquetas las inventas tú. <b>HTML</b> sirve para mostrar páginas web: dice cómo se ve y sus etiquetas son fijas. Los dos son lenguajes de marcas: usan etiquetas entre <code>&lt;</code> y <code>&gt;</code>.',
      hint: 'Piensa en para qué sirve cada uno: guardar datos o enseñar una página.',
      tokens: [['Lenguaje', ['XML', 'HTML', 'Los dos']]],
      slots: [
        { id: 'l1', txt: 'Sirve para guardar e intercambiar datos.', group: 'Lenguaje', expect: 'XML', why: 'XML describe qué es cada dato.' },
        { id: 'l2', txt: 'Sus etiquetas son fijas: «<p>», «<h1>», «<table>».', group: 'Lenguaje', expect: 'HTML', why: 'En HTML solo valen las etiquetas que define el lenguaje.' },
        { id: 'l3', txt: 'Las etiquetas las inventas tú: «<paciente>», «<precio>».', group: 'Lenguaje', expect: 'XML', why: 'En XML eliges los nombres según los datos.' },
        { id: 'l4', txt: 'Con un solo fallo de sintaxis, el documento no se puede leer.', group: 'Lenguaje', expect: 'XML', why: 'XML es estricto: el analizador se para en el primer error.' },
        { id: 'l5', txt: 'El navegador perdona errores, como una etiqueta sin cerrar.', group: 'Lenguaje', expect: 'HTML', why: 'HTML es permisivo: el navegador intenta enseñar la página igual.' },
        { id: 'l6', txt: 'Distingue mayúsculas y minúsculas en las etiquetas.', group: 'Lenguaje', expect: 'XML', why: 'En XML, «<Nombre>» y «<nombre>» son etiquetas distintas. HTML no las distingue.' },
        { id: 'l7', txt: 'Usa etiquetas entre < y > con atributos.', group: 'Lenguaje', expect: 'Los dos', why: 'Los dos son lenguajes de marcas.' }
      ]
    },
    {
      t: '¿Bien formado?', task: 'Separa los trozos que cumplen las reglas de XML de los que tienen algún fallo.',
      how: 'Un XML está <b>bien formado</b> si cumple la sintaxis: un solo elemento raíz, toda etiqueta cerrada (o vacía con <code>/&gt;</code>), sin etiquetas cruzadas, apertura y cierre iguales con mayúsculas incluidas, atributos entre comillas y sin repetir, y <code>&amp;</code> y <code>&lt;</code> escapados en el texto.',
      hint: 'Hay seis con fallo. Mira primero si se cierra todo y en el orden correcto.',
      layout: 'dos', prose: false,
      items: [
        ['<datos><a>1</a><b>2</b></datos>', 'Un solo raíz, datos, y todo cerrado.'],
        ['<a>1</a><b>2</b>', 'Tiene dos elementos raíz. Hay que envolverlos en uno.'],
        ['<b><i>hola</b></i>', 'Etiquetas cruzadas: se abrió <i> la última y tiene que cerrarse la primera.'],
        ['<br/>', 'Elemento vacío bien cerrado.'],
        ['<Nombre>Ana</nombre>', 'Apertura y cierre no coinciden: XML distingue mayúsculas.'],
        ['<libro isbn="123">Rayuela</libro>', 'Atributo entre comillas y un solo raíz.'],
        ['<libro isbn=123>Rayuela</libro>', 'El valor del atributo va sin comillas.'],
        ['<tel tipo="fijo" tipo="movil">922</tel>', 'El atributo tipo se repite en el mismo elemento.'],
        ["<frase texto='Dijo \"sí\"'/>", 'Con comillas simples por fuera, las dobles de dentro no molestan.'],
        ['<empresa>Ruiz & Hijos</empresa>', 'El & suelto en el texto se escribe &amp;.']
      ],
      zones: [
        { id: 'bien', label: 'Bien formado', desc: 'Cumple todas las reglas.', cls: 'si', expect: ['<datos><a>1</a><b>2</b></datos>', '<br/>', '<libro isbn="123">Rayuela</libro>', "<frase texto='Dijo \"sí\"'/>"] },
        { id: 'mal', label: 'Con fallo', desc: 'Un analizador lo rechaza.', cls: 'no', expect: ['<a>1</a><b>2</b>', '<b><i>hola</b></i>', '<Nombre>Ana</nombre>', '<libro isbn=123>Rayuela</libro>', '<tel tipo="fijo" tipo="movil">922</tel>', '<empresa>Ruiz & Hijos</empresa>'] }
      ]
    },
    {
      t: 'Los nombres', task: 'Separa los nombres de etiqueta que valen de los que no.',
      how: 'Un nombre de etiqueta o de atributo <b>empieza por letra o por _</b>, no lleva espacios y después solo puede tener letras, números, <code>-</code>, <code>_</code> y <code>.</code>. Tampoco puede empezar por <code>xml</code> (ni XML, ni Xml), que está reservado.',
      hint: 'Cinco no valen. Mira el primer carácter, los espacios y los símbolos raros.',
      layout: 'dos', prose: false,
      items: [
        ['<curso1>', 'Empieza por letra; el número va después.'],
        ['<_dato>', 'Puede empezar por guion bajo.'],
        ['<fecha-nacimiento>', 'El guion vale en medio del nombre.'],
        ['<precio.euros>', 'El punto vale en medio del nombre.'],
        ['<año>', 'Es válido (la ñ es una letra), pero mejor evitar tildes y ñ porque dan problemas con algunos programas.'],
        ['<1curso>', 'Empieza por un número.'],
        ['<fecha nacimiento>', 'Lleva un espacio: el analizador toma «nacimiento» como un atributo sin valor.'],
        ['<precio€>', 'El € no está permitido en un nombre.'],
        ['<-dato>', 'No puede empezar por guion.'],
        ['<xmlDatos>', 'Los nombres que empiezan por xml están reservados. Algunos programas lo dejan pasar, pero en el examen cuenta como fallo.']
      ],
      zones: [
        { id: 'vale', label: 'Vale', cls: 'si', expect: ['<curso1>', '<_dato>', '<fecha-nacimiento>', '<precio.euros>', '<año>'] },
        { id: 'novale', label: 'No vale', cls: 'no', expect: ['<1curso>', '<fecha nacimiento>', '<precio€>', '<-dato>', '<xmlDatos>'] }
      ]
    },
    {
      t: 'Bien formado y válido', kind: 'slots', task: 'Pon «Verdadero» o «Falso» a cada frase.',
      how: '<b>Bien formado</b>: cumple la sintaxis de XML. <b>Válido</b>: está bien formado y además cumple las reglas de su DTD (qué elementos hay, en qué orden, cuántas veces y con qué atributos).',
      hint: 'Válido es «bien formado y algo más».',
      tokens: [['Respuesta', ['Verdadero', 'Falso']]],
      slots: [
        { id: 'v1', txt: 'Todo XML válido está bien formado.', group: 'Respuesta', expect: 'Verdadero', why: 'Para ser válido primero tiene que estar bien formado.' },
        { id: 'v2', txt: 'Todo XML bien formado es válido.', group: 'Respuesta', expect: 'Falso', why: 'Puede cumplir la sintaxis y no cumplir su DTD, o no tener DTD.' },
        { id: 'v3', txt: 'Un XML sin DTD puede estar bien formado.', group: 'Respuesta', expect: 'Verdadero', why: 'La DTD es opcional. Sin ella solo se mira la sintaxis.' },
        { id: 'v4', txt: 'La declaración «<?xml … ?>» puede ir después de un comentario.', group: 'Respuesta', expect: 'Falso', why: 'Tiene que ser lo primero del documento: ni comentarios ni líneas en blanco antes.' },
        { id: 'v5', txt: 'Un documento XML tiene un solo elemento raíz.', group: 'Respuesta', expect: 'Verdadero', why: 'Todo lo demás va dentro de él.' }
      ]
    }
  ],
  final: {
    repaso: [
      'XML guarda datos con etiquetas que inventas tú y es estricto; HTML muestra páginas con etiquetas fijas y es permisivo.',
      'Bien formado: un raíz, todo cerrado y sin cruzar, mayúsculas iguales, atributos entre comillas y sin repetir, & y < escapados.',
      'Los nombres empiezan por letra o _, sin espacios ni símbolos raros, y nunca por xml.',
      'Válido = bien formado + cumple su DTD.'
    ]
  }
},
{
  id: 'fallos', grupo: 'xml', tag: 'XML · 2 puntos', top: 1,
  t: 'Los cinco fallos de la biblioteca', sub: 'Encontrar la línea de cada fallo, decir qué falla y arreglarlo',
  enun: [
    'Este XML tiene **cinco fallos**, cada uno en una línea distinta. Para cada uno, di en qué línea está, qué falla y cómo se arregla.',
    'Así es el ejercicio 2 del examen: 0,2 puntos por encontrar la línea y 0,2 por arreglarla.'],
  dado: ['El XML:', 'xml', BIBLIO.join('\n')], dadoNum: 1,
  steps: [
    {
      t: 'Las líneas con fallo', task: 'Separa las líneas que tienen un fallo de las que están bien. Hay cinco con fallo.',
      how: 'Método: 1) mira la primera línea; 2) comprueba que hay un solo raíz; 3) recorre etiqueta a etiqueta buscando cierres, mayúsculas y cruces; 4) mira los nombres; 5) mira los atributos (comillas y repetidos); 6) busca <code>&amp;</code> y <code>&lt;</code> sueltos en el texto.',
      hint: 'Hay dos fallos en atributos, uno en un cierre, uno en un texto y uno en un elemento vacío.',
      layout: 'dos', prose: false,
      items: BIBLIO.map((l, i) => [linea(i + 1), BIB_FALLO[i + 1] || 'Esta línea está bien.']),
      zones: [
        { id: 'mal', label: 'Línea con fallo', cls: 'no', expect: Object.keys(BIB_FALLO).map(n => linea(+n)) },
        { id: 'bien', label: 'Línea bien', cls: 'si', expect: BIBLIO.map((l, i) => i + 1).filter(n => !BIB_FALLO[n]).map(linea) }
      ]
    },
    {
      t: 'Qué falla en cada una', kind: 'slots', task: 'Elige el fallo de cada línea.',
      how: 'En el examen no basta con señalar la línea: hay que decir qué regla se rompe. Los nombres de los fallos son los de la chuleta: atributo sin comillas, mayúsculas distintas, carácter sin escapar, atributo repetido, vacío sin cerrar, etiquetas cruzadas, nombre no válido…',
      hint: 'Fíjate en la línea 12: <agotado> no tiene texto ni cierre.',
      tokens: [['Fallo', ['Atributo sin comillas', 'Mayúsculas distintas', '& sin escapar', 'Atributo repetido', 'Vacío sin cerrar', 'Etiquetas cruzadas', 'Nombre no válido']]],
      slots: [
        { id: 'f3', txt: '«' + BIBLIO[2].trim() + '»', group: 'Fallo', expect: 'Atributo sin comillas', why: 'isbn=978-84-01 necesita comillas: isbn="978-84-01".' },
        { id: 'f5', txt: '«' + BIBLIO[4].trim() + '»', group: 'Fallo', expect: 'Mayúsculas distintas', why: 'Abre <autor> y cierra </Autor>. Tienen que ser iguales.' },
        { id: 'f6', txt: '«' + BIBLIO[5].trim() + '»', group: 'Fallo', expect: '& sin escapar', why: 'El & suelto se escribe &amp;.' },
        { id: 'f7', txt: '«' + BIBLIO[6].trim() + '»', group: 'Fallo', expect: 'Atributo repetido', why: 'Un elemento no puede tener dos atributos con el mismo nombre.' },
        { id: 'f12', txt: '«' + BIBLIO[11].trim() + '»', group: 'Fallo', expect: 'Vacío sin cerrar', why: 'Se queda abierto: tiene que ser <agotado/>.',
          bad: { 'Etiquetas cruzadas': 'No se cruza con nada: es que <agotado> no se cierra nunca. Es un vacío sin cerrar.' } }
      ]
    },
    {
      t: 'Arréglalo', task: 'Completa el XML corregido con las piezas buenas.', lang: 'xml', num: true,
      how: 'Cada arreglo toca lo mínimo: poner comillas, igualar el cierre, escapar el carácter, dejar un solo atributo y cerrar el vacío. El resto del documento no cambia.',
      hint: 'Para el & hay una pieza que se parece mucho a la buena pero le falta el punto y coma.',
      code: BIBLIO.map((l, i) => ({
        3: '  <libro isbn=' + H('q') + ' prestado="no">',
        5: '    <autor>Mario Vargas Llosa' + H('cierre'),
        6: '    <editorial>Alfaguara ' + H('amp') + ' Hijos</editorial>',
        7: '    <precio ' + H('mon') + '>19.95</precio>',
        12: '    ' + H('vacio')
      })[i + 1] || l).join('\n'),
      holes: {
        q: { ok: ['"978-84-01"', "'978-84-01'"], que: 'el valor del isbn', why: 'Los valores de los atributos van entre comillas, dobles o simples.',
          bad: { '978-84-01': 'Sin comillas es justo el fallo que había.' } },
        cierre: { ok: ['</autor>'], que: 'el cierre de autor', why: 'El cierre tiene que ser igual que la apertura, mayúsculas incluidas.',
          bad: { '</Autor>': 'Es el cierre que había: con mayúscula no coincide con <autor>.' } },
        amp: { ok: ['&amp;'], que: 'el & del texto', why: 'Un & en el texto se escribe &amp;.',
          bad: { '&': 'Un & suelto es el fallo que había.', '&amp': 'Le falta el punto y coma: la referencia es &amp; con ; al final.' } },
        mon: { ok: ['moneda="EUR"', 'moneda="USD"'], que: 'el atributo moneda', why: 'Un solo atributo moneda. El examen da por buena cualquiera de las dos monedas.',
          bad: { 'moneda="EUR" moneda="USD"': 'Así sigue repetido.', 'moneda=EUR': 'Sin comillas no vale.' } },
        vacio: { ok: ['<agotado/>', '<agotado></agotado>'], que: 'el elemento agotado', why: 'Un vacío se cierra con /> o abriendo y cerrando seguido.',
          bad: { '<agotado>': 'Se queda abierto, como estaba.', '</agotado>': 'Un cierre sin apertura tampoco vale.' } }
      },
      extra: [
        ['978-84-01', 'Sin comillas.'],
        ['</Autor>', 'Con mayúscula no coincide.'],
        ['&', 'El & suelto no vale.'],
        ['&amp', 'Le falta el ;.'],
        ['moneda="EUR" moneda="USD"', 'Sigue repetido.'],
        ['moneda="USD"', 'También vale: un solo atributo.'],
        ['<agotado>', 'Sin cerrar.'],
        ['</agotado>', 'Cierre sin apertura.']
      ]
    }
  ],
  final: {
    h: 'El XML corregido', lang: 'xml', num: true,
    code: BIBLIO.map((l, i) => ({ 3: '  <libro isbn="978-84-01" prestado="no">', 5: '    <autor>Mario Vargas Llosa</autor>', 6: '    <editorial>Alfaguara &amp; Hijos</editorial>', 7: '    <precio moneda="EUR">19.95</precio>', 12: '    <agotado/>' })[i + 1] || l).join('\n'),
    repaso: [
      'Recorre el XML con el mismo orden siempre: declaración, raíz, cierres y cruces, nombres, atributos y caracteres sueltos.',
      'En el examen suelen avisar: «dos fallos del mismo tipo cuentan como uno».',
      'Para arreglar, cambia lo mínimo: comillas, cierre igual, &amp;, un solo atributo, vacío con />.'
    ]
  }
},
{
  id: 'especiales', grupo: 'xml', tag: 'XML · ¿Cómo se escribe…?',
  t: 'Caracteres especiales y CDATA', sub: '&amp;, &lt;, comillas, el €, CDATA y comentarios',
  enun: [
    'En el examen caen preguntas cortas de «¿cómo se escribe…?»: un & dentro de un texto, una comilla dentro de un atributo, el símbolo € sin escribirlo o un trozo de código sin escapar nada.',
    'Aquí las practicas y después montas un XML pequeño que las usa todas.'],
  steps: [
    {
      t: 'Cómo se escribe', kind: 'slots', task: 'Elige cómo se escribe cada carácter dentro de un XML.',
      how: 'Hay cinco referencias que XML conoce siempre: <code>&amp;amp;</code> (&amp;), <code>&amp;lt;</code> (&lt;), <code>&amp;gt;</code> (&gt;), <code>&amp;quot;</code> (") y <code>&amp;apos;</code> (\'). Cualquier otro símbolo se puede escribir con su número: <code>&amp;#8364;</code> o <code>&amp;#x20AC;</code> es el €.',
      hint: 'El € no tiene nombre propio en XML: va con su número.',
      tokens: [['Se escribe', ['&amp;', '&lt;', '&gt;', '&quot;', '&apos;', '&#8364;', '&euro;']]],
      slots: [
        { id: 's1', txt: 'Un & dentro de un texto.', group: 'Se escribe', expect: '&amp;', why: '& es el carácter que más falla: nunca puede ir solo.' },
        { id: 's2', txt: 'Un < dentro de un texto, como en «x < 5».', group: 'Se escribe', expect: '&lt;', why: 'Un < suelto parece el principio de una etiqueta.' },
        { id: 's3', txt: 'Una comilla doble dentro de un atributo que va entre comillas dobles.', group: 'Se escribe', expect: '&quot;', why: 'Si no, la comilla de dentro cerraría el valor. También puedes usar comillas simples por fuera.' },
        { id: 's4', txt: 'El símbolo € sin escribirlo directamente.', group: 'Se escribe', expect: '&#8364;', why: 'Es el número del € en Unicode.',
          bad: { '&euro;': '&euro; es de HTML. En XML no existe si no lo declaras en una DTD.' } },
        { id: 's5', txt: 'Un apóstrofo dentro de un atributo que va entre comillas simples.', group: 'Se escribe', expect: '&apos;', why: 'Es el caso de la comilla doble, pero con la simple.' }
      ]
    },
    {
      t: 'Móntalo', task: 'Completa el XML con las piezas que lo dejan bien formado.', lang: 'xml',
      how: '<b>CDATA</b> (<code>&lt;![CDATA[ … ]]&gt;</code>) mete un trozo de texto tal cual: dentro no hace falta escapar nada, por eso sirve para código. Lo único que no puede contener es <code>]]&gt;</code>. Un <b>comentario</b> (<code>&lt;!-- … --&gt;</code>) no es contenido: el programa que lee el XML se lo salta.',
      hint: 'El código va dentro de <codigo> como texto y sin escapar nada.',
      code: `${H('decl')}
<ficha>
  <frase texto=${H('frase')}/>
  <empresa>I+D ${H('amp')} Innovación</empresa>
  <precio>20 ${H('euro')}</precio>
  <codigo>${H('cdata')}</codigo>
  ${H('salto')}
</ficha>`,
      holes: {
        decl: { ok: ['<?xml version="1.0" encoding="UTF-8"?>'], que: 'la primera línea', why: 'La declaración con la codificación UTF-8 va siempre lo primero.',
          bad: { '<?xml version="1.0" encoding="UTF-8">': 'Le falta el ? del final: la declaración acaba en ?>.', '<!-- ficha -->': 'El enunciado pide la declaración XML. Un comentario no la sustituye y además no puede ir delante de ella.' } },
        frase: { ok: ["'Dijo \"sí\"'", '"Dijo &quot;sí&quot;"'], que: 'el valor Dijo "sí"', why: 'Con comillas simples por fuera, las dobles de dentro no molestan. También vale escribirlas como &quot;.',
          bad: { '"Dijo "sí""': 'La segunda comilla cierra el valor antes de tiempo y el resto queda suelto.' } },
        amp: { ok: ['&amp;'], que: 'el & de I+D & Innovación', why: 'Dentro de un texto, & se escribe &amp;.',
          bad: { '&': 'Un & suelto hace que el XML esté mal formado.' } },
        euro: { ok: ['&#8364;', '&#x20AC;'], que: 'el símbolo €', why: 'Con su número decimal o hexadecimal.',
          bad: { '&euro;': '&euro; no existe en XML: es una entidad de HTML. Sin declararla, el analizador da error.' } },
        cdata: { ok: ['<![CDATA[ if (x < 3 && y > 2) ]]>'], que: 'el código if (x < 3 && y > 2)', why: 'Con CDATA el < y el && se quedan tal cual.',
          bad: { 'if (x < 3 && y > 2)': 'Sin CDATA, el < y los & sueltos rompen el XML.', '<!-- if (x < 3 && y > 2) -->': 'Un comentario no es contenido: <codigo> se quedaría vacío para quien lea el XML.' } },
        salto: { ok: ['<salto/>', '<salto></salto>'], que: 'el elemento vacío salto', why: 'Un vacío se cierra con /> o con su cierre justo detrás.',
          bad: { '<salto>': 'Sin cerrar, el documento está mal formado.' } }
      },
      extra: [
        ['<?xml version="1.0" encoding="UTF-8">', 'Le falta el ? del final.'],
        ['<!-- ficha -->', 'Un comentario no es la declaración.'],
        ['"Dijo "sí""', 'Las comillas se cierran antes de tiempo.'],
        ['&', 'Un & suelto rompe el XML.'],
        ['&euro;', 'No existe en XML.'],
        ['if (x < 3 && y > 2)', 'Sin CDATA, < y & rompen el XML.'],
        ['<!-- if (x < 3 && y > 2) -->', 'Un comentario no es contenido.'],
        ['<salto>', 'Se queda sin cerrar.']
      ]
    },
    {
      t: 'Comentarios y CDATA', kind: 'slots', task: 'Pon «Verdadero» o «Falso» a cada frase.',
      how: 'Un comentario no puede ir antes de <code>&lt;?xml</code>, ni dentro de una etiqueta, ni llevar <code>--</code> dentro. En un CDATA cabe cualquier cosa menos <code>]]&gt;</code>.',
      hint: 'Dos son falsas.',
      tokens: [['Respuesta', ['Verdadero', 'Falso']]],
      slots: [
        { id: 'c1', txt: 'Un comentario puede ir antes de la declaración «<?xml … ?>».', group: 'Respuesta', expect: 'Falso', why: 'La declaración tiene que ser lo primero.' },
        { id: 'c2', txt: '«<!-- nota -- importante -->» es un comentario correcto.', group: 'Respuesta', expect: 'Falso', why: 'Un comentario no puede llevar -- dentro.' },
        { id: 'c3', txt: 'Dentro de un CDATA no hace falta escapar ni < ni &.', group: 'Respuesta', expect: 'Verdadero', why: 'Todo lo de dentro se toma como texto.' },
        { id: 'c4', txt: 'Lo único que no puede contener un CDATA es «]]>».', group: 'Respuesta', expect: 'Verdadero', why: 'Porque es justo lo que lo cierra.' },
        { id: 'c5', txt: 'La comilla doble solo hay que escaparla dentro de un atributo con comillas dobles.', group: 'Respuesta', expect: 'Verdadero', why: 'En un texto normal puede ir tal cual.' }
      ]
    }
  ],
  final: {
    h: 'El XML montado', lang: 'xml',
    code: `<?xml version="1.0" encoding="UTF-8"?>
<ficha>
  <frase texto='Dijo "sí"'/>
  <empresa>I+D &amp; Innovación</empresa>
  <precio>20 &#8364;</precio>
  <codigo><![CDATA[ if (x < 3 && y > 2) ]]></codigo>
  <salto/>
</ficha>`,
    repaso: [
      '& → &amp; y < → &lt; siempre. " → &quot; dentro de un atributo con comillas dobles (o usa simples por fuera).',
      'El € y cualquier símbolo, con su número: &#8364; o &#x20AC;. &euro; es de HTML.',
      'CDATA mete texto tal cual; un comentario no es contenido.'
    ]
  }
},
/* =====================================================================
   UT2 · DTD
   ===================================================================== */
{
  id: 'valida', grupo: 'dtd', tag: 'DTD · 2 puntos', top: 1,
  t: '¿Valida con esta DTD?', sub: 'Cuantificadores, orden, atributos #REQUIRED e ID',
  enun: [
    'Te dan una DTD y varios XML. Para cada uno di si valida y, si no valida, por qué.',
    'Es el ejercicio 3 del examen: 0,25 por acertar si valida y 0,25 por el motivo. Los contactos van dentro de «<agenda>…</agenda>» y se les han quitado los textos para que veas solo la forma.'],
  dado: ['agenda.dtd', 'xml', AGENDA_DTD],
  steps: [
    {
      t: 'Cuántas veces', kind: 'slots', task: 'Di cuántas veces puede aparecer cada elemento según la DTD.',
      how: 'Detrás de cada hijo puede ir un <b>cuantificador</b>: sin nada, exactamente una vez; <code>?</code>, cero o una; <code>+</code>, una o más; <code>*</code>, cero o más. La <b>coma</b> obliga a ese orden y a que estén todos los que no llevan ? ni *.',
      hint: '? es «a lo mejor», + es «al menos uno» y * es «los que sean, también ninguno».',
      tokens: [['Veces', ['exactamente una', 'cero o una', 'una o más', 'cero o más']]],
      slots: [
        { id: 'q1', txt: '«contacto» dentro de «agenda» («contacto+»).', group: 'Veces', expect: 'una o más', why: '+ exige al menos un contacto.' },
        { id: 'q2', txt: '«nombre» dentro de «contacto».', group: 'Veces', expect: 'exactamente una', why: 'Sin cuantificador: uno y solo uno.' },
        { id: 'q3', txt: '«telefono» dentro de «contacto» («telefono+»).', group: 'Veces', expect: 'una o más', why: 'Al menos un teléfono; puede haber varios.' },
        { id: 'q4', txt: '«email» dentro de «contacto» («email?»).', group: 'Veces', expect: 'cero o una', why: '? lo hace opcional, pero nunca puede haber dos.' },
        { id: 'q5', txt: 'Si la DTD dijera «<!ELEMENT agenda (contacto*)>».', group: 'Veces', expect: 'cero o más', why: 'Con * la agenda podría estar vacía.' }
      ]
    },
    {
      t: '¿Valida?', kind: 'slots', task: 'Di si cada contacto valida con agenda.dtd.',
      how: 'Comprueba en este orden: 1) que estén todos los hijos obligatorios; 2) que vayan en el orden de la coma; 3) que ninguno salga más veces de las permitidas; 4) que estén los atributos <code>#REQUIRED</code>; 5) que cada <code>ID</code> empiece por letra y no se repita.',
      hint: 'Solo dos validan.',
      tokens: [['Respuesta', ['Valida', 'No valida']]],
      slots: [
        { id: 'a', txt: '«' + AG.a + '»', group: 'Respuesta', expect: 'Valida', why: 'nombre, dos teléfonos (+) y un email (?), en orden y con id.' },
        { id: 'b', txt: '«' + AG.b + '»', group: 'Respuesta', expect: 'No valida', why: 'Falta el teléfono, y telefono+ exige al menos uno.' },
        { id: 'c', txt: '«' + AG.c + '»', group: 'Respuesta', expect: 'No valida', why: 'El email va antes que el teléfono: la coma obliga a ese orden.' },
        { id: 'd', txt: '«' + AG.d + '»', group: 'Respuesta', expect: 'No valida', why: 'Le falta el atributo id, que es #REQUIRED.' },
        { id: 'e', txt: '«' + AG.e + '»', group: 'Respuesta', expect: 'No valida', why: 'Hay dos email y email? permite como mucho uno.' },
        { id: 'f', txt: '«' + AG.f + '»', group: 'Respuesta', expect: 'No valida', why: 'Un ID no puede empezar por número.' },
        { id: 'g', txt: '«' + AG.g + '»', group: 'Respuesta', expect: 'Valida', why: 'El email es opcional: con nombre, un teléfono e id ya valida.' }
      ]
    },
    {
      t: 'Por qué no valida', kind: 'slots', task: 'Elige el motivo de cada contacto que no valida.',
      how: 'En el examen, el motivo vale tanto como acertar si valida. Dilo con la regla de la DTD que se rompe: qué cuantificador, qué orden o qué atributo.',
      hint: 'Cada motivo sale una vez.',
      tokens: [['Motivo', ['Falta un hijo obligatorio', 'Orden incorrecto', 'Falta un atributo #REQUIRED', 'Un hijo sale más veces de las permitidas', 'ID que empieza por número', 'Elemento no declarado']]],
      slots: [
        { id: 'mb', txt: '«' + AG.b + '»', group: 'Motivo', expect: 'Falta un hijo obligatorio', why: 'telefono+ exige al menos un teléfono.' },
        { id: 'mc', txt: '«' + AG.c + '»', group: 'Motivo', expect: 'Orden incorrecto', why: 'La DTD pide nombre, telefono y después email.' },
        { id: 'md', txt: '«' + AG.d + '»', group: 'Motivo', expect: 'Falta un atributo #REQUIRED', why: 'id es #REQUIRED: todos los contactos lo llevan.' },
        { id: 'me', txt: '«' + AG.e + '»', group: 'Motivo', expect: 'Un hijo sale más veces de las permitidas', why: 'email? es cero o una vez.' },
        { id: 'mf', txt: '«' + AG.f + '»', group: 'Motivo', expect: 'ID que empieza por número', why: 'Un valor de tipo ID tiene que empezar por letra o _: c4 sí, 4 no.' }
      ]
    }
  ],
  final: {
    h: 'La DTD del ejercicio', lang: 'xml', code: AGENDA_DTD,
    repaso: [
      'Sin nada = uno; ? = cero o uno; + = uno o más; * = cero o más.',
      'Coma = todos y en ese orden; barra = uno u otro.',
      '#REQUIRED obliga a poner el atributo. Un ID empieza por letra y no se repite en todo el XML.'
    ]
  }
},
{
  id: 'huecos', grupo: 'dtd', tag: 'DTD · 2 puntos', top: 1,
  t: 'Completa la DTD del instituto', sub: 'Elegir cuantificadores, #IMPLIED y #PCDATA mirando el XML',
  enun: [
    'Te dan un XML y su DTD con cinco huecos. Complétala para que el XML valide y describa bien los datos.',
    'Es el ejercicio 4 del examen: 0,4 puntos cada hueco.'],
  dado: ['instituto.xml', 'xml', INST_XML],
  steps: [
    {
      t: 'El método', kind: 'slots', task: 'Elige qué se escribe en la DTD en cada caso.',
      how: 'Para sacar una DTD de un XML: mira cuántas veces sale cada hijo <b>en todo el XML</b>. Siempre una → nada; a veces falta y nunca se repite → <code>?</code>; varios y nunca falta → <code>+</code>; varios o ninguno → <code>*</code>. Un atributo que llevan todos → <code>#REQUIRED</code>; si unos sí y otros no → <code>#IMPLIED</code>.',
      hint: 'Fíjate en las palabras «siempre», «a veces», «varios» y «ninguno».',
      tokens: [['Se escribe', ['(nada)', '?', '+', '*', '#REQUIRED', '#IMPLIED', '(#PCDATA)', 'EMPTY']]],
      slots: [
        { id: 'm1', txt: 'Un hijo que sale siempre una sola vez.', group: 'Se escribe', expect: '(nada)', why: 'Sin cuantificador es exactamente uno.' },
        { id: 'm2', txt: 'Un hijo que a veces falta y nunca se repite.', group: 'Se escribe', expect: '?', why: 'Cero o uno.' },
        { id: 'm3', txt: 'Un hijo que sale varias veces y nunca falta.', group: 'Se escribe', expect: '+', why: 'Uno o más.' },
        { id: 'm4', txt: 'Un hijo que en unos sitios sale varias veces y en otros ninguna.', group: 'Se escribe', expect: '*', why: 'Cero o más.' },
        { id: 'm5', txt: 'Un atributo que unos elementos llevan y otros no.', group: 'Se escribe', expect: '#IMPLIED', why: 'Opcional.' },
        { id: 'm6', txt: 'Un elemento que solo tiene texto.', group: 'Se escribe', expect: '(#PCDATA)', why: 'Con los paréntesis.' },
        { id: 'm7', txt: 'Un elemento que no tiene nada dentro.', group: 'Se escribe', expect: 'EMPTY', why: 'Sin paréntesis.' }
      ]
    },
    {
      t: 'Los cinco huecos', task: 'Completa la DTD mirando el XML.', lang: 'xml',
      how: 'Ve elemento por elemento y cuenta en el XML. Hay <b>dos grupos</b>: el primero tiene dos alumnos y el segundo ninguno; el primer grupo lleva <code>turno</code> y el segundo no; Luis tiene email y Marta no.',
      hint: 'Si dudas entre dos cuantificadores, coge el que describe mejor los datos: el examen da por buenos los dos solo cuando los dos encajan.',
      antes: 'instituto.dtd',
      code: `<!ELEMENT instituto (grupo${H('h1')})>
<!ELEMENT grupo (nombre, alumno${H('h2')})>
<!ATTLIST grupo turno (diurno|vespertino) ${H('h3')}>
<!ELEMENT alumno (nombre, email${H('h4')})>
<!ELEMENT nombre (${H('h5')})>
<!ELEMENT email (#PCDATA)>`,
      holes: {
        h1: { ok: ['+', '*'], que: 'cuántos grupos', why: 'Hay dos grupos y nunca ninguno: uno o más, +. Con * también valida.',
          bad: { '?': '? es como mucho uno, y hay dos grupos.' } },
        h2: { ok: ['*'], que: 'cuántos alumnos tiene un grupo', why: 'El primer grupo tiene dos alumnos y el segundo ninguno: cero o más, *.',
          bad: { '+': 'Con + todos los grupos necesitan al menos un alumno, y 1ASIR no tiene ninguno.', '?': '? es como mucho uno, y 1DAM tiene dos.' } },
        h3: { ok: ['#IMPLIED'], que: 'si el turno es obligatorio', why: 'Un grupo lleva turno y el otro no: es opcional, #IMPLIED.',
          bad: { '#REQUIRED': 'El grupo 1ASIR no lleva turno, así que no puede ser obligatorio.' } },
        h4: { ok: ['?', '*'], que: 'cuántos email tiene un alumno', why: 'Luis tiene email y Marta no, y nadie tiene dos: cero o uno, ?. Con * también valida.',
          bad: { '+': 'Marta no tiene email, y + exige al menos uno.' } },
        h5: { ok: ['#PCDATA'], que: 'el contenido de nombre', why: 'nombre solo tiene texto.',
          bad: { 'EMPTY': 'EMPTY va sin paréntesis y es para elementos sin nada dentro; nombre tiene texto.', 'CDATA': 'CDATA es un tipo de atributo. Para el texto de un elemento se usa #PCDATA.' } }
      },
      extra: [
        ['*', 'Cero o más.'],
        ['*', 'Cero o más.'],
        ['?', 'Cero o uno.'],
        ['#REQUIRED', 'Obligatorio en todos.'],
        ['EMPTY', 'Para elementos sin contenido.'],
        ['CDATA', 'Es un tipo de atributo.']
      ]
    }
  ],
  final: {
    h: 'instituto.dtd completa', lang: 'xml',
    code: `<!ELEMENT instituto (grupo+)>
<!ELEMENT grupo (nombre, alumno*)>
<!ATTLIST grupo turno (diurno|vespertino) #IMPLIED>
<!ELEMENT alumno (nombre, email?)>
<!ELEMENT nombre (#PCDATA)>
<!ELEMENT email (#PCDATA)>`,
    repaso: [
      'Cuenta en todo el XML, no solo en el primer elemento: el segundo grupo es el que decide el * y el #IMPLIED.',
      'Siempre uno → nada; a veces falta → ?; varios sin faltar → +; varios o ninguno → *.',
      '(#PCDATA) con paréntesis para texto; EMPTY sin paréntesis para vacío; en la DTD, CDATA solo es un tipo de atributo.'
    ]
  }
},
{
  id: 'liga', grupo: 'dtd', tag: 'DTD · ejercicio completo',
  t: 'Escribe la DTD de la liga', sub: 'DOCTYPE interno, secuencias, una lista de valores y las líneas sueltas de DTD',
  enun: [
    'Un XML guarda dos equipos de fútbol, cada uno con su nombre, su ciudad y sus jugadores. Cada jugador tiene nombre y nacionalidad, y su **posición** es un atributo que vale portero, defensa, medio o delantero. Todos los jugadores llevan posición.',
    'Escribe la DTD interna. Después practicas las líneas sueltas de DTD que caen como preguntas cortas.'],
  dado: ['El XML (sin la DTD):', 'xml', LIGA_XML],
  steps: [
    {
      t: 'La DTD interna', task: 'Completa la DTD interna de la liga.', lang: 'xml',
      how: 'Una DTD interna va entre <code>&lt;!DOCTYPE raiz [</code> y <code>]&gt;</code>, después de <code>&lt;?xml … ?&gt;</code> y antes del raíz. El nombre tras DOCTYPE es <b>el del elemento raíz</b>. Cada elemento se declara <b>una sola vez</b>, aunque salga en varios sitios (aquí, <code>nombre</code>). Para un atributo con pocos valores se escribe la lista: <code>(a|b|c)</code>.',
      hint: 'El equipo tiene nombre, ciudad y luego jugadores, en ese orden.',
      code: `<!DOCTYPE ${H('raiz')} [
  <!ELEMENT liga (equipo${H('c1')})>
  <!ELEMENT equipo (${H('hijos')})>
  <!ELEMENT jugador (nombre, nacionalidad)>
  <!ATTLIST jugador posicion ${H('lista')} ${H('req')}>
  <!ELEMENT nombre ${H('txt')}>
  <!ELEMENT ciudad (#PCDATA)>
  <!ELEMENT nacionalidad (#PCDATA)>
]>`,
      holes: {
        raiz: { ok: ['liga'], que: 'el nombre tras DOCTYPE', why: 'Tiene que ser el del elemento raíz.',
          bad: { 'equipo': 'equipo no es el raíz: el documento empieza por <liga>.' } },
        c1: { ok: ['+', '*'], que: 'cuántos equipos', why: 'Hay dos equipos y nunca ninguno: +. Con * también valida.',
          bad: { '?': '? es como mucho uno, y hay dos equipos.' } },
        hijos: { ok: ['nombre, ciudad, jugador+'], que: 'los hijos de equipo', why: 'Los tres, en ese orden, y uno o más jugadores.',
          bad: { 'nombre | ciudad | jugador+': 'La barra es «uno u otro»: solo dejaría poner uno de los tres.', 'jugador+, nombre, ciudad': 'La coma obliga al orden, y en el XML el nombre va primero.', 'nombre, ciudad, jugador': 'Sin + solo cabe un jugador, y el CD Tenerife tiene dos.' } },
        lista: { ok: ['(portero|defensa|medio|delantero)'], que: 'el tipo de posicion', why: 'Solo esos cuatro valores: lista entre paréntesis con barras.',
          bad: { 'CDATA': 'Con CDATA también validaría, pero dejaría poner cualquier texto. El enunciado da los cuatro valores.', '(portero, defensa, medio, delantero)': 'En una lista de valores van barras, no comas.' } },
        req: { ok: ['#REQUIRED'], que: 'si la posición es obligatoria', why: 'Todos los jugadores la llevan: #REQUIRED.',
          bad: { '#IMPLIED': 'Validaría, pero todos los jugadores llevan posición: si sale en todos, #REQUIRED.' } },
        txt: { ok: ['(#PCDATA)'], que: 'el contenido de nombre', why: 'Solo texto, con paréntesis.',
          bad: { '#PCDATA': 'Faltan los paréntesis: se escribe (#PCDATA).', 'EMPTY': 'nombre tiene texto, no está vacío.' } }
      },
      extra: [
        ['equipo', 'No es el raíz.'],
        ['*', 'Cero o más.'],
        ['?', 'Cero o uno.'],
        ['nombre | ciudad | jugador+', 'Elige solo uno.'],
        ['jugador+, nombre, ciudad', 'Orden distinto al del XML.'],
        ['nombre, ciudad, jugador', 'Un solo jugador.'],
        ['CDATA', 'Cualquier texto.'],
        ['#IMPLIED', 'Opcional.'],
        ['#PCDATA', 'Sin paréntesis.']
      ]
    },
    {
      t: 'Líneas de ELEMENT', kind: 'slots', task: 'Elige el contenido que corresponde a cada frase.',
      how: 'Coma: todos y en orden. Barra: uno u otro. Contenido mixto (texto con etiquetas dentro): <code>#PCDATA</code> primero, barras y <code>)*</code> al final.',
      hint: 'Lee con cuidado «uno o más», «a veces» y «solo uno de los dos».',
      tokens: [['Contenido', ['(nombre, apellido+, email?)', '(nombre, apellido*, email?)', '(producto*)', '(producto+)', '(telefono | email)', '(telefono, email)', '(#PCDATA | b | i)*', '(#PCDATA)', 'EMPTY']]],
      slots: [
        { id: 'e1', txt: '«persona» tiene nombre, después uno o más apellidos y, a veces, un email.', group: 'Contenido', expect: '(nombre, apellido+, email?)', why: 'Coma para el orden, + para «uno o más» y ? para «a veces».',
          bad: { '(nombre, apellido*, email?)': 'Con * podría no haber ningún apellido, y la frase dice «uno o más».' } },
        { id: 'e2', txt: '«catalogo» puede tener cero o más productos.', group: 'Contenido', expect: '(producto*)', why: '* es cero o más.',
          bad: { '(producto+)': '+ exige al menos uno, y el catálogo puede estar vacío.' } },
        { id: 'e3', txt: '«contacto» tiene un teléfono o un email (solo uno de los dos).', group: 'Contenido', expect: '(telefono | email)', why: 'La barra es «uno u otro».',
          bad: { '(telefono, email)': 'Con coma tendría los dos.' } },
        { id: 'e4', txt: '«parrafo» mezcla texto con negritas b y cursivas i.', group: 'Contenido', expect: '(#PCDATA | b | i)*', why: 'Contenido mixto: #PCDATA primero, barras y )* al final.' },
        { id: 'e5', txt: '«titulo» solo contiene texto.', group: 'Contenido', expect: '(#PCDATA)', why: 'Texto: (#PCDATA).' },
        { id: 'e6', txt: '«linea» no tiene contenido.', group: 'Contenido', expect: 'EMPTY', why: 'Vacío: EMPTY, sin paréntesis.' }
      ]
    },
    {
      t: 'Líneas de ATTLIST', kind: 'slots', task: 'Elige el tipo y el valor de cada atributo.',
      how: '<code>&lt;!ATTLIST elemento atributo TIPO VALOR&gt;</code>. Tipos: <code>CDATA</code> (cualquier texto), una lista <code>(a|b)</code>, <code>ID</code> (único), <code>IDREF</code> (apunta a un ID). Valor: <code>#REQUIRED</code> (obligatorio), <code>#IMPLIED</code> (opcional), <code>#FIXED "x"</code> (si aparece, vale x) o un valor por defecto entre comillas.',
      hint: '«Si no se pone, vale…» es un valor por defecto entre comillas.',
      tokens: [['Tipo y valor', ['ID #REQUIRED', 'ID #IMPLIED', 'IDREF #IMPLIED', 'IDREF #REQUIRED', 'CDATA #FIXED "EUR"', 'CDATA #REQUIRED', '(pendiente|enviado) "pendiente"', '(pendiente|enviado) #REQUIRED']]],
      slots: [
        { id: 't1', txt: '«id» de «alumno»: único y obligatorio.', group: 'Tipo y valor', expect: 'ID #REQUIRED', why: 'ID para que sea único y #REQUIRED para que sea obligatorio.' },
        { id: 't2', txt: '«moneda» de «precio»: si aparece, tiene que ser EUR.', group: 'Tipo y valor', expect: 'CDATA #FIXED "EUR"', why: '#FIXED fija el valor.' },
        { id: 't3', txt: '«tutor» de «grupo»: opcional, apunta al id de un profesor.', group: 'Tipo y valor', expect: 'IDREF #IMPLIED', why: 'IDREF apunta a un ID; #IMPLIED lo hace opcional.',
          bad: { 'IDREF #REQUIRED': 'El enunciado dice opcional: #IMPLIED.' } },
        { id: 't4', txt: '«estado» de «pedido»: pendiente o enviado; si no se pone, vale pendiente.', group: 'Tipo y valor', expect: '(pendiente|enviado) "pendiente"', why: 'Lista de valores y el valor por defecto entre comillas.',
          bad: { '(pendiente|enviado) #REQUIRED': 'Si fuera #REQUIRED habría que ponerlo siempre. Aquí, si falta, vale pendiente.' } }
      ]
    }
  ],
  final: {
    h: 'El documento completo', lang: 'xml',
    code: `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE liga [
  <!ELEMENT liga (equipo+)>
  <!ELEMENT equipo (nombre, ciudad, jugador+)>
  <!ELEMENT jugador (nombre, nacionalidad)>
  <!ATTLIST jugador posicion (portero|defensa|medio|delantero) #REQUIRED>
  <!ELEMENT nombre (#PCDATA)>
  <!ELEMENT ciudad (#PCDATA)>
  <!ELEMENT nacionalidad (#PCDATA)>
]>
` + LIGA_XML,
    repaso: [
      'DOCTYPE + nombre del raíz + [ … ]. Un ELEMENT por etiqueta distinta, una sola vez.',
      'Pocos valores posibles → lista (a|b|c) con barras.',
      'Si un atributo sale en todos, #REQUIRED; si no, #IMPLIED; si tiene valor por defecto, ese valor entre comillas.'
    ]
  }
},
{
  id: 'hospital-dtd', grupo: 'dtd', tag: 'DTD · ID e IDREF',
  t: 'ID e IDREF: las citas del hospital', sub: 'Atributos que apuntan a otros elementos y qué cambios rompen la validez',
  enun: [
    'En un hospital hay **uno o más médicos**, cada uno con un id único, y una lista de citas que puede estar vacía.',
    'Cada cita tiene paciente, fecha y, a veces, unas observaciones (como mucho unas). Apunta a su médico con el atributo **medico** (obligatorio), tiene una **prioridad** normal o urgente (si no se pone, normal) y, a veces, un **especialista**, que es otro médico.'],
  dado: ['El XML (sin la DTD):', 'xml', HOSP_XML],
  steps: [
    {
      t: 'La DTD', task: 'Completa la DTD interna del hospital.', lang: 'xml',
      how: '<code>ID</code>: un identificador único en todo el XML, que empieza por letra. <code>IDREF</code>: un valor que existe como ID en otro elemento (para «apuntar» a él). <code>IDREFS</code>: varios ID separados por espacios.',
      hint: 'El atributo medico de la cita no es único: dos citas pueden ser del mismo médico.',
      code: `<!DOCTYPE hospital [
  <!ELEMENT hospital (medicos, citas)>
  <!ELEMENT medicos (medico${H('q1')})>
  <!ELEMENT medico (nombre, especialidad)>
  <!ATTLIST medico id ${H('t1')} #REQUIRED>
  <!ELEMENT citas (cita${H('q3')})>
  <!ELEMENT cita (paciente, fecha, observaciones${H('q2')})>
  <!ATTLIST cita
    medico       ${H('t2')} #REQUIRED
    prioridad    (normal|urgente) ${H('def')}
    especialista IDREF ${H('v3')}>
  <!ELEMENT nombre (#PCDATA)>
  <!ELEMENT especialidad (#PCDATA)>
  <!ELEMENT paciente (#PCDATA)>
  <!ELEMENT fecha (#PCDATA)>
  <!ELEMENT observaciones (#PCDATA)>
]>`,
      holes: {
        q1: { ok: ['+'], que: 'cuántos médicos', why: 'El enunciado dice uno o más: +.',
          bad: { '*': 'Con * podría no haber ningún médico, y el enunciado dice uno o más. Con estos datos validaría, pero no describe bien la regla.' } },
        q3: { ok: ['*'], que: 'cuántas citas', why: 'La lista de citas puede estar vacía: cero o más, *.',
          bad: { '+': 'Con + no podría haber una lista de citas vacía.' } },
        q2: { ok: ['?'], que: 'cuántas observaciones', why: 'A veces, y como mucho una: ?.',
          bad: { '*': 'Con * podría haber dos observaciones en una cita, y el enunciado dice como mucho una.', '+': 'La segunda cita no tiene observaciones, y + exige al menos una.' } },
        t1: { ok: ['ID'], que: 'el tipo del id del médico', why: 'Es un identificador único: ID.',
          bad: { 'CDATA': 'CDATA deja repetir el mismo id en dos médicos y entonces las citas no sabrían a quién apuntan.', 'IDREF': 'IDREF apunta a otro ID; el id del médico es el ID al que apuntan los demás.' } },
        t2: { ok: ['IDREF'], que: 'el tipo de medico en la cita', why: 'Apunta al id de un médico: IDREF.',
          bad: { 'ID': 'Si fuera ID tendría que ser único, y m1 ya es el id de un médico.', 'CDATA': 'Con CDATA validaría, pero no se comprobaría que ese médico existe. IDREF obliga a que apunte a un id de verdad.', 'IDREFS': 'IDREFS es para varios médicos separados por espacios. Cada cita tiene un solo médico.' } },
        def: { ok: ['"normal"'], que: 'el valor de la prioridad', why: 'Si no se pone, vale normal: valor por defecto entre comillas.',
          bad: { '#REQUIRED': 'La segunda cita no lleva prioridad: no puede ser obligatoria.', '#IMPLIED': 'Validaría, pero el enunciado dice que si no se pone vale normal: eso es un valor por defecto.' } },
        v3: { ok: ['#IMPLIED'], que: 'si el especialista es obligatorio', why: 'A veces: es opcional, #IMPLIED.',
          bad: { '#REQUIRED': 'La segunda cita no tiene especialista: no puede ser obligatorio.' } }
      },
      extra: [
        ['*', 'Cero o más.'],
        ['CDATA', 'Cualquier texto.'],
        ['IDREFS', 'Varios ID.'],
        ['#REQUIRED', 'Obligatorio.'],
        ['+', 'Uno o más.']
      ]
    },
    {
      t: '¿Sigue siendo válido?', task: 'Separa los cambios que mantienen el XML válido de los que lo rompen.',
      how: 'Cada cambio se hace sobre el XML de arriba y solo ese cambio. Repasa la DTD que acabas de completar: cuantificadores, orden de la coma, atributos #REQUIRED, ID únicos y que empiezan por letra, IDREF que existen.',
      hint: 'Cuatro cambios lo dejan válido.',
      layout: 'dos',
      items: [
        ['prioridad="alta" en una cita', 'alta no está en la lista (normal|urgente).'],
        ['especialista="m9"', 'Un IDREF tiene que apuntar a un ID que exista, y no hay m9.'],
        ['Dos médicos con id="m1"', 'Un ID no se puede repetir.'],
        ['<medico id="1">', 'Un ID no puede empezar por número.'],
        ['Una cita sin el atributo medico', 'medico es #REQUIRED.'],
        ['<fecha> antes que <paciente>', 'La coma obliga a paciente, fecha y observaciones en ese orden.'],
        ['Dos <observaciones> en una cita', '? permite como mucho una.'],
        ['<medicos></medicos> vacío', 'medico+ exige al menos un médico.'],
        ['Una etiqueta <telefono> nueva en un médico', 'No está declarada en la DTD.'],
        ['<citas></citas> vacío', 'cita* permite cero citas: sigue siendo válido.'],
        ['Quitar las observaciones de la primera cita', 'Son opcionales (?): sigue siendo válido.'],
        ['especialista="m1" en la segunda cita', 'm1 existe como ID: sigue siendo válido.'],
        ['prioridad="normal" en la segunda cita', 'normal está en la lista: sigue siendo válido.']
      ],
      zones: [
        { id: 'si', label: 'Sigue siendo válido', cls: 'si', expect: ['<citas></citas> vacío', 'Quitar las observaciones de la primera cita', 'especialista="m1" en la segunda cita', 'prioridad="normal" en la segunda cita'] },
        { id: 'no', label: 'Deja de ser válido', cls: 'no', expect: ['prioridad="alta" en una cita', 'especialista="m9"', 'Dos médicos con id="m1"', '<medico id="1">', 'Una cita sin el atributo medico', '<fecha> antes que <paciente>', 'Dos <observaciones> en una cita', '<medicos></medicos> vacío', 'Una etiqueta <telefono> nueva en un médico'] }
      ]
    }
  ],
  final: {
    h: 'La DTD del hospital', lang: 'xml',
    code: `<!DOCTYPE hospital [
  <!ELEMENT hospital (medicos, citas)>
  <!ELEMENT medicos (medico+)>
  <!ELEMENT medico (nombre, especialidad)>
  <!ATTLIST medico id ID #REQUIRED>
  <!ELEMENT citas (cita*)>
  <!ELEMENT cita (paciente, fecha, observaciones?)>
  <!ATTLIST cita
    medico       IDREF #REQUIRED
    prioridad    (normal|urgente) "normal"
    especialista IDREF #IMPLIED>
  <!ELEMENT nombre (#PCDATA)>
  <!ELEMENT especialidad (#PCDATA)>
  <!ELEMENT paciente (#PCDATA)>
  <!ELEMENT fecha (#PCDATA)>
  <!ELEMENT observaciones (#PCDATA)>
]>`,
    repaso: [
      'ID: único y empieza por letra. IDREF: apunta a un ID que existe. IDREFS: varios, separados por espacios.',
      'Valor por defecto entre comillas: si el atributo falta, vale eso.',
      'Para ver si un cambio rompe la validez, busca qué regla de la DTD toca.'
    ]
  }
},
/* =====================================================================
   UT3 · XPath (hospital.xml)
   ===================================================================== */
{
  id: 'rutas', grupo: 'xpath', tag: 'XPath · ejercicio 1', top: 1, xmlKey: 'hospital', xmlOpen: 1,
  t: 'Rutas y condiciones', sub: '//, la @ de los atributos y las condiciones entre corchetes',
  enun: [
    'El examen de UT3 usa un solo XML para todo. El ejercicio 1 pide cinco expresiones XPath (0,4 cada una).',
    'Construye cada expresión con las piezas. Se ejecuta de verdad: debajo ves lo que devuelve con hospital.xml, y para darla por buena también se prueba con otro hospital que no ves.'],
  steps: [
    {
      t: 'Una ruta', task: 'Los nombres de todos los pacientes.', lang: 'xpath', run: 'xpath', xml: 'hospital',
      how: '<code>/</code> al principio empieza en la raíz del documento y va paso a paso: <code>/hospital/pacientes/paciente</code>. <code>//</code> busca a cualquier profundidad: <code>//paciente</code> encuentra todos los elementos paciente, estén donde estén.',
      hint: 'El raíz es hospital, no paciente.',
      code: `${H('r')}/nombre`,
      holes: {
        r: { ok: ['//paciente', '/hospital/pacientes/paciente'], que: 'el camino hasta cada paciente', why: '//paciente los encuentra todos. La ruta completa /hospital/pacientes/paciente también vale.',
          bad: { '/paciente': 'Una / al principio exige que paciente sea el raíz, y el raíz es hospital.', '//pacientes': 'pacientes es la lista: sus hijos son paciente, no nombre.', 'paciente': 'Sin / delante se busca desde el documento, que no tiene un hijo paciente.' } }
      },
      extra: [['/hospital/pacientes/paciente', 'La ruta completa.'], ['/paciente', 'paciente no es el raíz.'], ['//pacientes', 'Es la lista, no cada paciente.'], ['paciente', 'Ruta relativa sin contexto.']]
    },
    {
      t: 'Un atributo', task: 'El nombre del hospital (es un atributo del elemento raíz).', lang: 'xpath', run: 'xpath', xml: 'hospital',
      how: 'Los atributos se piden con <code>@</code>: <code>/hospital/@nombre</code> es el atributo nombre de hospital. Sin la @, <code>nombre</code> busca un elemento hijo.',
      hint: 'Mira la primera línea del XML: <hospital nombre="…">.',
      code: `/hospital/${H('a')}`,
      holes: {
        a: { ok: ['@nombre'], que: 'lo que se pide de hospital', why: 'nombre es un atributo de hospital: @nombre.',
          bad: { 'nombre': 'Sin @ busca un elemento hijo <nombre> dentro de hospital, y no lo hay.', 'pacientes': 'Eso es la lista de pacientes, no el nombre del hospital.', '[@nombre]': 'Los corchetes son para condiciones y van pegados a un paso, no solos.' } }
      },
      extra: [['nombre', 'Busca un elemento, no el atributo.'], ['pacientes', 'Es la lista.'], ['[@nombre]', 'Condición sin paso.']]
    },
    {
      t: 'Una condición', task: 'Los pacientes de más de 40 años.', lang: 'xpath', run: 'xpath', xml: 'hospital',
      how: 'Una condición va entre <b>corchetes</b> detrás del paso al que se aplica: <code>//paciente[edad&gt;40]</code> son los elementos paciente cuyo hijo edad vale más de 40.',
      hint: '«Más de 40» no incluye el 40.',
      code: `//paciente[${H('c')}]`,
      holes: {
        c: { ok: ['edad>40', 'edad > 40'], que: 'la condición', why: 'edad es un elemento hijo: sin @.',
          bad: { 'edad>=40': 'Con >= entra también quien tiene 40, y «más de 40» no lo incluye. En el otro hospital hay una paciente de 40.', '@edad>40': 'edad es un elemento, no un atributo: sobra la @.', 'edad<40': 'Eso son los de menos de 40.' } }
      },
      extra: [['edad>=40', 'Incluye el 40.'], ['@edad>40', 'edad no es un atributo.'], ['edad<40', 'Los de menos de 40.']]
    },
    {
      t: 'Condición y paso', task: 'Los nombres de los pacientes urgentes.', lang: 'xpath', run: 'xpath', xml: 'hospital',
      how: 'Primero filtras y después sigues bajando: <code>//paciente[condición]/nombre</code>. Los textos van entre <b>comillas</b>: <code>@tipo=\'urgente\'</code>.',
      hint: 'tipo es un atributo de paciente.',
      code: `//paciente[${H('c')}]/${H('f')}`,
      holes: {
        c: { ok: ["@tipo='urgente'"], que: 'la condición', why: 'tipo es un atributo y urgente un texto, entre comillas.',
          bad: { "tipo='urgente'": 'tipo es un atributo: le falta la @.', '@tipo=urgente': 'Sin comillas, urgente se toma como un elemento hijo y no como un texto.' } },
        f: { ok: ['nombre'], que: 'lo que se saca de cada paciente', why: 'Después de filtrar se baja al hijo nombre.',
          bad: { '@nombre': 'paciente no tiene un atributo nombre: nombre es un elemento hijo.' } }
      },
      extra: [["tipo='urgente'", 'Le falta la @.'], ['@tipo=urgente', 'Faltan las comillas.'], ['@nombre', 'nombre no es un atributo de paciente.']]
    },
    {
      t: 'Buscar por id', task: 'La ciudad del paciente con id p3.', lang: 'xpath', run: 'xpath', xml: 'hospital',
      how: 'Para quedarte con un elemento concreto, filtra por su identificador: <code>//paciente[@id=\'p3\']</code>. Un atributo no tiene hijos, así que la condición va entre corchetes y luego bajas a <code>ciudad</code>.',
      hint: 'id es un atributo.',
      code: `//paciente[${H('c')}]/${H('f')}`,
      holes: {
        c: { ok: ["@id='p3'"], que: 'la condición', why: 'id es un atributo y p3 un texto.',
          bad: { "id='p3'": 'id es un atributo: le falta la @.', '@id=p3': 'Sin comillas, p3 se toma como un elemento hijo.' } },
        f: { ok: ['ciudad'], que: 'lo que se saca', why: 'ciudad es un elemento hijo de paciente.',
          bad: { '@ciudad': 'ciudad es un elemento, no un atributo.' } }
      },
      extra: [["id='p3'", 'Le falta la @.'], ['@id=p3', 'Faltan las comillas.'], ['@ciudad', 'ciudad no es un atributo.']]
    }
  ],
  final: {
    xml: 'hospital',
    xpaths: [
      ['Los nombres de todos los pacientes.', '//paciente/nombre'],
      ['El nombre del hospital.', '/hospital/@nombre'],
      ['Los pacientes de más de 40 años.', '//paciente[edad>40]'],
      ['Los nombres de los pacientes urgentes.', "//paciente[@tipo='urgente']/nombre"],
      ['La ciudad del paciente con id p3.', "//paciente[@id='p3']/ciudad"]
    ],
    repaso: [
      '/ empieza en la raíz; // busca a cualquier profundidad.',
      'Atributos con @; elementos sin @. Textos entre comillas.',
      'Las condiciones van entre corchetes, pegadas al paso que filtran.'
    ]
  }
},
{
  id: 'funciones', grupo: 'xpath', tag: 'XPath · funciones', xmlKey: 'hospital',
  t: 'count, last, not y and', sub: 'Contar, la posición, el atributo que falta y dos condiciones a la vez',
  enun: [
    'Más expresiones del ejercicio 1 sobre hospital.xml, ahora con funciones: contar nodos, quedarse con el último, buscar los que no tienen un atributo y juntar dos condiciones.',
    'Igual que antes, cada expresión se ejecuta con hospital.xml y con otro hospital que no ves.'],
  steps: [
    {
      t: 'Contar', task: 'Cuántos pacientes están pendientes.', lang: 'xpath', run: 'xpath', xml: 'hospital',
      how: '<code>count(ruta)</code> devuelve cuántos nodos selecciona la ruta. Es un número, no una lista.',
      hint: 'estado es un elemento hijo de paciente.',
      code: `${H('f')}(//paciente[${H('c')}])`,
      holes: {
        f: { ok: ['count'], que: 'la función', why: 'count() cuenta nodos.',
          bad: { 'sum': 'sum() suma los valores de los nodos; el texto «pendiente» no es un número.', 'last': 'last() no lleva nada dentro de los paréntesis: es la posición del último.' } },
        c: { ok: ["estado='pendiente'"], que: 'la condición', why: 'estado es un elemento: sin @.',
          bad: { "@estado='pendiente'": 'estado es un elemento, no un atributo: sobra la @ y el resultado sería 0.' } }
      },
      extra: [['sum', 'Suma valores.'], ['last', 'No cuenta.'], ["@estado='pendiente'", 'estado no es un atributo.']]
    },
    {
      t: 'El último', task: 'El último paciente.', lang: 'xpath', run: 'xpath', xml: 'hospital',
      how: 'Un número entre corchetes es una posición, y se cuenta <b>desde 1</b>: <code>//paciente[1]</code> es el primero. <code>last()</code> es la posición del último, sea cual sea.',
      hint: 'Tiene que valer para un hospital con cualquier número de pacientes.',
      code: `//paciente[${H('p')}]`,
      holes: {
        p: { ok: ['last()'], que: 'la posición', why: 'last() es el último, haya los que haya.',
          bad: { '8': 'En este hospital el último es el 8, pero en otro con 7 pacientes ya no sería el último.', '0': 'En XPath se cuenta desde 1: [0] no es ninguno.', 'last': 'Sin paréntesis, last se toma como un elemento hijo que no existe.' } }
      },
      extra: [['8', 'Solo vale para este XML.'], ['0', 'Se cuenta desde 1.'], ['last', 'Faltan los paréntesis.']]
    },
    {
      t: 'Sin atributo', task: 'Los pacientes que no tienen el atributo tipo.', lang: 'xpath', run: 'xpath', xml: 'hospital',
      how: '<code>[@tipo]</code> se cumple si el atributo existe. Con <code>not(…)</code> le das la vuelta: <code>[not(@tipo)]</code> son los que no lo tienen.',
      hint: 'Diego no tiene tipo.',
      code: `//paciente[${H('c')}]`,
      holes: {
        c: { ok: ['not(@tipo)'], que: 'la condición', why: 'not(@tipo) se cumple cuando el atributo no existe.',
          bad: { '@tipo': 'Eso son justo los que sí lo tienen.', "@tipo=''": 'Busca los que tienen tipo vacío. Diego directamente no tiene el atributo.', 'not(tipo)': 'Sin @ mira un elemento hijo tipo, que ningún paciente tiene: saldrían todos.' } }
      },
      extra: [['@tipo', 'Los que sí lo tienen.'], ["@tipo=''", 'Tipo vacío no es lo mismo que sin tipo.'], ['not(tipo)', 'Le falta la @.']]
    },
    {
      t: 'Dos condiciones', task: 'Los nombres de los pacientes pendientes de Cardiología.', lang: 'xpath', run: 'xpath', xml: 'hospital',
      how: 'Dentro de los corchetes se juntan condiciones con <code>and</code> (las dos) y <code>or</code> (una u otra). El orden de las dos da igual.',
      hint: 'Cardiología se escribe igual que en el XML, con mayúscula y tilde.',
      code: `//paciente[${H('c1')} ${H('op')} ${H('c2')}]/nombre`,
      holes: {
        c1: { ok: ["estado='pendiente'"], set: 'c', que: 'una de las condiciones', why: 'Pendiente: estado es un elemento.' },
        c2: { ok: ["especialidad='Cardiología'"], set: 'c', que: 'la otra condición', why: 'De Cardiología, tal cual se escribe en el XML.',
          bad: { "especialidad='cardiología'": 'Los textos se comparan tal cual: en el XML Cardiología lleva mayúscula.' } },
        op: { ok: ['and'], que: 'cómo se juntan', why: 'Se tienen que cumplir las dos: and.',
          bad: { 'or': 'Con or saldrían todos los pendientes y todos los de Cardiología.', '&&': 'En XPath no existe &&: se escribe and.' } }
      },
      extra: [['or', 'Basta con una.'], ['&&', 'No es XPath.'], ["especialidad='cardiología'", 'Minúscula: no coincide.']]
    },
    {
      t: 'Empieza por', task: 'Los pacientes cuyo nombre empieza por E.', lang: 'xpath', run: 'xpath', xml: 'hospital',
      how: '<code>starts-with(texto, \'inicio\')</code> se cumple si el texto empieza así. <code>contains(texto, \'trozo\')</code> mira si lo lleva en cualquier sitio. En XPath 1.0 no hay ends-with.',
      hint: 'La letra es un texto: va entre comillas.',
      code: `//paciente[${H('f')}(nombre, ${H('l')})]`,
      holes: {
        f: { ok: ['starts-with'], que: 'la función', why: 'starts-with mira el principio del texto.',
          bad: { 'ends-with': 'ends-with no existe en XPath 1.0, que es el que se usa en el curso.' } },
        l: { ok: ["'E'"], que: 'la letra', why: 'Entre comillas, porque es un texto, y en mayúscula como en el XML.',
          bad: { 'E': 'Sin comillas, E se toma como un elemento hijo que no existe.', "'e'": 'Los nombres empiezan por mayúscula: con e minúscula no sale ninguno.' } }
      },
      extra: [['ends-with', 'No existe en XPath 1.0.'], ['E', 'Faltan las comillas.'], ["'e'", 'Minúscula.']]
    }
  ],
  final: {
    xml: 'hospital',
    xpaths: [
      ['Cuántos pacientes están pendientes.', "count(//paciente[estado='pendiente'])"],
      ['El último paciente.', '//paciente[last()]'],
      ['Los pacientes sin el atributo tipo.', '//paciente[not(@tipo)]'],
      ['Los pendientes de Cardiología.', "//paciente[estado='pendiente' and especialidad='Cardiología']/nombre"],
      ['Los que empiezan por E.', "//paciente[starts-with(nombre,'E')]"]
    ],
    repaso: [
      'count() cuenta; last() es el último; las posiciones empiezan en 1.',
      'not(@x) son los que no tienen el atributo x.',
      'and y or dentro de los corchetes. Los textos se comparan tal cual, con mayúsculas y tildes.'
    ]
  }
},
{
  id: 'cazar', grupo: 'xpath', tag: 'XPath · ejercicio 2', top: 1, xmlKey: 'hospital',
  t: 'Caza el error', sub: 'Expresiones con un fallo típico: encontrarlo y corregirlo',
  enun: [
    'El ejercicio 2 del examen da cuatro expresiones XPath con un error típico y pide corregirlas (0,5 cada una).',
    'Primero dices qué falla en cada una y después corriges dos de ellas, que se ejecutan con hospital.xml.'],
  steps: [
    {
      t: 'Qué falla', kind: 'slots', task: 'Elige el fallo de cada expresión.',
      how: 'Los errores típicos: poner <code>@</code> a un elemento o quitársela a un atributo, olvidar las comillas de un texto, contar desde 0, empezar con <code>/</code> por un elemento que no es el raíz, cambiar mayúsculas o tildes, y bajar desde un atributo.',
      hint: 'Mira el XML: tipo e id son atributos; estado, edad y especialidad son elementos.',
      tokens: [['Fallo', ['Sobra la @', 'Falta la @', 'Faltan las comillas', 'Se cuenta desde 1', 'La / del principio exige el raíz', 'Mayúscula distinta', 'Un atributo no tiene hijos']]],
      slots: [
        { id: 'x1', txt: "Los pacientes pendientes: «//paciente[@estado='pendiente']»", group: 'Fallo', expect: 'Sobra la @', why: 'estado es un elemento, no un atributo.' },
        { id: 'x2', txt: "Los pacientes urgentes: «//paciente[tipo='urgente']»", group: 'Fallo', expect: 'Falta la @', why: 'tipo es un atributo.' },
        { id: 'x3', txt: 'Los nombres de los pendientes: «//paciente[estado=pendiente]/nombre»', group: 'Fallo', expect: 'Faltan las comillas', why: 'Sin comillas, pendiente se toma como un elemento hijo.' },
        { id: 'x4', txt: 'El primer paciente: «//paciente[0]»', group: 'Fallo', expect: 'Se cuenta desde 1', why: 'El primero es [1].' },
        { id: 'x5', txt: 'Todos los pacientes: «/paciente»', group: 'Fallo', expect: 'La / del principio exige el raíz', why: 'El raíz es hospital. Vale //paciente o la ruta completa.' },
        { id: 'x6', txt: 'Los mayores de 60: «//Paciente[edad>60]»', group: 'Fallo', expect: 'Mayúscula distinta', why: 'La etiqueta es paciente, en minúscula.' },
        { id: 'x7', txt: 'El nombre del paciente p4: «//paciente/@id/nombre»', group: 'Fallo', expect: 'Un atributo no tiene hijos', why: 'La condición sobre @id va entre corchetes.' }
      ]
    },
    {
      t: 'Corrige: el paciente p4', task: 'El nombre del paciente p4. Estaba mal escrito como «//paciente/@id/nombre».', lang: 'xpath', run: 'xpath', xml: 'hospital',
      how: 'Para elegir el paciente p4 hay que filtrar con una condición sobre su atributo id, entre corchetes, y después bajar a nombre.',
      hint: 'p4 es un texto: entre comillas.',
      code: `//paciente[${H('c')}]/nombre`,
      holes: {
        c: { ok: ["@id='p4'"], que: 'la condición', why: 'Atributo con @ y el valor entre comillas.',
          bad: { "id='p4'": 'id es un atributo: falta la @.', '@id=p4': 'Faltan las comillas de p4.', "@id='P4'": 'Los valores se comparan tal cual: es p4 en minúscula.' } }
      },
      extra: [["id='p4'", 'Falta la @.'], ['@id=p4', 'Faltan las comillas.'], ["@id='P4'", 'Mayúscula distinta.']]
    },
    {
      t: 'Corrige: el primero', task: 'El primer paciente. Estaba mal escrito como «//paciente[0]».', lang: 'xpath', run: 'xpath', xml: 'hospital',
      how: 'En XPath las posiciones empiezan en 1. <code>[1]</code> es el primero y <code>[last()]</code> el último.',
      hint: 'No hay función first().',
      code: `//paciente[${H('p')}]`,
      holes: {
        p: { ok: ['1', 'position()=1'], que: 'la posición', why: 'El primero es el 1. position()=1 es lo mismo escrito largo.',
          bad: { '0': 'Es el fallo que había: [0] no selecciona nada.', 'first()': 'first() no existe en XPath.' } }
      },
      extra: [['0', 'Se cuenta desde 1.'], ['first()', 'No existe.'], ['position()=1', 'Lo mismo que [1].']]
    }
  ],
  final: {
    xml: 'hospital',
    xpaths: [
      ['Los pacientes pendientes.', "//paciente[estado='pendiente']"],
      ['Los pacientes urgentes.', "//paciente[@tipo='urgente']"],
      ['El nombre del paciente p4.', "//paciente[@id='p4']/nombre"],
      ['El primer paciente.', '//paciente[1]'],
      ['Todos los pacientes.', '//paciente']
    ],
    repaso: [
      'Antes de escribir, mira en el XML qué es atributo y qué es elemento.',
      'Textos entre comillas y tal cual: mayúsculas y tildes cuentan.',
      'Posiciones desde 1. Un atributo no tiene hijos: filtra con corchetes.'
    ]
  }
},
/* =====================================================================
   UT3 · XSLT
   ===================================================================== */
{
  id: 'pendientes', grupo: 'xslt', tag: 'XSLT · ejercicio 3', top: 1, xmlKey: 'hospital',
  t: 'Completa la hoja de pendientes', sub: 'value-of, for-each con filtro, sort numérico y choose',
  enun: [
    'Completa la hoja XSLT para que saque una tabla con los pacientes pendientes, de más edad a menos, con nombre, edad, tipo y prioridad: «Prioridad por edad» si tienen 65 años o más y «Seguimiento» si no. Arriba, el número de pendientes.',
    'Es el ejercicio 3 del examen: una hoja con huecos (en el examen son cinco, de 0,4 cada uno; aquí practicas los más típicos). La hoja se ejecuta con hospital.xml y con otro hospital que no ves.'],
  steps: [
    {
      t: 'Qué se recorre', task: 'Completa el número de pendientes, el for-each y la columna del tipo.', lang: 'xml', run: 'xslt', xml: 'hospital',
      how: '<code>xsl:for-each select="ruta"</code> repite su contenido una vez por cada nodo de la ruta; dentro, las rutas son <b>relativas</b> a ese nodo (<code>nombre</code>, <code>edad</code>, <code>@tipo</code>). <code>xsl:value-of select="…"</code> escribe un valor. El filtro va entre corchetes en el select.',
      hint: 'El número de arriba y las filas de la tabla tienen que cuadrar: usa el mismo filtro.',
      code: HOJA_PEND(H('cnt'), H('sel'), 'number', 'descending', H('tipo'), 'edad &gt;= 65'),
      holes: {
        cnt: { ok: ["count(//paciente[estado='pendiente'])"], que: 'el número de pendientes', why: 'count() con el mismo filtro que la tabla.',
          bad: { 'count(//paciente)': 'Así cuenta todos los pacientes, no solo los pendientes.', "//paciente[estado='pendiente']": 'value-of de una lista de nodos escribe solo el texto del primero, no cuántos hay.' } },
        sel: { ok: ["//paciente[estado='pendiente']", "/hospital/pacientes/paciente[estado='pendiente']"], que: 'lo que recorre el for-each', why: 'Los elementos paciente cuyo estado es pendiente. estado es un elemento: sin @.',
          bad: { "//paciente[@estado='pendiente']": 'estado es un elemento, no un atributo: la tabla saldría vacía.', '//paciente': 'Sin filtro salen también los atendidos.' } },
        tipo: { ok: ['@tipo'], que: 'la columna del tipo', why: 'tipo es un atributo de paciente: @tipo.',
          bad: { 'tipo': 'Sin @ busca un elemento hijo tipo, que no existe: la celda sale vacía.' } }
      },
      extra: [['count(//paciente)', 'Cuenta todos.'], ["//paciente[@estado='pendiente']", 'estado no es un atributo.'], ['//paciente', 'Sin filtro.'], ['tipo', 'Le falta la @.']]
    },
    {
      t: 'Orden y prioridad', task: 'Completa el orden por edad y la condición de la prioridad.', lang: 'xml', run: 'xslt', xml: 'hospital',
      how: '<code>xsl:sort</code> va justo después de abrir el for-each. Con números hace falta <code>data-type="number"</code>: si no, se ordenan como texto, letra a letra, y «9» cuenta como mayor que «73». <code>order="descending"</code> es de mayor a menor. En <code>xsl:when test</code>, el &gt; se puede escribir tal cual o como <code>&amp;gt;</code>; el &lt; siempre como <code>&amp;lt;</code>.',
      hint: '«65 años o más» incluye el 65. En el otro hospital hay una paciente pendiente de 65.',
      code: HOJA_PEND("count(//paciente[estado='pendiente'])", "//paciente[estado='pendiente']", H('dt'), H('ord'), '@tipo', H('test')),
      holes: {
        dt: { ok: ['number'], que: 'el tipo de orden', why: 'Las edades son números: data-type="number".',
          bad: { 'text': 'Como texto se compara letra a letra y «9» cuenta como mayor que «67»: el orden por edad saldría mal.' } },
        ord: { ok: ['descending'], que: 'el sentido del orden', why: 'De más edad a menos: descending.',
          bad: { 'ascending': 'ascending va de menos a más edad.' } },
        test: { ok: ['edad &gt;= 65', 'edad >= 65'], que: 'la condición de la prioridad', why: '65 o más: >=. El > se puede dejar tal cual o escribir &gt;.',
          bad: { 'edad &gt; 65': 'Con > se queda fuera quien tiene justo 65.', 'edad =&gt; 65': 'El operador es >=, con el = detrás.', '@edad &gt;= 65': 'edad es un elemento: sobra la @.' } }
      },
      extra: [['text', 'Orden de texto.'], ['ascending', 'De menos a más.'], ['edad &gt; 65', 'Deja fuera el 65.'], ['edad =&gt; 65', 'Operador mal escrito.'], ['@edad &gt;= 65', 'edad no es un atributo.']]
    }
  ],
  final: {
    h: 'La hoja completa', lang: 'xml', xslt: 'hospital',
    code: HOJA_PEND("count(//paciente[estado='pendiente'])", "//paciente[estado='pendiente']", 'number', 'descending', '@tipo', 'edad &gt;= 65'),
    repaso: [
      'Dentro del for-each, rutas relativas: nombre, edad, @tipo.',
      'Mismo filtro en el count() y en el for-each para que el número cuadre con la tabla.',
      'Números: data-type="number". En los test, < como &lt;; > tal cual o &gt;.'
    ]
  }
},
{
  id: 'notas', grupo: 'xslt', tag: 'XSLT · ejercicio 4', top: 1, xmlKey: 'instituto',
  t: 'Listado de notas de junio', sub: 'template, filtro por atributo, sort por texto y un choose de cinco casos',
  enun: [
    'Haz una hoja XSLT con una tabla de los alumnos de la convocatoria de junio, ordenados por apellidos, con id, apellidos, nombre, nota y la calificación: 9 o más SOBRESALIENTE, 7 o más NOTABLE, 6 o más BIEN, 5 o más SUFICIENTE y si no INSUFICIENTE.',
    'Es el ejercicio 4 del examen (la hoja entera), partido en dos pasos. Se ejecuta con instituto.xml y con otro instituto que no ves.'],
  steps: [
    {
      t: 'El esqueleto', task: 'Completa la plantilla, el for-each, el orden y la columna del id.', lang: 'xml', run: 'xslt', xml: 'instituto',
      how: 'Una hoja empieza por <code>xsl:template match="/"</code>: la plantilla del documento entero, donde va el HTML. <code>convocatoria</code> e <code>id</code> son <b>atributos</b> de alumno; <code>apellidos</code> es un elemento.',
      hint: 'El orden es por apellidos, que es texto: no hace falta data-type.',
      code: HOJA_NOTAS(H('m'), H('sel'), H('s'), H('id'), 'nota &gt;= 9', 'nota &gt;= 7', 'nota &gt;= 6', 'nota &gt;= 5', '<xsl:otherwise>INSUFICIENTE</xsl:otherwise>'),
      holes: {
        m: { ok: ['/'], que: 'lo que trata la plantilla', why: 'match="/" es el documento entero: así el HTML sale una sola vez.',
          bad: { 'alumno': 'Con match="alumno" el HTML se repetiría por cada alumno y el resto del texto del XML saldría suelto.' } },
        sel: { ok: ["//alumno[@convocatoria='junio']", "/instituto/alumnos/alumno[@convocatoria='junio']"], que: 'lo que recorre el for-each', why: 'Solo los de junio: convocatoria es un atributo.',
          bad: { "//alumno[convocatoria='junio']": 'convocatoria es un atributo: le falta la @ y la tabla saldría vacía.', '//alumno': 'Sin filtro saldrían también los de septiembre.' } },
        s: { ok: ['apellidos'], que: 'por qué se ordena', why: 'Por el elemento apellidos.',
          bad: { 'nombre': 'El enunciado pide ordenar por apellidos.' } },
        id: { ok: ['@id'], que: 'la columna del id', why: 'id es un atributo: @id.',
          bad: { 'id': 'Sin @ busca un elemento hijo id, que no existe: la columna saldría vacía.' } }
      },
      extra: [['alumno', 'La plantilla del HTML es la de /.'], ["//alumno[convocatoria='junio']", 'Le falta la @.'], ['//alumno', 'Sin filtro.'], ['nombre', 'Se ordena por apellidos.'], ['id', 'Le falta la @.']]
    },
    {
      t: 'La calificación', task: 'Completa las condiciones del choose en el orden correcto.', lang: 'xml', run: 'xslt', xml: 'instituto',
      how: 'En <code>xsl:choose</code> los <code>xsl:when</code> se miran <b>de arriba abajo</b> y gana el primero que se cumple. Por eso se empieza por la nota más alta: si pusieras primero «nota &gt;= 5», un 10 se quedaría en SUFICIENTE. <code>xsl:otherwise</code> recoge lo que no cumple ninguno.',
      hint: 'De la condición más exigente a la menos exigente.',
      code: HOJA_NOTAS('/', "//alumno[@convocatoria='junio']", 'apellidos', '@id', H('w1'), H('w2'), H('w3'), H('w4'), H('otro')),
      holes: {
        w1: { ok: ['nota &gt;= 9'], que: 'la condición de SOBRESALIENTE', why: '9 o más.',
          bad: { 'nota &gt; 9': 'Con > un 9 justo no sería sobresaliente.' } },
        w2: { ok: ['nota &gt;= 7'], que: 'la condición de NOTABLE', why: '7 o más (los de 9 ya se quedaron arriba).' },
        w3: { ok: ['nota &gt;= 6'], que: 'la condición de BIEN', why: '6 o más.' },
        w4: { ok: ['nota &gt;= 5'], que: 'la condición de SUFICIENTE', why: '5 o más.' },
        otro: { ok: ['<xsl:otherwise>INSUFICIENTE</xsl:otherwise>'], que: 'el último caso', why: 'otherwise recoge lo que queda: menos de 5.',
          bad: { '<xsl:else>INSUFICIENTE</xsl:else>': 'xsl:else no existe: en un choose es xsl:otherwise.', '<xsl:when>INSUFICIENTE</xsl:when>': 'Un when necesita test. Para el resto se usa otherwise.' } }
      },
      extra: [['nota &gt; 9', 'Deja fuera el 9.'], ['<xsl:else>INSUFICIENTE</xsl:else>', 'No existe.'], ['<xsl:when>INSUFICIENTE</xsl:when>', 'Le falta el test.']]
    }
  ],
  final: {
    h: 'La hoja completa', lang: 'xml', xslt: 'instituto',
    code: HOJA_NOTAS('/', "//alumno[@convocatoria='junio']", 'apellidos', '@id', 'nota &gt;= 9', 'nota &gt;= 7', 'nota &gt;= 6', 'nota &gt;= 5', '<xsl:otherwise>INSUFICIENTE</xsl:otherwise>'),
    repaso: [
      'match="/" para la plantilla con el HTML; dentro, for-each con su filtro y el sort justo después.',
      'Atributos con @ (convocatoria, id); elementos sin @ (apellidos, nota).',
      'En choose gana el primer when que se cumple: de la nota más alta a la más baja, y otherwise al final.'
    ]
  }
}
  ]
};
})();
