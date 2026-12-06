/* TutorPRO: ejercicios guiados de Programación (1.º DAM), sacados de los exámenes reales de UT1, UT2 y UT3
   que hay en los creadores (CE.REAL de creadorExamenU1, U2 y U3). Formato: ver comun/tutor.js. */
window.TUTOR = {
  store: 'tutorpro.v1',
  temaKey: 'tutorpro.tema',
  eyebrow: 'Programación · UT1, UT2 y UT3',
  intro: 'Son las preguntas de los exámenes reales, partidas en pasos cortos. Arrastra cada pieza a su hueco (o tócala y luego toca el hueco), pulsa «Comprobar» y te explico lo que esté mal para que lo corrijas y sigas.',
  grupos: [
    ['teo', 'Teoría', 'La pregunta del teorema de la programación estructurada y el GOTO, que ha caído en los tres exámenes.'],
    ['u1', 'UT1 · Pseudocódigo y diagramas de flujo', 'Bucles MIENTRAS, HACER … HASTA QUE y PARA, acumuladores y el centinela.'],
    ['u2', 'UT2 · Java: bucles, funciones y texto', 'Las preguntas de programar del examen de UT2 y la de leer código.'],
    ['u3', 'UT3 · Matrices, arrays y texto', 'Las preguntas de programar del tercer examen: matrices, la burbuja y el cifrado.']
  ],
  ejercicios: [
/* =====================================================================
   TEORÍA
   ===================================================================== */
{
  id: 'teorema', grupo: 'teo', tag: 'Teoría · 1 punto', top: 1,
  t: 'El teorema y el GOTO', sub: 'Las tres estructuras de control y por qué se desaconseja el GOTO',
  enun: [
    'a) Enuncia y explica el teorema de la programación estructurada (de Böhm y Jacopini) y di cuáles son sus tres estructuras de control.',
    'b) Justifica por qué se desaconseja la instrucción de salto incondicional GOTO.',
    'En el examen se contesta por escrito. Aquí vas a preparar las ideas que tiene que llevar tu respuesta.'],
  steps: [
    {
      t: 'Las tres estructuras', task: 'Arrastra cada instrucción a la estructura de control a la que pertenece.',
      how: '<b>El teorema</b> dice que cualquier algoritmo se puede escribir con solo tres estructuras, cada una con una entrada y una salida: <b>secuencial</b> (una instrucción detrás de otra), <b>alternativa</b> (según una condición se hace una cosa u otra) y <b>repetitiva</b> (un bloque se repite).',
      hint: 'Pregúntate qué hace cada una: ¿solo sigue el orden?, ¿elige un camino?, ¿vuelve atrás y repite?',
      layout: 'tres',
      items: [
        ['LEER nota y después MOSTRAR nota', 'Se ejecuta una instrucción detrás de otra, sin elegir ni repetir: secuencial.'],
        ['x ← x + 1', 'Una asignación suelta se ejecuta una vez y se pasa a la siguiente: forma parte de la secuencia.'],
        ['SI … ENTONCES … SI NO', 'Según la condición se hace un bloque u otro: alternativa doble.'],
        ['EVALUAR (switch en Java)', 'Elige un bloque según el valor de una variable: alternativa múltiple.'],
        ['if sin else', 'Si se cumple se hace el bloque; si no, nada: alternativa simple.'],
        ['MIENTRAS … HACER (while)', 'Repite mientras se cumple la condición: repetitiva.'],
        ['HACER … HASTA QUE (do-while)', 'Repite y comprueba al final: también es la estructura repetitiva.'],
        ['PARA (for)', 'Repite un número fijo de veces: es otra forma de la repetitiva, no una estructura nueva.']
      ],
      zones: [
        { id: 'sec', label: 'Secuencial', desc: 'Una detrás de otra.', expect: ['LEER nota y después MOSTRAR nota', 'x ← x + 1'] },
        { id: 'alt', label: 'Alternativa', desc: 'Elige un camino.', expect: ['SI … ENTONCES … SI NO', 'EVALUAR (switch en Java)', 'if sin else'] },
        { id: 'rep', label: 'Repetitiva', desc: 'Repite un bloque.', expect: ['MIENTRAS … HACER (while)', 'HACER … HASTA QUE (do-while)', 'PARA (for)'] }
      ],
      recap: ['Secuencial, alternativa y repetitiva: con estas tres se puede escribir cualquier programa.', 'while, do-while y for son tres formas de la misma estructura repetitiva. Si/si no, if y switch son formas de la alternativa.', 'La que más se olvida en el examen es la secuencial.']
    },
    {
      t: '¿Verdadero o falso?', kind: 'slots', task: 'Pon «Verdadero» o «Falso» a cada frase sobre el teorema.',
      how: 'En el apartado a) no basta con nombrar las estructuras: hay que enunciar el teorema («cualquier algoritmo se puede escribir con solo tres estructuras») y explicar cada una con una frase.',
      hint: 'Dos de las frases mezclan el teorema con otras cosas que también se estudian en la UT1.',
      tokens: [['Respuesta', ['Verdadero', 'Falso']]],
      slots: [
        { id: 'v1', txt: 'Cualquier algoritmo se puede escribir con solo tres estructuras: secuencial, alternativa y repetitiva.', group: 'Respuesta', expect: 'Verdadero', why: 'Es justo lo que dice el teorema.' },
        { id: 'v2', txt: 'while, do-while y for son tres estructuras distintas del teorema.', group: 'Respuesta', expect: 'Falso', why: 'Son tres formas de la misma estructura, la repetitiva.' },
        { id: 'v3', txt: 'Cada estructura tiene una sola entrada y una sola salida.', group: 'Respuesta', expect: 'Verdadero', why: 'Por eso se pueden encadenar y meter unas dentro de otras.' },
        { id: 'v4', txt: 'Entrada, proceso y salida son las tres estructuras del teorema.', group: 'Respuesta', expect: 'Falso', why: 'Esas son las partes de un programa, no las estructuras de control.' },
        { id: 'v5', txt: 'Lo demostraron Böhm y Jacopini en 1966.', group: 'Respuesta', expect: 'Verdadero', why: 'Corrado Böhm y Giuseppe Jacopini, 1966.' }
      ]
    },
    {
      t: 'Por qué no GOTO', task: 'El apartado b) pide razones. Separa las que sirven de las que no.',
      how: '<b>GOTO</b> salta sin condición a otra línea del programa. En el examen hay que <b>justificar</b> por qué se desaconseja: decir solo «está prohibido» no puntúa.',
      hint: 'Tres de las frases son falsas o no explican nada.',
      layout: 'dos',
      items: [
        ['No hace falta: todo se puede hacer con las tres estructuras', 'Lo demuestra el propio teorema: cualquier GOTO se puede cambiar por una de ellas.'],
        ['Rompe la regla de una entrada y una salida', 'Con GOTO se entra o se sale de un bloque por cualquier sitio y el programa deja de leerse de arriba abajo.'],
        ['Produce código espagueti, difícil de leer y de mantener', 'El flujo salta de un lado a otro y es muy fácil meter errores al cambiarlo.'],
        ['Impide comprobar el programa por partes', 'Con las estructuras sabes dónde empieza y acaba cada bloque y puedes revisarlos por separado.'],
        ['GOTO no existe en ningún lenguaje', 'Es falso: existe en muchos lenguajes (C, por ejemplo). Lo que dice el teorema es que no hace falta.'],
        ['Hace que el programa vaya más lento', 'No es el motivo: el problema es que el código se vuelve difícil de seguir y de mantener.'],
        ['Está prohibido y ya está', 'No es una razón. El examen pide justificarlo.']
      ],
      zones: [
        { id: 'si', label: 'Es una razón', cls: 'si', expect: ['No hace falta: todo se puede hacer con las tres estructuras', 'Rompe la regla de una entrada y una salida', 'Produce código espagueti, difícil de leer y de mantener', 'Impide comprobar el programa por partes'] },
        { id: 'no', label: 'No sirve', cls: 'no', desc: 'Es falsa o no justifica nada.', expect: ['GOTO no existe en ningún lenguaje', 'Hace que el programa vaya más lento', 'Está prohibido y ya está'] }
      ],
      recap: ['Una buena respuesta da al menos tres razones: no hace falta (lo demuestra el teorema), rompe la regla de una entrada y una salida y produce código espagueti, difícil de leer, depurar y mantener.']
    }
  ],
  final: {
    repaso: [
      '**a)** Cualquier algoritmo se puede escribir combinando solo tres estructuras, cada una con una entrada y una salida: **secuencial**, **alternativa** (if, if-else, switch) y **repetitiva** (while, do-while, for). Lo demostraron Böhm y Jacopini en 1966.',
      '**b)** GOTO salta sin condición a otra línea. Se desaconseja porque no hace falta, rompe la regla de una entrada y una salida, produce código espagueti y no deja comprobar el programa por partes.',
      'Errores que restan: olvidar la secuencial, contar while, do-while y for como tres estructuras y contestar el b) con un «está prohibido».']
  }
},
/* =====================================================================
   UT1 · PSEUDOCÓDIGO
   ===================================================================== */
{
  id: 'cuenta', grupo: 'u1', tag: 'Pseudocódigo · 2 puntos', top: 1,
  t: 'Cuenta atrás con pares e impares', sub: 'El mismo algoritmo con MIENTRAS, HACER … HASTA QUE y PARA',
  enun: [
    'Diseña un algoritmo que haga una cuenta atrás desde el 10 hasta el 0 (incluido), mostrando cada número.',
    'Mientras cuenta, tiene que acumular por separado la suma de los valores pares y la de los impares, y mostrar las dos al terminar.',
    'Requisito: hay que resolverlo con los tres bucles (MIENTRAS, HACER … HASTA QUE y PARA).'],
  steps: [
    {
      t: 'Con MIENTRAS', task: 'Completa la versión con MIENTRAS.', lang: 'pseudo',
      how: '<b>MIENTRAS</b> comprueba la condición <b>antes</b> de cada vuelta y sigue mientras se cumple (condición de permanencia). Hacen falta dos <b>acumuladores</b> que empiezan en 0: en cada vuelta, <code>x MOD 2</code> decide en cuál se suma x. Y al final de la vuelta x tiene que cambiar, o el bucle no termina.',
      hint: 'El 0 también se tiene que mostrar y sumar: piensa qué condición deja entrar al 0 pero no al -1.',
      code: `PROGRAMA CuentaAtrasMientras
ENTORNO: x, sumaPares, sumaImpares: entero
INICIO
  x ← ⟦ini⟧
  sumaPares ← 0
  sumaImpares ← 0
  MIENTRAS ⟦cond⟧ HACER
    MOSTRAR x
    SI ⟦par⟧ ENTONCES
      ⟦acu⟧
    SI NO
      sumaImpares ← sumaImpares + x
    FIN SI
    ⟦paso⟧
  FIN MIENTRAS
  MOSTRAR "Suma de los pares:", sumaPares
  MOSTRAR "Suma de los impares:", sumaImpares
FIN PROGRAMA.`,
      holes: {
        ini: { ok: ['10'], que: 'el valor inicial de x', why: 'La cuenta atrás empieza en 10.', bad: { '0': 'Si x empieza en 0, el bucle da una sola vuelta. La cuenta atrás empieza en 10.' } },
        cond: { ok: ['x ≥ 0'], que: 'la condición del MIENTRAS', why: 'Es de permanencia: sigue mientras x ≥ 0, así que el 0 también se muestra y se suma.',
          bad: { 'x > 0': 'Con x > 0 el 0 no llega a entrar, y el enunciado dice hasta el 0 incluido.', 'x < 0': 'Esa es la condición para salir. El MIENTRAS lleva la de seguir: con x < 0 no daría ninguna vuelta, porque x empieza en 10.' } },
        par: { ok: ['x MOD 2 = 0'], que: 'la condición de número par', why: 'Un número es par si el resto de dividirlo entre 2 es 0.',
          bad: { 'x MOD 2 = 1': 'x MOD 2 = 1 es la condición de impar: los impares acabarían en sumaPares.' } },
        acu: { ok: ['sumaPares ← sumaPares + x'], que: 'lo que se hace con un número par', why: 'Un acumulador suma el valor nuevo a lo que ya llevaba.',
          bad: { 'sumaPares ← x': 'Así sumaPares solo guarda el último par y pierdes lo que llevabas. Un acumulador se suma a sí mismo: sumaPares ← sumaPares + x.', 'sumaPares ← sumaPares + 1': 'Eso cuenta cuántos pares hay (es un contador). Aquí se pide sumarlos.' } },
        paso: { ok: ['x ← x - 1'], que: 'el final de cada vuelta', why: 'Es una cuenta atrás: x baja de 1 en 1 hasta que deja de cumplirse x ≥ 0.',
          bad: { 'x ← x + 1': 'x subiría (10, 11, 12…) y x ≥ 0 se cumpliría siempre: el bucle no terminaría nunca.' } }
      },
      extra: [
        ['0', 'x empieza en 10: es una cuenta atrás.'],
        ['x > 0', 'Deja fuera el 0, y el enunciado lo incluye.'],
        ['x < 0', 'Es la condición de salida, la contraria a la de seguir.'],
        ['x MOD 2 = 1', 'Esa condición busca los impares.'],
        ['sumaPares ← x', 'Pisa lo que llevaba el acumulador en vez de sumarle.'],
        ['sumaPares ← sumaPares + 1', 'Eso cuenta, no suma.'],
        ['x ← x + 1', 'En una cuenta atrás x tiene que bajar.']
      ]
    },
    {
      t: 'Con HACER … HASTA QUE', task: 'El cuerpo es el mismo. Elige la condición del final.', lang: 'pseudo',
      how: '<b>HACER … HASTA QUE</b> ejecuta el cuerpo y comprueba la condición <b>al final</b>. Su condición es <b>de salida</b>: el bucle para cuando se cumple, al revés que en el MIENTRAS. En el programa DFD esta figura se llama «Hacer-Mientras» y lleva la condición contraria (mientras x ≥ 0).',
      hint: 'El 0 se tiene que procesar. Mira qué vale x justo después de procesar el 0.',
      code: `PROGRAMA CuentaAtrasHacer
ENTORNO: x, sumaPares, sumaImpares: entero
INICIO
  x ← 10
  sumaPares ← 0
  sumaImpares ← 0
  HACER
    MOSTRAR x
    SI x MOD 2 = 0 ENTONCES
      sumaPares ← sumaPares + x
    SI NO
      sumaImpares ← sumaImpares + x
    FIN SI
    x ← x - 1
  HASTA QUE ⟦cond⟧
  MOSTRAR "Suma de los pares:", sumaPares
  MOSTRAR "Suma de los impares:", sumaImpares
FIN PROGRAMA.`,
      holes: {
        cond: { ok: ['x < 0'], que: 'la condición del HASTA QUE', why: 'Después de procesar el 0, x pasa a valer -1 y entonces se sale. Es la condición contraria a la del MIENTRAS.',
          bad: { 'x ≥ 0': 'Esa es la condición del MIENTRAS (de seguir). En un HASTA QUE es de salida: tras la primera vuelta x vale 9, x ≥ 0 se cumple y el bucle para.', 'x = 0': 'El bucle pararía en cuanto x llega a 0, antes de procesarlo: el 0 no se mostraría ni se sumaría.', 'x ≤ 0': 'Igual que con x = 0: cuando x baja a 0 se sale sin procesarlo.' } }
      },
      extra: [['x ≥ 0', 'Es la condición de seguir.'], ['x = 0', 'Sale antes de procesar el 0.'], ['x ≤ 0', 'Sale antes de procesar el 0.']]
    },
    {
      t: 'Con PARA', task: 'Completa la cabecera del PARA.', lang: 'pseudo',
      how: 'El <b>PARA</b> lleva en la cabecera el valor inicial, el final y el paso. No hace falta poner x ← 10 antes ni restar 1 dentro: lo hace el propio bucle. Para bajar se usa <b>DECREMENTANDO EN 1</b> (es lo mismo que INCREMENTANDO EN -1).',
      hint: 'De 10 a 0 hay que ir hacia abajo.',
      code: `PROGRAMA CuentaAtrasPara
ENTORNO: x, sumaPares, sumaImpares: entero
INICIO
  sumaPares ← 0
  sumaImpares ← 0
  PARA x ← ⟦desde⟧ HASTA ⟦hasta⟧ ⟦paso⟧
    MOSTRAR x
    SI x MOD 2 = 0 ENTONCES
      sumaPares ← sumaPares + x
    SI NO
      sumaImpares ← sumaImpares + x
    FIN SI
  FIN PARA
  MOSTRAR "Suma de los pares:", sumaPares
  MOSTRAR "Suma de los impares:", sumaImpares
FIN PROGRAMA.`,
      holes: {
        desde: { ok: ['10'], que: 'el valor inicial', why: 'La cuenta atrás empieza en 10.' },
        hasta: { ok: ['0'], que: 'el valor final', why: 'Llega hasta el 0, incluido.' },
        paso: { ok: ['DECREMENTANDO EN 1', 'INCREMENTANDO EN -1'], que: 'el paso', why: 'En cada vuelta x baja 1.',
          bad: { 'INCREMENTANDO EN 1': 'Subiendo de 1 en 1 nunca se llega de 10 a 0: el bucle no se ejecuta ninguna vez.' } }
      },
      extra: [['INCREMENTANDO EN 1', 'Para ir de 10 a 0 hay que bajar.'], ['INCREMENTANDO EN -1', 'Es lo mismo que DECREMENTANDO EN 1.'], ['1', 'La cuenta llega hasta el 0, no hasta el 1.']]
    },
    {
      t: 'Comprueba el resultado', kind: 'slots', task: 'Haz la traza de cabeza y elige qué sale.',
      how: 'Los tres bucles hacen lo mismo: muestran del 10 al 0 y después las dos sumas. Las sumas se muestran <b>después</b> del bucle, cuando ya están completas.',
      hint: 'Pares: 10, 8, 6, 4, 2 y 0. Impares: 9, 7, 5, 3 y 1.',
      tokens: [['Valor', ['10', '11', '20', '25', '30', '55']]],
      slots: [
        { id: 'n', txt: '¿Cuántos números muestra la cuenta atrás?', group: 'Valor', expect: '11', why: 'Del 10 al 0, ambos incluidos, son 11 números.', bad: { '10': 'Te falta uno: del 10 al 0 incluidos son 11 (el 0 cuenta).' } },
        { id: 'p', txt: 'Suma de los pares', group: 'Valor', expect: '30', why: '10 + 8 + 6 + 4 + 2 + 0 = 30.', bad: { '20': 'Revisa la suma: 10 + 8 + 6 + 4 + 2 + 0 = 30.', '25': 'Esa es la de los impares (9 + 7 + 5 + 3 + 1).', '55': 'Eso es la suma de todos, del 0 al 10. Aquí solo los pares.' } },
        { id: 'i', txt: 'Suma de los impares', group: 'Valor', expect: '25', why: '9 + 7 + 5 + 3 + 1 = 25.', bad: { '30': 'Esa es la de los pares.', '55': 'Eso es la suma de todos, del 0 al 10. Aquí solo los impares.' } }
      ]
    }
  ],
  final: {
    h: 'La solución con MIENTRAS', lang: 'pseudo',
    code: `PROGRAMA CuentaAtrasMientras
ENTORNO: x, sumaPares, sumaImpares: entero
INICIO
  x ← 10
  sumaPares ← 0
  sumaImpares ← 0
  MIENTRAS x ≥ 0 HACER
    MOSTRAR x
    SI x MOD 2 = 0 ENTONCES
      sumaPares ← sumaPares + x
    SI NO
      sumaImpares ← sumaImpares + x
    FIN SI
    x ← x - 1
  FIN MIENTRAS
  MOSTRAR "Suma de los pares:", sumaPares
  MOSTRAR "Suma de los impares:", sumaImpares
FIN PROGRAMA.`,
    sal: '10\n9\n8\n7\n6\n5\n4\n3\n2\n1\n0\nSuma de los pares: 30\nSuma de los impares: 25',
    repaso: ['MIENTRAS lleva la condición de seguir (x ≥ 0); HASTA QUE, la de salir (x < 0); PARA lleva inicio, final y paso en la cabecera.', 'Los acumuladores empiezan en 0 antes del bucle y se muestran después.', 'En el examen hay que hacer los tres bucles: con uno o dos no está completo.']
  }
},
{
  id: 'centinela', grupo: 'u1', tag: 'Pseudocódigo · 2 puntos', top: 1,
  t: 'Centinela: paridad, signo, mayor y menor', sub: 'Leer hasta el -1 sin procesarlo',
  enun: [
    'Pide números enteros uno tras otro hasta que se introduzca -1. El -1 no se procesa.',
    'Para cada número muestra un mensaje que diga a la vez si es par o impar y si es positivo, negativo o cero (por ejemplo «Es par y positivo»).',
    'Al terminar, muestra el mayor y el menor de los números introducidos. Puedes suponer que el primero no es -1.'],
  steps: [
    {
      t: 'Lectura adelantada', task: 'Coloca las lecturas, la condición y el arranque del mayor y del menor.', lang: 'pseudo',
      how: '<b>Patrón del centinela:</b> se lee un número <b>antes</b> del bucle y otro <b>al final</b> de cada vuelta. Así, cuando llega el -1, la condición lo para antes de procesarlo. El mayor y el menor empiezan con el <b>primer número leído</b>: si empezaran en 0, el mayor fallaría con datos todos negativos y el menor con datos todos positivos.',
      hint: 'Hay dos piezas iguales: «LEER número» va en dos sitios.',
      code: `PROGRAMA ParidadYSigno
ENTORNO: número, mayor, menor: entero
  paridad, signo: cadena
INICIO
  MOSTRAR "Introduce un número (-1 para terminar):"
  ⟦l1⟧
  mayor ← ⟦m1⟧
  menor ← ⟦m2⟧
  MIENTRAS ⟦cond⟧ HACER
    // paridad y signo: en el paso 2
    SI ⟦cmp⟧ ENTONCES
      mayor ← número
    FIN SI
    SI número < menor ENTONCES
      menor ← número
    FIN SI
    MOSTRAR "Introduce un número (-1 para terminar):"
    ⟦l2⟧
  FIN MIENTRAS
  MOSTRAR "Mayor:", mayor
  MOSTRAR "Menor:", menor
FIN PROGRAMA.`,
      holes: {
        l1: { ok: ['LEER número'], que: 'la lectura de antes del bucle', why: 'La primera lectura va antes: la condición necesita un número para empezar.' },
        m1: { ok: ['número'], que: 'el valor inicial del mayor', why: 'El mayor empieza siendo el primer número leído.', bad: { '0': 'Si todos los números son negativos (-4, -6, -2), el mayor saldría 0, un número que nadie ha escrito.' } },
        m2: { ok: ['número'], que: 'el valor inicial del menor', why: 'El menor también empieza con el primer número.', bad: { '0': 'Si todos son positivos (5, 3, 9), el menor saldría 0, que no se ha introducido.' } },
        cond: { ok: ['número ≠ -1'], que: 'la condición del MIENTRAS', why: 'Se sigue mientras el número no sea el centinela.', bad: { 'número = -1': 'Así el bucle solo entraría con el -1, justo al revés. MIENTRAS lleva la condición para seguir.', 'número > 0': 'El 0 y los negativos son datos válidos: el bucle pararía con ellos. Solo el -1 termina.' } },
        cmp: { ok: ['número > mayor'], que: 'la condición para cambiar el mayor', why: 'Si el número nuevo supera al mayor que llevas, pasa a ser el mayor.', bad: { 'número < mayor': 'Así guardarías en mayor cualquier número más pequeño: acabaría siendo el menor.' } },
        l2: { ok: ['LEER número'], que: 'la lectura del final de la vuelta', why: 'Se lee el siguiente al final, justo antes de volver a la condición: si es -1, el bucle para sin procesarlo.' }
      },
      extra: [['0', 'Un 0 de arranque falla si los datos son todos negativos o todos positivos.'], ['número = -1', 'Es la condición de parar, no la de seguir.'], ['número > 0', 'Pararía con el 0 o con un negativo, que son datos válidos.'], ['número < mayor', 'Compara al revés.']]
    },
    {
      t: 'Paridad y signo', task: 'Dentro de la vuelta, decide la paridad y el signo del número.', lang: 'pseudo',
      how: 'Son <b>dos decisiones independientes</b> en la misma vuelta: primero la paridad y después el signo. El signo tiene tres casos, así que se anidan dos SI: positivo, negativo y, si no es ninguno de los dos, cero.',
      hint: 'El cero no es positivo: tiene su propio caso.',
      code: `    SI ⟦par⟧ ENTONCES
      paridad ← "par"
    SI NO
      paridad ← "impar"
    FIN SI
    SI ⟦pos⟧ ENTONCES
      signo ← "positivo"
    SI NO
      SI ⟦neg⟧ ENTONCES
        signo ← "negativo"
      SI NO
        signo ← "cero"
      FIN SI
    FIN SI
    MOSTRAR "Es ", paridad, " y ", signo`,
      holes: {
        par: { ok: ['número MOD 2 = 0'], que: 'la condición de par', why: 'Resto 0 al dividir entre 2: par. Vale también para los negativos (-4 MOD 2 = 0).',
          bad: { 'número MOD 2 = 1': 'Eso busca los impares, y además falla con los negativos: -3 MOD 2 da -1, no 1.' } },
        pos: { ok: ['número > 0'], que: 'la condición de positivo', why: 'Positivo es mayor que 0.', bad: { 'número ≥ 0': 'Con ≥ el 0 saldría «positivo», y el cero tiene su propio caso.' } },
        neg: { ok: ['número < 0'], que: 'la condición de negativo', why: 'Si no es positivo y es menor que 0, es negativo. Lo que queda es el cero.' }
      },
      extra: [['número MOD 2 = 1', 'Busca impares y falla con los negativos.'], ['número ≥ 0', 'Mete el 0 entre los positivos.'], ['número = 0', 'Esa es la condición de cero, que aquí es el último caso, el SI NO.']]
    },
    {
      t: 'Traza', kind: 'slots', task: 'Introduces 4, -3, 0, 7 y -1. Elige lo que muestra el programa.',
      how: 'Sigue el programa vuelta a vuelta: cada número da un mensaje, el -1 para el bucle sin procesarse y al final salen el mayor y el menor.',
      hint: 'El -1 no cuenta para nada: es el centinela.',
      tokens: [['Mensaje', ['Es par y positivo', 'Es impar y negativo', 'Es par y cero', 'Es impar y positivo', 'Es par y negativo']], ['Número', ['7', '4', '0', '-1', '-3']]],
      slots: [
        { id: 'a', txt: 'Con el 4', group: 'Mensaje', expect: 'Es par y positivo', why: '4 MOD 2 = 0 y 4 > 0.' },
        { id: 'b', txt: 'Con el -3', group: 'Mensaje', expect: 'Es impar y negativo', why: 'El resto no es 0 y -3 < 0.', bad: { 'Es par y negativo': '-3 no es par: el resto de dividirlo entre 2 no es 0.' } },
        { id: 'c', txt: 'Con el 0', group: 'Mensaje', expect: 'Es par y cero', why: '0 MOD 2 = 0 (el cero es par) y no es ni mayor ni menor que 0.', bad: { 'Es par y positivo': 'El 0 no cumple número > 0: va al último caso, «cero».' } },
        { id: 'd', txt: 'El mayor que se muestra al final', group: 'Número', expect: '7', why: 'De 4, -3, 0 y 7, el mayor es 7.' },
        { id: 'e', txt: 'El menor que se muestra al final', group: 'Número', expect: '-3', why: 'El -1 no se procesa, así que el menor es -3.', bad: { '-1': 'El -1 es el centinela: no llega a procesarse y no cuenta para el menor.', '0': 'El -3 es más pequeño que el 0.' } }
      ]
    }
  ],
  final: {
    h: 'El algoritmo completo', lang: 'pseudo',
    code: `PROGRAMA ParidadYSigno
ENTORNO: número, mayor, menor: entero
  paridad, signo: cadena
INICIO
  MOSTRAR "Introduce un número (-1 para terminar):"
  LEER número
  mayor ← número
  menor ← número
  MIENTRAS número ≠ -1 HACER
    SI número MOD 2 = 0 ENTONCES
      paridad ← "par"
    SI NO
      paridad ← "impar"
    FIN SI
    SI número > 0 ENTONCES
      signo ← "positivo"
    SI NO
      SI número < 0 ENTONCES
        signo ← "negativo"
      SI NO
        signo ← "cero"
      FIN SI
    FIN SI
    MOSTRAR "Es ", paridad, " y ", signo
    SI número > mayor ENTONCES
      mayor ← número
    FIN SI
    SI número < menor ENTONCES
      menor ← número
    FIN SI
    MOSTRAR "Introduce un número (-1 para terminar):"
    LEER número
  FIN MIENTRAS
  MOSTRAR "Mayor:", mayor
  MOSTRAR "Menor:", menor
FIN PROGRAMA.`,
    salH: 'Lo que muestra con 4, -3, 0, 7 y -1 (sin los mensajes de pedir)',
    sal: 'Es par y positivo\nEs impar y negativo\nEs par y cero\nEs impar y positivo\nMayor: 7\nMenor: -3',
    repaso: ['Lectura adelantada: un LEER antes del bucle y otro al final de cada vuelta. Así el centinela no se procesa.', 'El mayor y el menor empiezan con el primer número leído, nunca con 0.', 'Paridad y signo son dos SI separados; el signo necesita uno anidado para el cero.']
  }
},
/* =====================================================================
   UT2 · JAVA
   ===================================================================== */
{
  id: 'pintar2', grupo: 'u2', tag: 'Java · 2 puntos', top: 1,
  t: 'pintarValores: cuadrado hueco y triángulo', sub: 'switch con un enum y dos bucles anidados',
  enun: [
    'Existe un enum `Forma` con `CUADRADO` y `TRIANGULO` (lo da el enunciado, no se escribe).',
    'Crea la función `pintarValores(Forma forma, int n)`: si la forma es CUADRADO, dibuja con * el **borde** de un cuadrado de n por n; si es TRIANGULO, dibuja * en la primera fila, ** en la segunda, y así hasta n filas.'],
  dado: ['Te dan:', 'java', 'enum Forma { CUADRADO, TRIANGULO }'],
  steps: [
    {
      t: 'El switch', task: 'Monta el switch que elige la figura.', lang: 'java',
      how: 'Con un <b>switch</b> sobre el enum, cada <code>case</code> lleva solo el nombre de la constante (<code>case CUADRADO:</code>) y <b>sin comillas</b>: no es un texto. Cada caso acaba con <code>break</code>.',
      hint: 'Lo que decide la figura es el parámetro forma, no n.',
      code: `public static void pintarValores(Forma forma, int n) {
    ⟦sw⟧ {
        ⟦c1⟧
            // dibuja el cuadrado (paso 2)
            ⟦b1⟧
        case TRIANGULO:
            // dibuja el triángulo (paso 3)
            break;
    }
}`,
      holes: {
        sw: { ok: ['switch (forma)'], que: 'la cabecera del switch', why: 'Se elige según el parámetro forma.', bad: { 'switch (n)': 'n es el tamaño de la figura. Lo que decide si es cuadrado o triángulo es forma.' } },
        c1: { ok: ['case CUADRADO:'], que: 'el primer case', why: 'En un switch sobre un enum se pone solo el nombre de la constante.', bad: { 'case "CUADRADO":': 'Un enum no es un String: con comillas no compila. Va sin comillas: case CUADRADO:' } },
        b1: { ok: ['break;'], que: 'el final del caso CUADRADO', why: 'Sin break, al terminar el cuadrado seguiría por el case TRIANGULO y dibujaría también el triángulo.', bad: { 'continue;': 'continue no sirve para salir de un switch (y aquí ni siquiera hay bucle alrededor: no compila). Se sale con break.' } }
      },
      extra: [['switch (n)', 'n es el tamaño, no la forma.'], ['case "CUADRADO":', 'Las constantes de un enum no llevan comillas.'], ['continue;', 'Para salir de un case se usa break.']]
    },
    {
      t: 'El cuadrado hueco', task: 'Completa el dibujo del borde del cuadrado.', lang: 'java',
      how: 'Dos bucles anidados: el de fuera recorre las <b>filas</b> y el de dentro las <b>columnas</b>. En cada posición se decide: si está en la primera o la última fila, o en la primera o la última columna, va un <code>*</code>; si no, un <b>espacio</b> (si no imprimes nada, el borde de la derecha se pega al de la izquierda). Dentro de la fila se usa <code>print</code> y al acabarla, <code>println()</code>.',
      hint: 'Basta con que se cumpla una de las cuatro condiciones del borde: ¿&& o ||?',
      code: `for (int fila = 1; fila <= n; fila++) {
    for (int col = 1; ⟦lim⟧; col++) {
        if (⟦borde⟧) {
            ⟦ast⟧
        } else {
            ⟦esp⟧
        }
    }
    ⟦salto⟧
}`,
      holes: {
        lim: { ok: ['col <= n'], que: 'el límite de las columnas', why: 'Un cuadrado tiene n columnas en todas las filas.', bad: { 'col <= fila': 'Ese límite es el del triángulo: cada fila tendría tantas columnas como su número.' } },
        borde: { ok: ['fila == 1 || fila == n || col == 1 || col == n'], que: 'la condición del borde', why: 'Está en el borde si está en la primera o última fila, o en la primera o última columna: basta con una.',
          bad: { 'fila == 1 && fila == n && col == 1 && col == n': 'Con && se tienen que cumplir las cuatro a la vez, y eso no pasa nunca (salvo con n = 1): no saldría ningún asterisco.' } },
        ast: { ok: ['System.out.print("*");'], que: 'lo que se escribe en el borde', why: 'Un asterisco sin saltar de línea.', bad: { 'System.out.println("*");': 'println salta de línea después de cada asterisco: la figura saldría en una sola columna.' } },
        esp: { ok: ['System.out.print(" ");'], que: 'lo que se escribe dentro del cuadrado', why: 'Un espacio, para que el borde derecho quede en su sitio.', bad: { 'System.out.print("");': 'Imprimir nada pega los asteriscos de la derecha a los de la izquierda: en vez de «*  *» saldría «**».' } },
        salto: { ok: ['System.out.println();'], que: 'el final de cada fila', why: 'Al acabar las columnas de una fila se salta a la siguiente línea.' }
      },
      extra: [['col <= fila', 'Es el límite del triángulo.'], ['fila == 1 && fila == n && col == 1 && col == n', 'Con && no se cumple nunca.'], ['System.out.println("*");', 'Salta de línea tras cada asterisco.'], ['System.out.print("");', 'No escribe nada y el hueco desaparece.']]
    },
    {
      t: 'El triángulo', task: 'Completa el triángulo.', lang: 'java',
      how: 'La fila 1 tiene 1 asterisco, la fila 2 tiene 2… Cada fila tiene <b>tantos asteriscos como su número</b>, así que el bucle de dentro llega hasta <code>fila</code>.',
      hint: 'El límite del bucle de dentro depende de la fila en la que estás.',
      code: `for (int fila = 1; fila <= n; fila++) {
    for (int col = 1; ⟦lim⟧; col++) {
        System.out.print("*");
    }
    ⟦salto⟧
}`,
      holes: {
        lim: { ok: ['col <= fila'], que: 'el límite del bucle de dentro', why: 'En la fila 3 el bucle da 3 vueltas: 3 asteriscos.', bad: { 'col <= n': 'Todas las filas tendrían n asteriscos: saldría un cuadrado relleno.', 'col < fila': 'Cada fila tendría uno de menos y la primera saldría vacía.' } },
        salto: { ok: ['System.out.println();'], que: 'el final de cada fila', why: 'Salta de línea al acabar la fila.', bad: { 'System.out.println("*");': 'Escribiría un asterisco de más en cada fila. El salto va solo: println().' } }
      },
      extra: [['col <= n', 'Dibuja un cuadrado relleno.'], ['col < fila', 'Se queda corto en todas las filas.'], ['System.out.println("*");', 'Añade un asterisco de más.']]
    },
    {
      t: 'Comprueba el dibujo', kind: 'slots', task: 'Elige cómo sale cada fila.',
      how: 'Haz la traza con n = 4: en el cuadrado, las filas 1 y 4 son borde entero; en las de en medio solo las columnas 1 y 4. En el triángulo, cada fila tiene tantos asteriscos como su número.',
      hint: 'En el cuadrado de 4, la fila 2 tiene 2 espacios en medio.',
      tokens: [['Fila', ['****', '*  *', '* *', '*', '**', '***']]],
      slots: [
        { id: 'a', txt: 'pintarValores(Forma.CUADRADO, 4): la fila 1', group: 'Fila', expect: '****', why: 'La primera fila es toda borde.' },
        { id: 'b', txt: 'pintarValores(Forma.CUADRADO, 4): la fila 2', group: 'Fila', expect: '*  *', why: 'Solo las columnas 1 y 4 son borde; la 2 y la 3 llevan espacio.', bad: { '* *': 'Cuenta las columnas: son 4, así que entre los dos asteriscos hay 2 espacios.' } },
        { id: 'c', txt: 'pintarValores(Forma.TRIANGULO, 4): la fila 3', group: 'Fila', expect: '***', why: 'La fila 3 tiene 3 asteriscos.' },
        { id: 'd', txt: 'pintarValores(Forma.CUADRADO, 1): la única fila', group: 'Fila', expect: '*', why: 'Con n = 1 la única casilla es borde: sale un solo asterisco.' }
      ]
    }
  ],
  final: {
    h: 'La función completa', lang: 'java',
    code: `public static void pintarValores(Forma forma, int n) {
    switch (forma) {
        case CUADRADO:
            for (int fila = 1; fila <= n; fila++) {
                for (int col = 1; col <= n; col++) {
                    if (fila == 1 || fila == n || col == 1 || col == n) {
                        System.out.print("*");
                    } else {
                        System.out.print(" ");
                    }
                }
                System.out.println();
            }
            break;
        case TRIANGULO:
            for (int fila = 1; fila <= n; fila++) {
                for (int col = 1; col <= fila; col++) {
                    System.out.print("*");
                }
                System.out.println();
            }
            break;
    }
}`,
    salH: 'pintarValores(Forma.CUADRADO, 4) y pintarValores(Forma.TRIANGULO, 4)',
    sal: '****\n*  *\n*  *\n****\n*\n**\n***\n****',
    repaso: ['Figuras = dos bucles anidados: filas fuera, columnas dentro. Solo cambia el límite del de dentro y lo que se imprime.', 'print dentro de la fila y println() al acabarla.', 'En el switch de un enum: case CUADRADO, solo el nombre de la constante y sin comillas, y break al final de cada caso.']
  }
},
{
  id: 'ejercicio3', grupo: 'u2', tag: 'Java · 2 puntos', top: 1,
  t: 'ejercicio3: notas con centinela y array de contadores', sub: 'Lectura adelantada y el orden de los if',
  enun: [
    'Crea la función `void ejercicio3()` que pide notas enteras entre 0 y 10 (ambos incluidos) hasta el centinela -1.',
    'Usando un **array**, cuenta cuántas veces se introduce un número par, uno impar, un cero o algo fuera del límite. El 0 cuenta solo como cero. Al final muestra los cuatro contadores.'],
  steps: [
    {
      t: 'Array y lectura adelantada', task: 'Crea el array de contadores y coloca las lecturas del centinela.', lang: 'java',
      how: 'Un array de <b>4 posiciones</b> hace de cuatro contadores (0: pares, 1: impares, 2: ceros, 3: fuera). Se crea <b>antes</b> del bucle; si no, se pondría a cero en cada vuelta. <b>Lectura adelantada:</b> se lee una nota antes del <code>while</code> y otra al final de cada vuelta, para que el -1 corte el bucle sin contarse.',
      hint: 'La primera lectura declara la variable; la segunda solo le da un valor nuevo.',
      code: `public static void ejercicio3() {
    Scanner sc = new Scanner(System.in);
    // 0: pares, 1: impares, 2: ceros, 3: fuera de límite
    int[] contador = ⟦arr⟧;
    System.out.println("Introduce una nota (-1 para terminar): ");
    ⟦l1⟧
    while (⟦cond⟧) {
        // clasificar la nota (paso 2)
        System.out.println("Introduce una nota (-1 para terminar): ");
        ⟦l2⟧
    }
    System.out.println("Pares: " + contador[0]);
    System.out.println("Impares: " + contador[1]);
    System.out.println("Ceros: " + contador[2]);
    System.out.println("Fuera de limite: " + contador[3]);
}`,
      holes: {
        arr: { ok: ['new int[4]'], que: 'la creación del array', why: 'Cuatro cosas que contar, cuatro posiciones (de la 0 a la 3). Empiezan valiendo 0.', bad: { 'new int[3]': 'Hay cuatro contadores: con 3 posiciones, contador[3] daría ArrayIndexOutOfBoundsException.' } },
        l1: { ok: ['int nota = sc.nextInt();'], que: 'la lectura de antes del bucle', why: 'Aquí se declara la variable y se lee la primera nota.', bad: { 'nota = sc.nextInt();': 'Antes del bucle nota todavía no existe: hay que declararla con su tipo, int nota = sc.nextInt();' } },
        cond: { ok: ['nota != -1'], que: 'la condición del while', why: 'Se sigue mientras la nota no sea el centinela.', bad: { 'nota == -1': 'Esa es la condición para parar. El while lleva la de seguir.', 'nota > 0': 'Pararía con el primer 0, y el 0 es una nota válida que hay que contar. Solo el -1 termina.' } },
        l2: { ok: ['nota = sc.nextInt();'], que: 'la lectura del final de la vuelta', why: 'Se lee la siguiente justo antes de volver a la condición.', bad: { 'int nota = sc.nextInt();': 'nota ya está declarada: volver a poner int no compila («variable nota is already defined»). Aquí solo se vuelve a leer.' } }
      },
      extra: [['new int[3]', 'Faltaría la posición del contador de fuera de límite.'], ['nota == -1', 'Es la condición de parar.'], ['nota > 0', 'Dejaría fuera el 0, que es una nota válida.']]
    },
    {
      t: 'Clasificar la nota', task: 'Pon la condición de cada if según el contador que suma.', lang: 'java',
      how: 'Fíjate en lo que suma cada if: el primero suma en <code>contador[3]</code> (fuera), el segundo en <code>contador[2]</code> (ceros) y el tercero en <code>contador[0]</code> (pares). Lo que no cumpla ninguna, al else: impar. <b>El orden importa:</b> primero lo que está fuera de 0..10 (si no, un 12 contaría como par), después el cero (si no, contaría como par) y por último la paridad.',
      hint: '«Fuera de 0..10» es «menor que 0 o mayor que 10». El 10 sí es una nota válida.',
      code: `        if (⟦c1⟧) {
            contador[3]++;
        } else if (⟦c2⟧) {
            contador[2]++;
        } else if (⟦c3⟧) {
            contador[0]++;
        } else {
            contador[1]++;
        }`,
      holes: {
        c1: { ok: ['nota < 0 || nota > 10'], que: 'la condición de fuera de límite', why: 'Fuera es menor que 0 o mayor que 10. Va la primera para que un 12 no llegue a la pregunta de paridad.',
          bad: { 'nota < 0 && nota > 10': 'Ninguna nota es a la vez menor que 0 y mayor que 10: con && no se cumple nunca. Va ||.', 'nota < 0 || nota >= 10': 'El 10 está dentro del límite (de 0 a 10, ambos incluidos): con >= 10 lo contarías como fuera.', 'nota == 0': 'Este if suma en contador[3], el de fuera de límite: con nota == 0 los ceros contarían como fuera.', 'nota % 2 == 0': 'Este if suma en contador[3] (fuera de límite): con la paridad, todos los pares contarían como fuera.' } },
        c2: { ok: ['nota == 0'], que: 'la condición del cero', why: 'El cero va antes que la paridad: 0 % 2 también da 0 y contaría como par.',
          bad: { 'nota % 2 == 0': 'Este if suma en contador[2], el de ceros: con la paridad, contarías como ceros todos los pares.' } },
        c3: { ok: ['nota % 2 == 0'], que: 'la condición de par', why: 'Resto 0 al dividir entre 2. Lo que llega aquí ya está entre 1 y 10.',
          bad: { 'nota % 2 != 0': 'Eso pregunta si es impar, y este if suma en contador[0], el de pares. Los impares ya van al else.' } }
      },
      extra: [['nota < 0 && nota > 10', 'Con && no se cumple nunca.'], ['nota < 0 || nota >= 10', 'Deja fuera el 10, que es una nota válida.'], ['nota % 2 != 0', 'Pregunta si es impar.']]
    },
    {
      t: 'Comprueba con datos', kind: 'slots', task: 'Elige qué cuenta cada vez.',
      how: 'Primero, lo que pasaría con otro orden de los if. Después, una traza con estas notas: <code>4, 7, 0, 10, 11, -5, 3, 8, -1</code>.',
      hint: 'Pares: 4, 10 y 8. Fuera de límite: 11 y -5.',
      tokens: [['Cuenta como', ['par', 'impar', 'cero', 'fuera de límite', 'nada: no se cuenta']], ['Número', ['0', '1', '2', '3', '4']]],
      slots: [
        { id: 'o1', txt: 'Si la paridad se mirara antes que el límite, la nota 12 contaría como…', group: 'Cuenta como', expect: 'par', why: '12 % 2 == 0: entraría como par sin llegar a mirar el límite. Por eso el límite va primero.' },
        { id: 'o2', txt: 'Si la paridad se mirara antes que el cero, el 0 contaría como…', group: 'Cuenta como', expect: 'par', why: '0 % 2 == 0: el 0 entraría como par. Por eso el cero va antes.' },
        { id: 'o3', txt: 'El -1 del final cuenta como…', group: 'Cuenta como', expect: 'nada: no se cuenta', why: 'Con la lectura adelantada, el -1 corta el bucle antes de clasificarse.', bad: { 'fuera de límite': 'El -1 es el centinela: el while lo para antes de llegar a los if.' } },
        { id: 'p', txt: 'Pares al final', group: 'Número', expect: '3', why: '4, 10 y 8.' },
        { id: 'i', txt: 'Impares al final', group: 'Número', expect: '2', why: '7 y 3.' },
        { id: 'c', txt: 'Ceros al final', group: 'Número', expect: '1', why: 'Solo hay un 0.' },
        { id: 'f', txt: 'Fuera de límite al final', group: 'Número', expect: '2', why: '11 y -5. El -1 no cuenta.', bad: { '3': 'El -1 no cuenta: es el centinela. Fuera de límite solo están 11 y -5.' } }
      ]
    }
  ],
  final: {
    h: 'La función completa', lang: 'java',
    code: `public static void ejercicio3() {
    Scanner sc = new Scanner(System.in);
    // 0: pares, 1: impares, 2: ceros, 3: fuera de límite
    int[] contador = new int[4];
    System.out.println("Introduce una nota (-1 para terminar): ");
    int nota = sc.nextInt();
    while (nota != -1) {
        if (nota < 0 || nota > 10) {
            contador[3]++;
        } else if (nota == 0) {
            contador[2]++;
        } else if (nota % 2 == 0) {
            contador[0]++;
        } else {
            contador[1]++;
        }
        System.out.println("Introduce una nota (-1 para terminar): ");
        nota = sc.nextInt();
    }
    System.out.println("Pares: " + contador[0]);
    System.out.println("Impares: " + contador[1]);
    System.out.println("Ceros: " + contador[2]);
    System.out.println("Fuera de limite: " + contador[3]);
}`,
    salH: 'Lo que muestra al final con 4, 7, 0, 10, 11, -5, 3, 8 y -1',
    sal: 'Pares: 3\nImpares: 2\nCeros: 1\nFuera de limite: 2',
    repaso: ['Lectura adelantada: una lectura antes del while y otra al final de la vuelta.', 'El array de contadores se crea antes del bucle; contador[3]++ suma uno al de fuera.', 'Orden de los if: fuera de límite, cero y paridad.']
  }
},
{
  id: 'ejercicio4', grupo: 'u2', tag: 'Java · 3 puntos', top: 1,
  t: 'ejercicio4: palabras, vocales, alternar y palíndromo', sub: 'Recorrer un texto con charAt',
  enun: [
    'Crea la función `void ejercicio4(String texto)` que recibe una frase y muestra cuántas palabras tiene, cuántas vocales, la frase alternando minúsculas y mayúsculas, y si es palíndromo o no.',
    'Todo en la misma función. Sin tildes en ningún caso.'],
  steps: [
    {
      t: 'Palabras y vocales', task: 'Completa el recorrido que cuenta palabras y vocales.', lang: 'java',
      how: 'Pasar todo a minúsculas al principio simplifica el resto: las vocales se comparan solo en minúscula. Los String <b>no cambian</b>: <code>toLowerCase()</code> devuelve un texto nuevo y hay que guardarlo. <b>Palabras sin split:</b> una palabra empieza cuando aparece algo que no es espacio y no estabas dentro de una. Así cuentan bien los espacios dobles.',
      hint: 'dentroPalabra empieza en false. Cuando encuentras una letra y no estabas dentro, es una palabra nueva.',
      code: `public static void ejercicio4(String texto) {
    ⟦low⟧
    int palabras = 0;
    int vocales = 0;
    boolean dentroPalabra = false;
    for (int i = 0; ⟦lim⟧; i++) {
        char c = texto.charAt(i);
        if (c != ' ') {
            if (⟦nueva⟧) {
                palabras++;
                ⟦dentro⟧
            }
        } else {
            dentroPalabra = false;
        }
        if (⟦voc⟧) {
            vocales++;
        }
    }
    System.out.println("Palabras: " + palabras);
    System.out.println("Vocales: " + vocales);
}`,
      holes: {
        low: { ok: ['texto = texto.toLowerCase();'], que: 'la primera línea', why: 'Se guarda el texto en minúsculas para comparar solo con a, e, i, o, u.', bad: { 'texto.toLowerCase();': 'Los String no cambian: texto.toLowerCase() crea otro texto y, si no lo guardas, se pierde. Hay que asignarlo: texto = texto.toLowerCase();' } },
        lim: { ok: ['i < texto.length()'], que: 'el límite del for', why: 'Las posiciones van de 0 a length() - 1.', bad: { 'i <= texto.length()': 'La última posición es length() - 1: con <= el último charAt da StringIndexOutOfBoundsException.' } },
        nueva: { ok: ['!dentroPalabra'], que: 'la condición de palabra nueva', why: 'Hay palabra nueva cuando llega una letra y no estabas dentro de una.', bad: { 'dentroPalabra': 'Al revés: como dentroPalabra empieza en false, nunca contarías ninguna palabra. La nueva empieza cuando NO estabas dentro.' } },
        dentro: { ok: ['dentroPalabra = true;'], que: 'lo que se hace tras contar la palabra', why: 'Marcas que estás dentro para no contar las demás letras de la misma palabra.', bad: { 'dentroPalabra = false;': 'Si no marcas que estás dentro, cada letra contaría como una palabra nueva.' } },
        voc: { ok: ["c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u'"], que: 'la condición de vocal', why: 'El carácter es una de las cinco vocales: basta con que coincida con una.',
          bad: { "c == 'a' && c == 'e' && c == 'i' && c == 'o' && c == 'u'": 'Un carácter no puede ser a la vez a y e: con && no se cumple nunca. Va ||.', 'c == "a" || c == "e" || c == "i" || c == "o" || c == "u"': '"a" es un String y c es un char: no se pueden comparar con == y no compila. Los char van entre comillas simples.' } }
      },
      extra: [['texto.toLowerCase();', 'No guarda el resultado.'], ['i <= texto.length()', 'Se sale del texto en la última vuelta.'], ['dentroPalabra', 'Es la condición al revés.'], ['dentroPalabra = false;', 'No marca que estás dentro de la palabra.'], ["c == 'a' && c == 'e' && c == 'i' && c == 'o' && c == 'u'", 'Con && no se cumple nunca.'], ['c == "a" || c == "e" || c == "i" || c == "o" || c == "u"', 'Compara un char con textos: no compila.']]
    },
    {
      t: 'Alternar mayúsculas', task: 'Imprime la frase alternando minúscula y mayúscula, letra a letra.', lang: 'java',
      how: 'Se imprime carácter a carácter con <code>print</code>. Un boolean <code>mayuscula</code> dice si toca mayúscula. Solo cambia con las <b>letras</b>: los espacios se imprimen tal cual y no gastan turno. Los char no tienen métodos: se usa <code>Character.toUpperCase(c)</code>.',
      hint: 'Toca mayúscula si el interruptor está encendido y además el carácter no es un espacio.',
      code: `    boolean mayuscula = false;
    for (int i = 0; i < texto.length(); i++) {
        char c = texto.charAt(i);
        if (⟦cond⟧) {
            System.out.print(⟦up⟧);
            mayuscula = false;
        } else {
            System.out.print(c);
            if (c != ' ') {
                ⟦on⟧
            }
        }
    }
    System.out.println();`,
      holes: {
        cond: { ok: ["mayuscula && c != ' '"], que: 'la condición de imprimir en mayúscula', why: 'Toca mayúscula y es una letra.', bad: { 'mayuscula': 'Casi: si un espacio cae cuando toca mayúscula, gastaría el turno y la alternancia se correría. Hay que mirar también que no sea un espacio.' } },
        up: { ok: ['Character.toUpperCase(c)'], que: 'lo que se imprime en mayúscula', why: 'Character.toUpperCase devuelve la letra en mayúscula.', bad: { 'c.toUpperCase()': 'c es un char y los char no tienen métodos: no compila. Se usa Character.toUpperCase(c).', 'Character.toLowerCase(c)': 'El texto ya está en minúsculas: aquí toca la mayúscula.' } },
        on: { ok: ['mayuscula = true;', 'mayuscula = !mayuscula;'], que: 'lo que se hace tras una letra en minúscula', why: 'Después de una minúscula, la siguiente letra va en mayúscula.' }
      },
      extra: [['mayuscula', 'No tiene en cuenta los espacios.'], ['c.toUpperCase()', 'Un char no tiene métodos.'], ['Character.toLowerCase(c)', 'Pone minúscula, no mayúscula.'], ['mayuscula = !mayuscula;', 'Aquí mayuscula siempre vale false, así que es lo mismo que ponerla a true.']]
    },
    {
      t: 'Palíndromo', task: 'Comprueba si la frase se lee igual al revés, sin contar los espacios.', lang: 'java',
      how: 'Primero se quitan los espacios: «Anita lava la tina» tiene que salir palíndromo. Después, dos índices: <code>izq</code> empieza en la primera letra y <code>der</code> en la última; se comparan y se acercan hasta cruzarse. En cuanto una pareja no coincide, ya no es palíndromo. Los char se comparan con <code>==</code> o <code>!=</code>.',
      hint: 'La última letra está en la posición length() - 1.',
      code: `    String letras = texto.replace(" ", "");
    boolean palindromo = true;
    int izq = 0;
    int der = ⟦ini⟧;
    while (⟦cond⟧) {
        if (⟦dist⟧) {
            palindromo = false;
        }
        izq++;
        ⟦mov⟧
    }
    if (palindromo) {
        System.out.println("Es palindromo");
    } else {
        System.out.println("No es palindromo");
    }`,
      holes: {
        ini: { ok: ['letras.length() - 1'], que: 'la posición inicial de der', why: 'der empieza en la última letra.', bad: { 'letras.length()': 'La última letra está en length() - 1: con length() el primer charAt(der) se sale del texto.' } },
        cond: { ok: ['izq < der && palindromo', 'izq < der'], que: 'la condición del while', why: 'Se compara mientras los índices no se crucen; con && palindromo además se para en cuanto falla una pareja.' },
        dist: { ok: ['letras.charAt(izq) != letras.charAt(der)'], que: 'la condición de «no es palíndromo»', why: 'Si la letra de la izquierda y la de la derecha no coinciden, no es palíndromo.',
          bad: { 'letras.charAt(izq) == letras.charAt(der)': 'Así marcarías «no es palíndromo» justo cuando las letras coinciden: al revés.', '!letras.charAt(izq).equals(letras.charAt(der))': 'equals es de los objetos, como String. Los char no tienen métodos: se comparan con != y esto no compila.' } },
        mov: { ok: ['der--;'], que: 'el movimiento de der', why: 'der va desde el final hacia la izquierda.', bad: { 'der++;': 'der empieza al final: si sube, se sale del texto.' } }
      },
      extra: [['letras.length()', 'Se sale del texto.'], ['izq < der', 'También vale: compara hasta cruzarse aunque ya haya fallado una pareja.'], ['letras.charAt(izq) == letras.charAt(der)', 'Es la condición al revés.'], ['!letras.charAt(izq).equals(letras.charAt(der))', 'Los char no tienen equals.'], ['der++;', 'der tiene que bajar.']]
    },
    {
      t: 'Traza', kind: 'slots', task: 'Llamas a ejercicio4("Anita lava la tina"). Elige lo que sale.',
      how: 'Haz la traza con la frase ya en minúsculas: «anita lava la tina».',
      hint: 'Vocales: a, i, a, a, a, a, i, a.',
      tokens: [['Frase', ['aNiTa LaVa La TiNa', 'aNiTa lAvA lA tInA', 'AnItA lAvA lA tInA']], ['Valor', ['3', '4', '7', '8', 'Es palindromo', 'No es palindromo']]],
      slots: [
        { id: 'p', txt: 'Palabras', group: 'Valor', expect: '4', why: 'anita, lava, la, tina.' },
        { id: 'v', txt: 'Vocales', group: 'Valor', expect: '8', why: 'a-i-a, a-a, a, i-a: 8.', bad: { '7': 'Cuenta otra vez: anita (3), lava (2), la (1), tina (2) = 8.' } },
        { id: 'a', txt: 'La frase alternando', group: 'Frase', expect: 'aNiTa LaVa La TiNa', why: 'El interruptor solo cambia con las letras: tras cada espacio sigue la alternancia donde iba.', bad: { 'aNiTa lAvA lA tInA': 'Eso sale si la alternancia empieza de nuevo en cada palabra. Este código la sigue de una palabra a la siguiente: el interruptor solo cambia con las letras y el espacio no gasta turno.', 'AnItA lAvA lA tInA': 'mayuscula empieza en false: la primera letra va en minúscula.' } },
        { id: 'z', txt: '¿Palíndromo?', group: 'Valor', expect: 'Es palindromo', why: 'Sin espacios queda «anitalavalatina», que se lee igual al revés.', bad: { 'No es palindromo': 'Quitados los espacios, «anitalavalatina» se lee igual en los dos sentidos.' } }
      ]
    }
  ],
  final: {
    h: 'La función completa', lang: 'java',
    code: `public static void ejercicio4(String texto) {
    texto = texto.toLowerCase();
    int palabras = 0;
    int vocales = 0;
    boolean dentroPalabra = false;
    for (int i = 0; i < texto.length(); i++) {
        char c = texto.charAt(i);
        if (c != ' ') {
            if (!dentroPalabra) {
                palabras++;
                dentroPalabra = true;
            }
        } else {
            dentroPalabra = false;
        }
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
            vocales++;
        }
    }
    System.out.println("Palabras: " + palabras);
    System.out.println("Vocales: " + vocales);

    System.out.print("Alternando: ");
    boolean mayuscula = false;
    for (int i = 0; i < texto.length(); i++) {
        char c = texto.charAt(i);
        if (mayuscula && c != ' ') {
            System.out.print(Character.toUpperCase(c));
            mayuscula = false;
        } else {
            System.out.print(c);
            if (c != ' ') {
                mayuscula = true;
            }
        }
    }
    System.out.println();

    String letras = texto.replace(" ", "");
    boolean palindromo = true;
    int izq = 0;
    int der = letras.length() - 1;
    while (izq < der && palindromo) {
        if (letras.charAt(izq) != letras.charAt(der)) {
            palindromo = false;
        }
        izq++;
        der--;
    }
    if (palindromo) {
        System.out.println("Es palindromo");
    } else {
        System.out.println("No es palindromo");
    }
}`,
    salH: 'ejercicio4("Anita lava la tina")',
    sal: 'Palabras: 4\nVocales: 8\nAlternando: aNiTa LaVa La TiNa\nEs palindromo',
    repaso: ['texto = texto.toLowerCase(): sin guardar el resultado no cambia nada.', 'Los char se comparan con == y !=, van entre comillas simples y se pasan a mayúscula con Character.toUpperCase(c).', 'Palíndromo: quita los espacios y compara desde los dos extremos hacia el centro.']
  }
},
{
  id: 'quehace', grupo: 'u2', tag: 'Leer código · 2 puntos', top: 1,
  t: 'Qué hace este programa y qué error tiene', sub: 'Un switch que clasifica letras',
  enun: ['Explica qué hace la función y qué error contiene. Después, arréglala.'],
  dado: ['El código del examen:', 'java', `public static void ejercicio5() {
    Scanner sc = new Scanner(System.in);
    for (int i = 0; i < 3; i++) {
        char letra = sc.next().charAt(0);
        switch (letra) {
            case 'a':
            case 'e':
            case 'i':
            case 'o':
            case 'u':
                System.out.println("Es vocal");
                break;
            default:
                System.out.println("Es consonante");
        }
    }
}`],
  steps: [
    {
      t: 'Qué hace', kind: 'slots', task: 'Haz la traza con varias entradas.',
      how: 'Los <code>case</code> de las vocales están vacíos a propósito: comparten el mismo bloque. Todo lo que no sea una vocal minúscula cae en el <code>default</code>.',
      hint: "'A' y 'a' son caracteres distintos.",
      tokens: [['Vueltas', ['2', '3', '4']], ['Mensaje', ['Es vocal', 'Es consonante', 'No muestra nada']]],
      slots: [
        { id: 'n', txt: '¿Cuántas letras pide?', group: 'Vueltas', expect: '3', why: 'i vale 0, 1 y 2: tres vueltas.', bad: { '4': 'i empieza en 0 y sigue mientras i < 3: vale 0, 1 y 2. Son 3 vueltas.', '2': 'Con i = 0, 1 y 2 son 3 vueltas.' } },
        { id: 'e', txt: 'Si escribes e', group: 'Mensaje', expect: 'Es vocal', why: "'e' entra por su case y sigue hasta el break." },
        { id: 'm', txt: 'Si escribes m', group: 'Mensaje', expect: 'Es consonante', why: 'No es ninguna vocal: va al default.' },
        { id: 'A', txt: 'Si escribes A', group: 'Mensaje', expect: 'Es consonante', why: "La A mayúscula no coincide con ningún case: 'A' y 'a' son caracteres distintos. Es uno de los fallos.", bad: { 'Es vocal': "Los case solo tienen vocales minúsculas. 'A' no coincide con 'a' y va al default." } },
        { id: '7', txt: 'Si escribes 7', group: 'Mensaje', expect: 'Es consonante', why: 'El default se lleva todo lo que no es vocal minúscula, también números y símbolos. Es el error de lógica.', bad: { 'No muestra nada': 'El default se ejecuta con cualquier carácter que no sea vocal minúscula: el 7 sale «Es consonante».' } }
      ]
    },
    {
      t: 'Dónde está el fallo', task: 'Separa los errores de verdad de los que no lo son.',
      how: 'En una pregunta de «qué hace y qué error tiene» puntúa explicar <b>por qué</b> falla con un ejemplo concreto («si introduces 7 dice que es consonante») y cómo se arregla. Este código compila: los fallos son de lógica y de uso.',
      hint: 'Mira la traza del paso anterior: ¿qué entradas daban un mensaje falso?',
      layout: 'dos',
      items: [
        ['Un número o un símbolo sale «Es consonante»', 'Error de lógica: el default da por consonante cualquier cosa que no sea vocal minúscula.'],
        ['Una vocal en mayúscula sale «Es consonante»', 'Error de lógica: los case solo tienen vocales minúsculas.'],
        ['No avisa antes de leer: el usuario no sabe qué escribir', 'Error de uso: el programa se queda esperando sin decir nada.'],
        ['Falta un break después del default', 'No es un error: el default es el último caso y no necesita break.'],
        ['El for da 4 vueltas', 'Falso: con i = 0 e i < 3 da 3 vueltas.'],
        ['Los case vacíos hacen que «a» salga dos veces', 'No: los case sin código se juntan a propósito y comparten el mismo bloque, que acaba en break.']
      ],
      zones: [
        { id: 'si', label: 'Es un error', cls: 'no', expect: ['Un número o un símbolo sale «Es consonante»', 'Una vocal en mayúscula sale «Es consonante»', 'No avisa antes de leer: el usuario no sabe qué escribir'] },
        { id: 'no', label: 'No es un error', cls: 'si', expect: ['Falta un break después del default', 'El for da 4 vueltas', 'Los case vacíos hacen que «a» salga dos veces'] }
      ]
    },
    {
      t: 'El arreglo', task: 'Arregla la función.', lang: 'java',
      how: 'Dos cambios: pasar la letra a <b>minúscula antes</b> del switch (y guardarla: <code>letra = …</code>), y en el <code>default</code> distinguir con <code>Character.isLetter</code> si es una consonante o no es una letra. De paso, se muestra un mensaje antes de leer.',
      hint: 'Character.toLowerCase(letra) devuelve la minúscula, pero no cambia letra si no la asignas.',
      code: `for (int i = 0; i < 3; i++) {
    System.out.println("Introduce una letra:");
    char letra = sc.next().charAt(0);
    ⟦low⟧
    switch (letra) {
        case 'a':
        case 'e':
        case 'i':
        case 'o':
        case 'u':
            System.out.println("Es vocal");
            break;
        default:
            if (⟦esLetra⟧) {
                System.out.println("Es consonante");
            } else {
                System.out.println("No es una letra");
            }
    }
}`,
      holes: {
        low: { ok: ['letra = Character.toLowerCase(letra);'], que: 'la línea antes del switch', why: 'Así la A entra por el case de la a.', bad: { 'Character.toLowerCase(letra);': 'Calcula la minúscula pero no la guarda: letra sigue igual. Hay que asignarla.', 'letra = letra.toLowerCase();': 'letra es un char y los char no tienen métodos: no compila.' } },
        esLetra: { ok: ['Character.isLetter(letra)'], que: 'la condición del default', why: 'Si es una letra y no era vocal, es consonante; si no, no es una letra.', bad: { 'Character.isDigit(letra)': 'isDigit pregunta si es un número: los números saldrían «Es consonante» y las consonantes «No es una letra». Aquí se pregunta si es una letra.', "letra != ' '": 'Solo descartas el espacio (que next() ni siquiera lee): un 7 o un ? seguirían saliendo «Es consonante».' } }
      },
      extra: [['Character.toLowerCase(letra);', 'No guarda el resultado.'], ['letra = letra.toLowerCase();', 'Un char no tiene métodos.'], ['Character.isDigit(letra)', 'Pregunta si es un número, no si es una letra.'], ["letra != ' '", 'Solo descarta el espacio.']]
    }
  ],
  final: {
    h: 'La función arreglada', lang: 'java',
    code: `public static void ejercicio5() {
    Scanner sc = new Scanner(System.in);
    for (int i = 0; i < 3; i++) {
        System.out.println("Introduce una letra:");
        char letra = sc.next().charAt(0);
        letra = Character.toLowerCase(letra);
        switch (letra) {
            case 'a':
            case 'e':
            case 'i':
            case 'o':
            case 'u':
                System.out.println("Es vocal");
                break;
            default:
                if (Character.isLetter(letra)) {
                    System.out.println("Es consonante");
                } else {
                    System.out.println("No es una letra");
                }
        }
    }
}`,
    salH: 'Con A, m y 7 (sin los mensajes de pedir)',
    sal: 'Es vocal\nEs consonante\nNo es una letra',
    repaso: ['Qué hace: pide 3 palabras (con next()), se queda solo con la primera letra de cada una y dice si es vocal minúscula o, si no, «consonante».', 'Error de lógica: números, símbolos y vocales en mayúscula salen «Es consonante». Arreglo: toLowerCase antes del switch e isLetter en el default.', 'Error de uso: no muestra ningún mensaje antes de leer.']
  }
},
/* =====================================================================
   UT3 · MATRICES, ARRAYS Y TEXTO
   ===================================================================== */
{
  id: 'matriz', grupo: 'u3', tag: 'Matrices · 2 puntos', top: 1,
  t: 'pintarValores: matriz con la diagonal', sub: 'Rellenar una matriz de n por n y mostrarla',
  enun: [
    'Crea la función `pintarValores(int n)`. Con el número n, crea una matriz cuadrada de n por n y dibújala.',
    'En la diagonal (fila igual a columna) pon `[*]`; en el resto de casillas pon `[fila,columna]`. Por ejemplo, con n = 3 la primera fila es `[*][0,1][0,2]`.'],
  steps: [
    {
      t: 'Crear y rellenar', task: 'Crea la matriz y rellena cada casilla.', lang: 'java',
      how: 'Una matriz de n por n se crea con <code>new String[n][n]</code>. Para recorrerla hacen falta <b>dos bucles anidados</b> (filas y columnas) que van de 0 a n - 1. En cada casilla se decide qué poner: si fila es igual a columna, la diagonal. Para meter el valor de las variables en el texto se <b>concatena</b> con <code>+</code>.',
      hint: 'Las posiciones de una matriz de tamaño n van de 0 a n - 1.',
      code: `public static void pintarValores(int n) {
    String[][] matriz = ⟦crea⟧;
    for (int fila = 0; ⟦lf⟧; fila++) {
        for (int col = 0; ⟦lc⟧; col++) {
            if (⟦diag⟧) {
                matriz[fila][col] = "[*]";
            } else {
                matriz[fila][col] = ⟦txt⟧;
            }
        }
    }
    // mostrar la matriz (paso 2)
}`,
      holes: {
        crea: { ok: ['new String[n][n]'], que: 'la creación de la matriz', why: 'n filas y n columnas de String.', bad: { 'new String[n]': 'Eso es un array de una dimensión: para una matriz hacen falta dos tamaños, [n][n].' } },
        lf: { ok: ['fila < n'], que: 'el límite de las filas', why: 'Las filas van de 0 a n - 1.', bad: { 'fila <= n': 'Con <= n, matriz[n] se sale de la matriz: ArrayIndexOutOfBoundsException.' } },
        lc: { ok: ['col < n'], que: 'el límite de las columnas', why: 'Las columnas también van de 0 a n - 1.', bad: { 'col <= n': 'Con <= n, matriz[fila][n] se sale: ArrayIndexOutOfBoundsException.' } },
        diag: { ok: ['fila == col', 'col == fila'], que: 'la condición de la diagonal', why: 'La diagonal son las casillas en las que la fila es igual a la columna.',
          bad: { 'fila = col': 'Con un solo = asignas en vez de comparar, y no compila dentro del if. Para comparar: ==.', 'fila + col == n - 1': 'Esa es la otra diagonal (de arriba a la derecha a abajo a la izquierda). Se pide fila igual a columna.' } },
        txt: { ok: ['"[" + fila + "," + col + "]"'], que: 'el texto de las demás casillas', why: 'Se concatena el texto con los valores de fila y col.', bad: { '"[fila,col]"': 'Entre comillas, fila y col son letras: saldría «[fila,col]» en todas las casillas. Hay que concatenar las variables.' } }
      },
      extra: [['new String[n]', 'Es un array de una dimensión.'], ['fila <= n', 'Se sale de la matriz.'], ['col <= n', 'Se sale de la matriz.'], ['fila = col', 'Asigna en vez de comparar.'], ['fila + col == n - 1', 'Es la otra diagonal.'], ['"[fila,col]"', 'No mete los valores de las variables.'], ['col == fila', 'Es lo mismo que fila == col.']]
    },
    {
      t: 'Mostrar la matriz', task: 'Recorre la matriz y muéstrala fila a fila.', lang: 'java',
      how: 'Primero se rellena y después se imprime con otro doble bucle. Dentro de cada fila se usa <code>print</code> para que las casillas queden seguidas y, al acabar la fila, <code>println()</code>.',
      hint: 'Una casilla es matriz[fila][col].',
      code: `    for (int fila = 0; fila < n; fila++) {
        for (int col = 0; col < n; col++) {
            ⟦pr⟧
        }
        ⟦salto⟧
    }`,
      holes: {
        pr: { ok: ['System.out.print(matriz[fila][col]);'], que: 'lo que se imprime en cada casilla', why: 'La casilla de la fila y la columna actuales, sin saltar de línea.',
          bad: { 'System.out.println(matriz[fila][col]);': 'println salta de línea después de cada casilla: saldría todo en una columna.', 'System.out.print(matriz);': 'Imprimir la matriz de golpe saca algo como [[Ljava.lang.String;@1b6d3586, no su contenido: hay que ir casilla a casilla.', 'System.out.print(matriz[col][fila]);': 'Así recorres por columnas: en la primera fila saldría [*][1,0][2,0] en vez de [*][0,1][0,2].' } },
        salto: { ok: ['System.out.println();'], que: 'el final de cada fila', why: 'Al acabar la fila se salta de línea.' }
      },
      extra: [['System.out.println(matriz[fila][col]);', 'Salta de línea en cada casilla.'], ['System.out.print(matriz);', 'No muestra el contenido.'], ['System.out.print(matriz[col][fila]);', 'Cambia filas por columnas.']]
    },
    {
      t: 'Traza', kind: 'slots', task: 'Llamas a pintarValores(3). Elige cómo sale cada fila.',
      how: 'Fila 0: columnas 0, 1 y 2. La casilla (0,0) es diagonal; las demás llevan su posición.',
      hint: 'En la fila 1, la diagonal está en la columna 1.',
      tokens: [['Fila', ['[*][0,1][0,2]', '[1,0][*][1,2]', '[2,0][2,1][*]', '[*][1,0][2,0]', '[1,0][1,1][1,2]']]],
      slots: [
        { id: 'a', txt: 'Fila 0', group: 'Fila', expect: '[*][0,1][0,2]', why: '(0,0) es diagonal; después (0,1) y (0,2).', bad: { '[*][1,0][2,0]': 'Eso sale si cambias fila por columna. En la fila 0 las posiciones son [0,1] y [0,2].' } },
        { id: 'b', txt: 'Fila 1', group: 'Fila', expect: '[1,0][*][1,2]', why: '(1,1) es diagonal.', bad: { '[1,0][1,1][1,2]': 'La casilla (1,1) tiene fila igual a columna: es la diagonal y lleva [*].' } },
        { id: 'c', txt: 'Fila 2', group: 'Fila', expect: '[2,0][2,1][*]', why: '(2,2) es diagonal.' }
      ]
    }
  ],
  final: {
    h: 'La función completa', lang: 'java',
    code: `public static void pintarValores(int n) {
    String[][] matriz = new String[n][n];
    for (int fila = 0; fila < n; fila++) {
        for (int col = 0; col < n; col++) {
            if (fila == col) {
                matriz[fila][col] = "[*]";
            } else {
                matriz[fila][col] = "[" + fila + "," + col + "]";
            }
        }
    }
    for (int fila = 0; fila < n; fila++) {
        for (int col = 0; col < n; col++) {
            System.out.print(matriz[fila][col]);
        }
        System.out.println();
    }
}`,
    salH: 'pintarValores(3)',
    sal: '[*][0,1][0,2]\n[1,0][*][1,2]\n[2,0][2,1][*]',
    repaso: ['Matriz de n por n: new String[n][n]; índices de 0 a n - 1.', 'Dos fases: rellenar con un doble bucle e imprimir con otro.', 'Diagonal: fila == col. Para meter variables en un texto, concatenar con +.']
  }
},
{
  id: 'burbuja', grupo: 'u3', tag: 'Arrays · 2 + 2 puntos', top: 1,
  t: 'Array aleatorio, burbuja y moda', sub: 'Math.random, la burbuja con aux y hayCambio, la media y la moda',
  enun: [
    'Crea la función `ejercicio3()`. Crea un array de 10 enteros aleatorios entre 0 y 10 (ambos incluidos) con `Math.random()` y ordénalo de menor a mayor con el algoritmo de la burbuja.',
    'Después di cuál es el mayor, cuál es el menor, cuánto es la media y cuál es la moda (el valor que más se repite).',
    'En el mismo examen preguntaban para qué sirven la variable `aux` y el boolean `hayCambio` de la burbuja: también lo practicas aquí.'],
  steps: [
    {
      t: 'Números aleatorios', task: 'Rellena el array con números del 0 al 10.', lang: 'java',
      how: '<code>Math.random()</code> da un double entre 0 y 0,999…. Multiplicado por 11 da entre 0 y 10,999…, y al quitarle los decimales con <code>(int)</code> queda un entero del 0 al 10. Los <b>paréntesis</b> importan: el <code>(int)</code> tiene que afectar a toda la multiplicación.',
      hint: 'Del 0 al 10 hay 11 valores posibles.',
      code: `    int[] v = new int[10];
    for (int i = 0; ⟦lim⟧; i++) {
        v[i] = ⟦rnd⟧;
    }`,
      holes: {
        lim: { ok: ['i < v.length'], que: 'el límite del for', why: 'Las posiciones van de 0 a v.length - 1.', bad: { 'i <= v.length': 'v[10] no existe (las posiciones van de 0 a 9): ArrayIndexOutOfBoundsException.' } },
        rnd: { ok: ['(int) (Math.random() * 11)'], que: 'el número aleatorio', why: 'Entre 0 y 10,999…, sin decimales: del 0 al 10.',
          bad: { '(int) Math.random() * 11': 'El (int) se aplica antes de multiplicar: convierte Math.random() (de 0 a 0,99…) en 0, y 0 * 11 es 0. Todos los números saldrían 0.', '(int) (Math.random() * 10)': 'Daría del 0 al 9: el 10 no saldría nunca.', 'Math.random() * 11': 'Es un double y v es de int: sin (int) no compila («possible lossy conversion»).' } }
      },
      extra: [['i <= v.length', 'Se sale del array.'], ['(int) Math.random() * 11', 'El (int) va antes de multiplicar: siempre da 0.'], ['(int) (Math.random() * 10)', 'Nunca sale el 10.'], ['Math.random() * 11', 'Un double no cabe en un int sin convertirlo.']]
    },
    {
      t: 'La burbuja', task: 'Completa la burbuja y ordena las tres líneas del intercambio.', lang: 'java',
      how: 'En cada pasada se comparan <b>parejas vecinas</b> y se intercambian si están al revés: el mayor de los que quedan acaba al final. Por eso el bucle de dentro puede llegar un poco menos en cada pasada (<code>- i</code>). Para intercambiar hace falta una variable <b>aux</b>: si copias <code>v[j + 1]</code> en <code>v[j]</code> sin guardarlo antes, lo pierdes.',
      hint: 'Se intercambian cuando el de la izquierda es mayor que el de la derecha. aux guarda primero v[j].',
      code: `    for (int i = 0; i < v.length - 1; i++) {
        for (int j = 0; ⟦lj⟧; j++) {
            if (⟦cmp⟧) {
                ⟦s1⟧
                ⟦s2⟧
                ⟦s3⟧
            }
        }
    }`,
      holes: {
        lj: { ok: ['j < v.length - 1 - i', 'j < v.length - 1'], que: 'el límite del bucle de dentro', why: 'Se compara v[j] con v[j + 1], así que j llega hasta la penúltima; y tras cada pasada el final ya está ordenado.', bad: { 'j < v.length': 'Con j = v.length - 1, v[j + 1] se sale del array: ArrayIndexOutOfBoundsException.' } },
        cmp: { ok: ['v[j] > v[j + 1]'], que: 'la condición de intercambio', why: 'Si el de la izquierda es mayor, están al revés.', bad: { 'v[j] < v[j + 1]': 'Así ordenarías de mayor a menor. Se pide de menor a mayor.' } },
        s1: { ok: ['int aux = v[j];'], que: 'la primera línea del intercambio', why: 'Primero se guarda v[j] para no perderlo.', bad: { 'v[j] = v[j + 1];': 'Si empiezas copiando v[j + 1] en v[j], pisas lo que había en v[j] antes de guardarlo. Primero se guarda en aux.', 'v[j + 1] = aux;': 'aux todavía no existe ni tiene nada: primero hay que guardar v[j] en aux.' } },
        s2: { ok: ['v[j] = v[j + 1];'], que: 'la segunda línea del intercambio', why: 'Con v[j] ya a salvo en aux, se copia el de la derecha a la izquierda.' },
        s3: { ok: ['v[j + 1] = aux;'], que: 'la tercera línea del intercambio', why: 'Por último, lo que había en v[j] (guardado en aux) pasa a la derecha.' }
      },
      extra: [['j < v.length', 'v[j + 1] se sale en la última vuelta.'], ['v[j] < v[j + 1]', 'Ordena al revés.'], ['j < v.length - 1', 'También ordena bien, pero hace comparaciones de más: tras cada pasada el mayor ya está al final.']]
    },
    {
      t: 'Traza y hayCambio', kind: 'slots', task: 'Sigue la burbuja con v = {5, 2, 9, 1, 7} y contesta.',
      how: '<b>hayCambio</b> se pone a false al empezar cada pasada y a true cada vez que hay un intercambio. Si al acabar una pasada sigue en false, no se ha movido nada: el array ya está ordenado y el <code>break</code> sale del bucle de fuera sin hacer las pasadas que quedan.',
      hint: 'Primera pasada: 5 y 2 se cambian, 5 y 9 no, 9 y 1 sí, 9 y 7 sí.',
      tokens: [['Array', ['2 5 1 7 9', '2 1 5 7 9', '1 2 5 7 9', '2 5 9 1 7']], ['Para qué', ['Guardar v[j] para no perderlo', 'Parar cuando una pasada no mueve nada', 'Contar cuántos intercambios hay', 'Guardar el mayor del array']]],
      slots: [
        { id: 'p1', txt: 'Después de la primera pasada (i = 0)', group: 'Array', expect: '2 5 1 7 9', why: 'El 9 ha ido hasta el final intercambiándose con el 1 y con el 7.', bad: { '2 5 9 1 7': 'Eso es después de la primera comparación. La pasada sigue hasta el final y el 9 acaba en la última posición.', '1 2 5 7 9': 'Ese es el resultado final; en una sola pasada solo el mayor llega a su sitio.' } },
        { id: 'p2', txt: 'Después de la segunda pasada (i = 1)', group: 'Array', expect: '2 1 5 7 9', why: '2 y 5 no se cambian, 5 y 1 sí, 5 y 7 no.' },
        { id: 'aux', txt: 'La variable aux sirve para…', group: 'Para qué', expect: 'Guardar v[j] para no perderlo', why: 'Sin aux, al hacer v[j] = v[j + 1] el valor de v[j] se pierde.' },
        { id: 'hc', txt: 'hayCambio y el break sirven para…', group: 'Para qué', expect: 'Parar cuando una pasada no mueve nada', why: 'Si una pasada no intercambia nada, el array ya está ordenado y no hace falta seguir.', bad: { 'Contar cuántos intercambios hay': 'Es un boolean: solo dice si ha habido alguno, no cuántos.' } }
      ]
    },
    {
      t: 'Mayor, menor, media y moda', task: 'Con el array ya ordenado, completa los cálculos.', lang: 'java',
      how: 'Ordenado de menor a mayor, el <b>menor</b> está en la posición 0 y el <b>mayor</b> en la última. En la <b>media</b>, si divides dos int la división es entera: hay que convertir uno a double antes. Para la <b>moda</b> se cuenta cuántas veces sale cada valor de 0 a 10 en un array de 11 contadores, usando el valor como posición (<code>veces[v[i]]++</code>), y luego se busca el contador más alto.',
      hint: 'veces[3] guarda cuántas veces ha salido el 3.',
      code: `    int suma = 0;
    for (int i = 0; i < v.length; i++) {
        suma += v[i];
    }
    int[] veces = new int[11];
    for (int i = 0; i < v.length; i++) {
        ⟦cnt⟧
    }
    int moda = 0;
    for (int k = 0; k <= 10; k++) {
        if (⟦mcmp⟧) {
            moda = k;
        }
    }
    System.out.println("Mayor: " + ⟦may⟧);
    System.out.println("Menor: " + ⟦men⟧);
    System.out.println("Media: " + ⟦med⟧);
    System.out.println("Moda: " + moda);`,
      holes: {
        cnt: { ok: ['veces[v[i]]++;'], que: 'el recuento de cada valor', why: 'El valor de v[i] se usa como posición: si sale un 3, suma uno en veces[3].', bad: { 'veces[i]++;': 'Eso cuenta posiciones, no valores: sumaría uno a veces[0], veces[1]… veces[9], una vez cada uno.' } },
        mcmp: { ok: ['veces[k] > veces[moda]', 'veces[k] >= veces[moda]'], que: 'la condición de la moda', why: 'Si el valor k sale más veces que la moda que llevas, pasa a ser la moda. Con > un empate se queda con el primero; con >=, con el último.', bad: { 'v[k] > v[moda]': 'Eso compara valores del array, no cuántas veces sale cada uno.' } },
        may: { ok: ['v[v.length - 1]'], que: 'el mayor', why: 'Ordenado de menor a mayor, el mayor es el último.', bad: { 'v[v.length]': 'v[v.length] no existe: la última posición es v.length - 1.', 'v[0]': 'v[0] es el primero, que en un array ordenado de menor a mayor es el menor.' } },
        men: { ok: ['v[0]'], que: 'el menor', why: 'El primero del array ordenado.' },
        med: { ok: ['(double) suma / v.length'], que: 'la media', why: 'Se convierte suma a double antes de dividir, así la división no pierde los decimales.', bad: { 'suma / v.length': 'Entre dos int la división es entera: 48 / 10 da 4, no 4.8.', '(double) (suma / v.length)': 'El (double) llega tarde: primero se hace la división entera (48 / 10 = 4) y luego se convierte en 4.0.' } }
      },
      extra: [['veces[i]++;', 'Cuenta posiciones, no valores.'], ['v[k] > v[moda]', 'Compara valores, no repeticiones.'], ['v[v.length]', 'Se sale del array.'], ['suma / v.length', 'División entera.'], ['(double) (suma / v.length)', 'Convierte después de la división entera.'], ['veces[k] >= veces[moda]', 'También vale: si hay empate se queda con el último valor.']]
    }
  ],
  final: {
    h: 'La función completa', lang: 'java',
    code: `public static void ejercicio3() {
    int[] v = new int[10];
    for (int i = 0; i < v.length; i++) {
        v[i] = (int) (Math.random() * 11);
    }
    for (int i = 0; i < v.length - 1; i++) {
        boolean hayCambio = false;
        for (int j = 0; j < v.length - 1 - i; j++) {
            if (v[j] > v[j + 1]) {
                int aux = v[j];
                v[j] = v[j + 1];
                v[j + 1] = aux;
                hayCambio = true;
            }
        }
        if (!hayCambio) {
            break;
        }
    }
    System.out.print("Ordenado:");
    for (int i = 0; i < v.length; i++) {
        System.out.print(" " + v[i]);
    }
    System.out.println();
    int suma = 0;
    for (int i = 0; i < v.length; i++) {
        suma += v[i];
    }
    int[] veces = new int[11];
    for (int i = 0; i < v.length; i++) {
        veces[v[i]]++;
    }
    int moda = 0;
    for (int k = 0; k <= 10; k++) {
        if (veces[k] > veces[moda]) {
            moda = k;
        }
    }
    System.out.println("Mayor: " + v[v.length - 1]);
    System.out.println("Menor: " + v[0]);
    System.out.println("Media: " + (double) suma / v.length);
    System.out.println("Moda: " + moda);
}`,
    salH: 'Una ejecución (los números cambian cada vez)',
    sal: 'Ordenado: 0 2 2 2 3 5 7 8 9 10\nMayor: 10\nMenor: 0\nMedia: 4.8\nModa: 2',
    repaso: ['(int) (Math.random() * 11): del 0 al 10, con los paréntesis bien puestos.', 'Burbuja: comparar vecinos, intercambiar con aux y, con hayCambio, parar cuando una pasada no mueve nada.', 'Media con (double) antes de dividir; moda con un array de contadores veces[v[i]]++.']
  }
},
{
  id: 'cifrado', grupo: 'u3', tag: 'Texto · 3 puntos', top: 1,
  t: 'Cifrado, repeticiones y mayúsculas en los extremos', sub: 'StringBuilder, charAt y Character',
  enun: [
    'Crea la función `ejercicio4(String texto, char letra)`. Cifra el texto cambiando a por 2, e por 3, i por 1, o por 0 y u por 4, muestra el texto cifrado, descífralo y muestra el resultado.',
    'Muestra cuántas veces aparece `letra` en el texto (sin distinguir mayúsculas) y el texto con la primera y la última letra de cada palabra en mayúscula.',
    'El texto no lleva tildes: hazlo como si no existieran.'],
  steps: [
    {
      t: 'Cifrar', task: 'Completa la función que cifra el texto.', lang: 'java',
      how: 'Se recorre el texto con <code>charAt</code> y se va montando el resultado en un <b>StringBuilder</b> con <code>append</code>. Cada vocal (en minúscula o en mayúscula) se cambia por su número; el resto de caracteres se copian tal cual. Al final se devuelve como String con <code>toString()</code>.',
      hint: 'La a puede venir como a o como A: basta con que sea una de las dos.',
      code: `static String cifrar(String texto) {
    StringBuilder res = new StringBuilder();
    for (int i = 0; i < texto.length(); i++) {
        char c = texto.charAt(i);
        if (⟦ca⟧) {
            res.append('2');
        } else if (c == 'e' || c == 'E') {
            res.append('3');
        } else if (c == 'i' || c == 'I') {
            res.append('1');
        } else if (c == 'o' || c == 'O') {
            res.append('0');
        } else if (c == 'u' || c == 'U') {
            res.append('4');
        } else {
            ⟦resto⟧
        }
    }
    return ⟦ret⟧;
}`,
      holes: {
        ca: { ok: ["c == 'a' || c == 'A'"], que: 'la condición de la a', why: 'Vale la a minúscula o la mayúscula.', bad: { "c == 'a' && c == 'A'": 'Un carácter no puede ser a la vez a y A: no se cumpliría nunca.', 'c == "a" || c == "A"': '"a" es un String y c un char: no se pueden comparar con == y no compila.' } },
        resto: { ok: ['res.append(c);'], que: 'lo que se hace con los demás caracteres', why: 'Lo que no es vocal se copia tal cual.', bad: { "res.append('c');": "Con comillas añadirías la letra c, no el carácter que toca: «Hola» saldría «c0c2»." } },
        ret: { ok: ['res.toString()'], que: 'lo que se devuelve', why: 'La función devuelve un String: se convierte el StringBuilder.', bad: { 'res': 'res es un StringBuilder y la función devuelve un String: no compila.', 'texto': 'Devolverías el texto original, sin cifrar.' } }
      },
      extra: [["c == 'a' && c == 'A'", 'Con && no se cumple nunca.'], ['c == "a" || c == "A"', 'Compara un char con textos: no compila.'], ["res.append('c');", 'Añade siempre la letra c.'], ['res', 'Es un StringBuilder, no un String.'], ['texto', 'Es el texto sin cifrar.']]
    },
    {
      t: 'Contar la letra', task: 'Cuenta la letra sin distinguir mayúsculas de minúsculas.', lang: 'java',
      how: 'Se calculan la minúscula y la mayúscula de la letra con <code>Character</code> y se cuenta cada carácter que coincida con <b>cualquiera</b> de las dos.',
      hint: 'Los char no tienen métodos: Character.toUpperCase(letra).',
      code: `static int contar(String texto, char letra) {
    int n = 0;
    char minuscula = Character.toLowerCase(letra);
    char mayuscula = ⟦may⟧;
    for (int i = 0; i < texto.length(); i++) {
        char c = texto.charAt(i);
        if (⟦cond⟧) {
            n++;
        }
    }
    return n;
}`,
      holes: {
        may: { ok: ['Character.toUpperCase(letra)'], que: 'la mayúscula de la letra', why: 'Character.toUpperCase devuelve la letra en mayúscula.', bad: { 'letra.toUpperCase()': 'letra es un char: los char no tienen métodos y no compila.' } },
        cond: { ok: ['c == minuscula || c == mayuscula'], que: 'la condición para contar', why: 'Cuenta si coincide con la minúscula o con la mayúscula.', bad: { 'c == minuscula && c == mayuscula': 'Un carácter no puede ser a la vez minúscula y mayúscula: no contaría nada.', 'c == letra': 'Así solo cuentas la letra tal cual: si te pasan la a, las A no contarían.' } }
      },
      extra: [['letra.toUpperCase()', 'Un char no tiene métodos.'], ['c == minuscula && c == mayuscula', 'Con && no cuenta nunca.'], ['c == letra', 'Distingue mayúsculas.']]
    },
    {
      t: 'Mayúsculas en los extremos', task: 'Pon en mayúscula la primera y la última letra de cada palabra.', lang: 'java',
      how: 'Una letra es la <b>primera</b> de su palabra si está en la posición 0 o si antes hay un espacio; es la <b>última</b> si está al final del texto o si después hay un espacio. Ojo con el <b>orden</b> dentro del <code>||</code>: Java deja de mirar en cuanto algo se cumple, así que la comprobación de la posición va primero para que <code>charAt(i - 1)</code> nunca se pida con i = 0.',
      hint: 'La última posición del texto es length() - 1.',
      code: `static String mayusculas(String texto) {
    StringBuilder res = new StringBuilder();
    for (int i = 0; i < texto.length(); i++) {
        char c = texto.charAt(i);
        boolean primera = ⟦pri⟧;
        boolean ultima = ⟦ult⟧;
        if (primera || ultima) {
            res.append(⟦up⟧);
        } else {
            res.append(c);
        }
    }
    return res.toString();
}`,
      holes: {
        pri: { ok: ["i == 0 || texto.charAt(i - 1) == ' '"], que: 'la condición de primera letra', why: 'Posición 0 o un espacio justo antes.', bad: { "texto.charAt(i - 1) == ' ' || i == 0": 'Con i = 0 se evalúa primero texto.charAt(-1), que da StringIndexOutOfBoundsException. Con || va primero i == 0: si se cumple, lo demás ya no se mira.' } },
        ult: { ok: ["i == texto.length() - 1 || texto.charAt(i + 1) == ' '"], que: 'la condición de última letra', why: 'Última posición del texto o un espacio justo después.', bad: { "i == texto.length() || texto.charAt(i + 1) == ' '": 'i nunca vale length() dentro del for: en la última letra se evalúa charAt(i + 1) y se sale del texto.' } },
        up: { ok: ['Character.toUpperCase(c)'], que: 'lo que se añade en los extremos', why: 'La letra en mayúscula.', bad: { 'c.toUpperCase()': 'c es un char y no tiene métodos: no compila.' } }
      },
      extra: [["texto.charAt(i - 1) == ' ' || i == 0", 'Pide charAt(-1) con la primera letra.'], ["i == texto.length() || texto.charAt(i + 1) == ' '", 'Se sale del texto en la última letra.'], ['c.toUpperCase()', 'Un char no tiene métodos.']]
    },
    {
      t: 'Traza', kind: 'slots', task: 'Llamas a ejercicio4("Hola mundo", \'o\'). Elige lo que sale.',
      how: 'Cifrar cambia las vocales por números y deja el resto igual. Descifrar hace el cambio contrario.',
      hint: 'En «Hola mundo» hay dos o.',
      tokens: [['Texto', ['H0l2 m4nd0', 'h0l2 m4nd0', 'Hola mundo', 'hola mundo', 'HolA MundO', 'HOLA MUNDO', 'HolA mundO']], ['Número', ['1', '2', '3']]],
      slots: [
        { id: 'c', txt: 'Cifrado', group: 'Texto', expect: 'H0l2 m4nd0', why: 'o → 0, a → 2, u → 4, o → 0. La H se queda igual.', bad: { 'h0l2 m4nd0': 'Cifrar no cambia las consonantes: la H mayúscula se queda como está.' } },
        { id: 'd', txt: 'Descifrado', group: 'Texto', expect: 'Hola mundo', why: 'Cada número vuelve a su vocal: sale el texto de partida.' },
        { id: 'n', txt: 'Veces que aparece la o', group: 'Número', expect: '2', why: 'hOla mundO.' },
        { id: 'm', txt: 'Mayúsculas en los extremos', group: 'Texto', expect: 'HolA MundO', why: 'H y A son los extremos de «Hola»; M y O los de «mundo».', bad: { 'HolA mundO': 'La m es la primera letra de «mundo»: también va en mayúscula.' } }
      ]
    }
  ],
  final: {
    h: 'La solución completa', lang: 'java',
    code: `public static void ejercicio4(String texto, char letra) {
    String cifrado = cifrar(texto);
    System.out.println("Cifrado: " + cifrado);
    System.out.println("Descifrado: " + descifrar(cifrado));
    System.out.println("La letra " + letra + " aparece " + contar(texto, letra) + " veces");
    System.out.println("Extremos en mayuscula: " + mayusculas(texto));
}
static String cifrar(String texto) {
    StringBuilder res = new StringBuilder();
    for (int i = 0; i < texto.length(); i++) {
        char c = texto.charAt(i);
        if (c == 'a' || c == 'A') {
            res.append('2');
        } else if (c == 'e' || c == 'E') {
            res.append('3');
        } else if (c == 'i' || c == 'I') {
            res.append('1');
        } else if (c == 'o' || c == 'O') {
            res.append('0');
        } else if (c == 'u' || c == 'U') {
            res.append('4');
        } else {
            res.append(c);
        }
    }
    return res.toString();
}
static String descifrar(String cifrado) {
    StringBuilder res = new StringBuilder();
    for (int i = 0; i < cifrado.length(); i++) {
        char c = cifrado.charAt(i);
        if (c == '2') {
            res.append('a');
        } else if (c == '3') {
            res.append('e');
        } else if (c == '1') {
            res.append('i');
        } else if (c == '0') {
            res.append('o');
        } else if (c == '4') {
            res.append('u');
        } else {
            res.append(c);
        }
    }
    return res.toString();
}
static int contar(String texto, char letra) {
    int n = 0;
    char minuscula = Character.toLowerCase(letra);
    char mayuscula = Character.toUpperCase(letra);
    for (int i = 0; i < texto.length(); i++) {
        char c = texto.charAt(i);
        if (c == minuscula || c == mayuscula) {
            n++;
        }
    }
    return n;
}
static String mayusculas(String texto) {
    StringBuilder res = new StringBuilder();
    for (int i = 0; i < texto.length(); i++) {
        char c = texto.charAt(i);
        boolean primera = i == 0 || texto.charAt(i - 1) == ' ';
        boolean ultima = i == texto.length() - 1 || texto.charAt(i + 1) == ' ';
        if (primera || ultima) {
            res.append(Character.toUpperCase(c));
        } else {
            res.append(c);
        }
    }
    return res.toString();
}`,
    salH: 'ejercicio4("Hola mundo", \'o\')',
    sal: 'Cifrado: H0l2 m4nd0\nDescifrado: Hola mundo\nLa letra o aparece 2 veces\nExtremos en mayuscula: HolA MundO',
    repaso: ['StringBuilder: append para ir añadiendo y toString() para devolver un String.', 'Los char se comparan con == y comillas simples; Character.toUpperCase y toLowerCase para cambiarlos.', 'En una condición con ||, primero la que protege la posición (i == 0) y después el charAt.']
  }
}
  ]
};
