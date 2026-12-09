// Preguntas de recuerdo del resumen PDF. Fuente: UT1_T02_Resumen_examen_UT1-UT2.pdf y UT3_T05_Resumen_examen_UT3.pdf
RECUERDO['LND/ut1-2/0'] = [
  { p: '¿En qué se diferencian XML y HTML?', r: 'XML guarda e intercambia datos, con etiquetas que inventas, estricto y sensible a mayúsculas. HTML muestra páginas, con etiquetas fijas, y es permisivo.' },
  { p: '¿Qué diferencia hay entre un XML bien formado y uno válido?', r: 'Bien formado cumple la sintaxis de XML. Válido está bien formado y además cumple su DTD. Todo válido está bien formado, pero no al revés.' },
  { p: 'Nombra las reglas básicas de un XML bien formado.', r: 'Un solo raíz, toda etiqueta cerrada, sin cruzar etiquetas, apertura y cierre iguales (mayúsculas incluidas), atributos entre comillas y declaración en la primera línea.' },
  { p: '¿Cómo escribes dentro de un texto los símbolos &, <, >, " y \'?', r: '`&amp;`, `&lt;`, `&gt;`, `&quot;` y `&apos;`. Los que fallan siempre son & y <: nunca pueden ir solos.' },
  { p: '¿Cómo se escribe un bloque CDATA y para qué sirve?', r: '`<![CDATA[ if (a < b && c) ]]>`. Todo lo de dentro se toma como texto sin escapar nada; lo único que no puede contener es `]]>`.' },
  { p: '¿Qué reglas cumple un comentario en XML?', r: '`<!-- texto -->`. No puede ir antes de `<?xml`, ni dentro de una etiqueta, ni llevar `--` dentro.' },
  { p: '¿Cuándo usas elemento y cuándo atributo? ¿Y si dudas?', r: 'Elemento si el dato tiene partes, es largo o puede repetirse. Atributo si es corto y describe (id, tipo, unidad). En caso de duda, elemento.' },
  { p: 'En una DTD, ¿qué significan `?`, `+` y `*` tras un elemento, y qué una coma y una barra?', r: '`?` 0 o 1, `+` 1 o más, `*` 0 o más; sin nada, exactamente 1. La coma exige todos y en orden; la barra, uno u otro.' },
  { p: 'En un ATTLIST, ¿qué diferencia hay entre ID e IDREF y entre #REQUIRED, #IMPLIED y #FIXED?', r: 'ID es un valor único que no empieza por número; IDREF apunta a un ID existente. #REQUIRED obligatorio, #IMPLIED opcional, #FIXED si aparece debe valer ese valor.' },
  { p: '¿Cómo se enlaza una DTD externa a un XML cuyo raíz es tienda?', r: '`<!DOCTYPE tienda SYSTEM "tienda.dtd">`, después de `<?xml ...?>` y antes del raíz. El nombre tras DOCTYPE debe ser el del elemento raíz.' }
];
RECUERDO['LND/ut3/0'] = [
  { p: '¿Qué responde XPath y qué responde XSLT?', r: 'XPath responde «¿qué datos?»: selecciona nodos de un XML. XSLT responde «¿qué documento hago con ellos?»: transforma el XML en otro documento sin modificarlo.' },
  { p: 'En XPath, ¿qué diferencia hay entre `/` y `//` al principio de una ruta?', r: '`/` empieza desde la raíz (ruta absoluta). `//` busca en cualquier nivel. Por eso `/paciente` falla si no es el raíz y `//paciente` sí funciona.' },
  { p: '¿Desde qué número se cuenta la posición en XPath?', r: 'Desde 1. `//paciente[1]` es el primero y `[last()]` el último. `//paciente[0]` es un error típico.' },
  { p: '¿Cómo filtras por un atributo y cómo por un elemento hijo?', r: 'Atributo con @: `//paciente[@tipo=\'urgente\']`. Elemento sin @: `//paciente[estado=\'pendiente\']`. Con @ en un elemento no devuelve nada.' },
  { p: '¿Cómo cuentas cuántos pacientes están pendientes?', r: '`count(//paciente[estado=\'pendiente\'])`.' },
  { p: '¿Qué hacen `..` y `.` en una ruta XPath?', r: '`..` es el padre y `.` es el nodo actual. Ejemplo: `//nombre[.=\'Ana\']/../ciudad` da la ciudad del paciente que se llama Ana.' },
  { p: '¿Cómo se enlaza una hoja XSLT desde el XML?', r: 'Con `<?xml-stylesheet href="informe.xsl" type="text/xsl"?>`, entre la declaración y el elemento raíz.' },
  { p: '¿Cómo escribes en XSLT la condición «edad menor de 18»? ¿Por qué?', r: '`test="edad &lt; 18"`. La hoja es XML y un `<` suelto la deja mal formada. El `>` puede ir tal cual o como `&gt;`.' },
  { p: '¿Dónde va xsl:sort y qué pasa si ordenas números sin data-type?', r: 'Como primer hijo del for-each. Sin `data-type="number"` ordena como texto y «9» sale después de «73».' },
  { p: 'Dentro de un for-each, ¿qué ruta usas para el nombre? ¿Y si pones la ruta absoluta?', r: 'Ruta relativa: `nombre`. Con la ruta absoluta (`/hospital/pacientes/paciente/nombre`) sale siempre el primer paciente en todas las filas.' }
];
