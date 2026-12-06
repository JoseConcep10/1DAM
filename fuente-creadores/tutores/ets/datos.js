/* TutorETS · Entornos de desarrollo. Datos para comun/tutor.js (formato explicado al principio de ese archivo).
   Fuente: resúmenes de UT1-UT2 y UT3-UT4 (apuntes y demo de la profesora) y el banco del creador UT4-5. */
window.TUTOR = {
  store: 'tutorets.v1', temaKey: 'tutorets.tema',
  eyebrow: 'Entornos de desarrollo · UT1 a UT4',
  intro: 'Son los temas que más caen en los exámenes de Entornos, partidos en pasos cortos. Arrastra cada ficha a su sitio (o tócala y luego toca el sitio), pulsa «Comprobar» y te explico lo que esté mal para que lo corrijas y sigas.',
  grupos: [
    ['ut12', 'UT1 y UT2 · Desarrollo de software e IDE', 'Compilar e interpretar, las fases del compilador, la cascada, los tipos de software y de lenguajes, el IDE y los cambios de base.'],
    ['ut34', 'UT3 y UT4 · Depurador, Git y Scrum', 'Casos como los de la demo: qué ves al parar en un breakpoint, qué entra en un commit, qué hacen fetch y pull y qué cabe en un sprint.']
  ],
  ejercicios: [
  /* ====================== UT1 y UT2 ====================== */
  {
    id: 'traduccion', grupo: 'ut12', tag: 'UT1 · Teoría', t: 'Del código fuente al ejecutable', sub: 'Compilado, interpretado o mixto, y las seis fases del compilador',
    enun: ['El ordenador solo ejecuta código máquina, así que lo que escribes hay que traducirlo. Hay tres maneras de hacerlo, y el compilador lo hace en seis fases. Son preguntas casi seguras del examen.'],
    steps: [
      {
        t: 'Tres formas de traducir', task: 'Pon cada lenguaje y cada rasgo en su forma de traducción.', layout: 'tres',
        how: '<b>Compilado</b>: el compilador traduce todo el fuente a código objeto y el enlazador lo une con las librerías; sale un ejecutable. <b>Interpretado</b>: el intérprete traduce y ejecuta instrucción a instrucción, sin generar código objeto. <b>Mixto</b>: se compila a un código intermedio (en Java, el bytecode) que interpreta una máquina virtual.',
        hint: 'Pregúntate qué hace falta para ejecutarlo: solo el ejecutable, el fuente con el intérprete, o el bytecode con la máquina virtual.',
        items: [
          ['C y C++', 'Se compilan: el compilador traduce todo el fuente y sale un ejecutable binario.'],
          ['Python y JavaScript', 'Son interpretados: el intérprete los traduce y ejecuta instrucción a instrucción.'],
          ['Java', 'Es mixto: se compila a bytecode y lo interpreta la máquina virtual de Java (JVM).'],
          ['Para ejecutarlo basta con el ejecutable', 'Una vez compilado ya no hacen falta ni el fuente ni el compilador.'],
          ['Si hay un error, no genera nada', 'El compilador analiza todo el programa antes, y con un error no sale el ejecutable.'],
          ['Más eficiente, pero depende de la arquitectura', 'El binario sirve para un procesador y un sistema concretos: hace falta un compilador por arquitectura.'],
          ['Siempre necesita el fuente y el intérprete', 'El intérprete lee el código fuente cada vez que se ejecuta.'],
          ['Puede ejecutarse con errores si no pasa por esas líneas', 'Traduce sobre la marcha: una línea mal escrita solo falla cuando se llega a ella.'],
          ['Portable: funciona donde haya intérprete', 'El mismo fuente sirve en cualquier arquitectura con intérprete, sin cambios.'],
          ['Necesita el bytecode y la JVM', 'El bytecode es el código intermedio y la máquina virtual de Java lo interpreta.']
        ],
        zones: [
          { id: 'comp', label: 'Compilado', desc: 'Traduce todo de una vez', expect: ['C y C++', 'Para ejecutarlo basta con el ejecutable', 'Si hay un error, no genera nada', 'Más eficiente, pero depende de la arquitectura'] },
          { id: 'int', label: 'Interpretado', desc: 'Traduce al ejecutar', expect: ['Python y JavaScript', 'Siempre necesita el fuente y el intérprete', 'Puede ejecutarse con errores si no pasa por esas líneas', 'Portable: funciona donde haya intérprete'] },
          { id: 'mix', label: 'Mixto', desc: 'Código intermedio y máquina virtual', expect: ['Java', 'Necesita el bytecode y la JVM'] }
        ],
        recap: [
          '**Compilado** (C, C++): traduce todo de una vez y deja un ejecutable eficiente que depende de la arquitectura. Con un error no genera nada.',
          '**Interpretado** (Python, JavaScript): traduce cada instrucción al ejecutarla, no genera código objeto y es portable.',
          '**Mixto** (Java): bytecode más JVM. Es la trampa típica: Java no es compilado ni interpretado puro.'
        ]
      },
      {
        t: 'Las fases en orden', task: 'Ordena las seis fases del compilador, de la primera a la última.', lang: 'text', prose: true,
        how: 'Primero se <b>analiza</b> el texto (análisis léxico y después sintáctico-semántico). Luego se <b>genera</b> el código: uno intermedio, se optimiza y se pasa a código objeto. Al final se <b>enlaza</b> con las librerías. El truco de los apuntes: «Los Sabios Intentan Optimizar, Generar y Enlazar».',
        hint: 'La primera fase lee los caracteres uno a uno. La última deja el ejecutable.',
        code: '1.ª fase: ⟦f1⟧\n2.ª fase: ⟦f2⟧\n3.ª fase: ⟦f3⟧\n4.ª fase: ⟦f4⟧\n5.ª fase: ⟦f5⟧\n6.ª fase: ⟦f6⟧',
        holes: {
          f1: { ok: ['Análisis léxico'], que: 'la 1.ª fase', bad: { 'Enlazado de librerías': 'El enlazado es la última: une el código objeto, que todavía no existe, con las librerías.' } },
          f2: { ok: ['Análisis sintáctico-semántico'], que: 'la 2.ª fase' },
          f3: { ok: ['Generación de código intermedio'], que: 'la 3.ª fase' },
          f4: { ok: ['Optimización de código'], que: 'la 4.ª fase', bad: { 'Generación de código intermedio': 'Antes de optimizar tiene que existir el código intermedio: se genera en la 3.ª y se mejora en la 4.ª.' } },
          f5: { ok: ['Generación de código'], que: 'la 5.ª fase' },
          f6: { ok: ['Enlazado de librerías'], que: 'la 6.ª fase' }
        },
        recap: ['Léxico → sintáctico-semántico → código intermedio → optimización → generación de código → enlazado de librerías.', 'Lo preguntan mucho: la primera es el **análisis léxico** y la última, el **enlazado de librerías**.']
      },
      {
        t: 'Qué hace cada fase', task: 'Lee lo que pasa y elige en qué fase ocurre.',
        how: '<b>Léxico</b>: lee carácter a carácter, agrupa en lexemas y crea la tabla de símbolos (cada variable, función o procedimiento con sus atributos). <b>Sintáctico-semántico</b>: usa esa tabla para encontrar incoherencias. <b>Intermedio</b>: una versión parecida al pseudocódigo. <b>Optimización</b>: la hace más rápida. <b>Generación</b>: código máquina relocalizable. <b>Enlazado</b>: une con las librerías.',
        hint: 'La tabla de símbolos se crea al principio y las fases siguientes la usan.',
        tokens: [['Fase', ['Análisis léxico', 'Análisis sintáctico-semántico', 'Generación de código intermedio', 'Optimización de código', 'Generación de código', 'Enlazado de librerías']]],
        slots: [
          { id: 'a', group: 'Fase', txt: 'Lee los caracteres uno a uno, los agrupa en lexemas y **crea la tabla de símbolos**.', expect: 'Análisis léxico', why: 'La tabla de símbolos nace en el análisis léxico; las fases siguientes la consultan.',
            bad: { 'Análisis sintáctico-semántico': 'El sintáctico-semántico usa la tabla de símbolos, pero quien la crea es el análisis léxico.' } },
          { id: 'b', group: 'Fase', txt: 'Avisa de que usas una **variable sin declarar** o de que hay código al que nunca se llega.', expect: 'Análisis sintáctico-semántico', why: 'Comprueba reglas sobre el árbol sintáctico y encuentra incoherencias como esas.',
            bad: { 'Análisis léxico': 'El léxico solo separa el texto en lexemas. Las incoherencias, como una variable sin declarar, las detecta el sintáctico-semántico.' } },
          { id: 'c', group: 'Fase', txt: 'Crea una representación **parecida al pseudocódigo** para facilitar la traducción.', expect: 'Generación de código intermedio', why: 'Ese código intermedio es el paso entre el fuente y el código máquina.' },
          { id: 'd', group: 'Fase', txt: 'Mejora ese pseudocódigo para que **se ejecute más rápido**.', expect: 'Optimización de código', why: 'Retoca el código intermedio antes de pasarlo a máquina.' },
          { id: 'e', group: 'Fase', txt: 'Genera código objeto en lenguaje máquina **relocalizable**, con las posiciones de memoria sin fijar.', expect: 'Generación de código', why: 'Ya es código máquina, pero todavía falta unirlo con las librerías.' },
          { id: 'f', group: 'Fase', txt: 'Une el código objeto con las **librerías** y sale el ejecutable.', expect: 'Enlazado de librerías', why: 'Lo hace el enlazador (linker).' }
        ]
      },
      {
        t: 'Fuente, objeto y ejecutable', task: 'Coloca cada frase en el tipo de código que describe.', layout: 'tres',
        how: 'El orden es <b>código fuente</b> → (traducción) → <b>código objeto</b> → (enlazado) → <b>código ejecutable</b>. Si el ejecutable hace llamadas a otros sistemas y no es código máquina, es un <b>script</b>.',
        hint: 'Piensa en el orden: primero lo escribe una persona, luego se traduce y al final se une con las librerías.',
        items: [
          ['Lo escribe el programador', 'Es el texto del programa en el lenguaje elegido.'],
          ['Hay que traducirlo para poder usarlo', 'Todavía no se puede ejecutar: primero pasa por el compilador.'],
          ['Sale de traducir el fuente', 'El compilador lo produce a partir del código fuente.'],
          ['Ya es código máquina, pero falta enlazarlo', 'Le faltan las librerías para poder ejecutarse.'],
          ['Es el objeto unido a las librerías', 'Es lo que hace el enlazador en la última fase.'],
          ['Ya lo puede ejecutar el ordenador', 'Es el objeto enlazado; normalmente, un binario de ceros y unos.']
        ],
        zones: [
          { id: 'fu', label: 'Código fuente', expect: ['Lo escribe el programador', 'Hay que traducirlo para poder usarlo'] },
          { id: 'ob', label: 'Código objeto', expect: ['Sale de traducir el fuente', 'Ya es código máquina, pero falta enlazarlo'] },
          { id: 'ej', label: 'Código ejecutable', expect: ['Es el objeto unido a las librerías', 'Ya lo puede ejecutar el ordenador'] }
        ],
        recap: ['Fuente → (traducción) → objeto → (enlazado) → ejecutable.', 'Si el ejecutable no es código máquina y llama a otros sistemas, es un **script**.']
      }
    ],
    final: { repaso: [
      'C y C++ son compilados; Python y JavaScript, interpretados; Java es mixto (bytecode y JVM).',
      'El intérprete no genera código objeto. El compilador no genera nada si hay un error.',
      'Fases: léxico, sintáctico-semántico, intermedio, optimización, generación y enlazado.',
      'La tabla de símbolos se crea en el análisis léxico. Las variables sin declarar se detectan en el sintáctico-semántico.',
      'Orden de los códigos: fuente, objeto y ejecutable.'
    ] }
  },
  {
    id: 'cascada', grupo: 'ut12', tag: 'UT1 · Teoría', t: 'El ciclo de vida en cascada', sub: 'Las siete fases, qué pasa en cada una y su gran defecto',
    enun: ['En el modelo en cascada las fases van una detrás de otra. En el examen te pueden pedir el orden, cuál es la primera o quién tiene que hacer las pruebas.'],
    steps: [
      {
        t: 'Las siete fases', task: 'Ordena las fases del modelo en cascada.', lang: 'text', prose: true,
        how: 'Primero se averigua <b>qué</b> quiere el cliente (análisis) y <b>cómo</b> se organiza (diseño). Después se programa y se prueba, se documenta, se instala en el cliente y, mientras se usa, se mantiene.',
        hint: 'No puedes programar sin saber qué quiere el cliente, ni instalar algo sin haberlo probado.',
        code: '1. ⟦c1⟧\n2. ⟦c2⟧\n3. ⟦c3⟧\n4. ⟦c4⟧\n5. ⟦c5⟧\n6. ⟦c6⟧\n7. ⟦c7⟧',
        holes: {
          c1: { ok: ['Análisis'], que: 'la 1.ª fase', bad: { 'Codificación': 'Sin requisitos no sabes qué programar. La primera fase es el análisis.' } },
          c2: { ok: ['Diseño'], que: 'la 2.ª fase' },
          c3: { ok: ['Codificación'], que: 'la 3.ª fase' },
          c4: { ok: ['Pruebas'], que: 'la 4.ª fase' },
          c5: { ok: ['Documentación'], que: 'la 5.ª fase' },
          c6: { ok: ['Despliegue'], que: 'la 6.ª fase' },
          c7: { ok: ['Mantenimiento'], que: 'la 7.ª fase' }
        },
        recap: ['Análisis → diseño → codificación → pruebas → documentación → despliegue → mantenimiento.', 'La primera es el **análisis**: se definen los requisitos con el cliente.']
      },
      {
        t: '¿En qué fase estás?', task: 'Lee cada situación y elige la fase.',
        how: '<b>Análisis</b>: requisitos y entrevista con el cliente; la comunicación va en los dos sentidos. <b>Diseño</b>: funcionamiento general, sin detalles, y recursos físicos y lógicos. <b>Codificación</b>: pasar el diseño al lenguaje. <b>Pruebas</b>: mejor si las hace otra persona. <b>Documentación</b>: de usuario y técnica. <b>Despliegue</b>: distribuir e implantar. <b>Mantenimiento</b>: fallos y ampliaciones.',
        hint: 'Fíjate en el verbo de cada frase: entrevistar, organizar, escribir código, comprobar, explicar, instalar o corregir más tarde.',
        tokens: [['Fase', ['Análisis', 'Diseño', 'Codificación', 'Pruebas', 'Documentación', 'Despliegue', 'Mantenimiento']]],
        slots: [
          { id: 'a', group: 'Fase', txt: 'Te reúnes con el cliente para fijar los requisitos.', expect: 'Análisis', why: 'Se definen los requisitos en una entrevista con el cliente.' },
          { id: 'b', group: 'Fase', txt: 'Decides el funcionamiento general, sin detalles, y los recursos físicos y lógicos del sistema.', expect: 'Diseño', why: 'El diseño es global y general; los detalles llegan al programar.' },
          { id: 'c', group: 'Fase', txt: 'Pasas el diseño al lenguaje de programación elegido.', expect: 'Codificación', why: 'Codificar es traducir el diseño a código.' },
          { id: 'd', group: 'Fase', txt: 'Alguien que no ha programado la aplicación comprueba que no falla y hace lo que debe.', expect: 'Pruebas', why: 'Lo ideal es que las pruebas las haga personal distinto al que programó.' },
          { id: 'e', group: 'Fase', txt: 'Explicas cómo se usa la aplicación y preparas otra guía para el equipo de desarrollo.', expect: 'Documentación', why: 'Hay dos tipos: la de usuario y la técnica.' },
          { id: 'f', group: 'Fase', txt: 'Preparas el programa para distribuirlo e instalarlo, y miras que conviva con la versión antigua.', expect: 'Despliegue', why: 'Desplegar es distribuir e implantar el software.' },
          { id: 'g', group: 'Fase', txt: 'Meses después corriges un fallo y añades una función que pide el cliente.', expect: 'Mantenimiento', why: 'Corregir fallos y hacer ampliaciones tras la implantación. Con ampliaciones, el modelo se vuelve cíclico.' }
        ]
      },
      {
        t: 'Verdadero o falso', task: 'Separa las frases ciertas de las falsas.', layout: 'dos',
        how: 'El gran defecto de la cascada es que es <b>inflexible</b> y se adapta mal a los cambios. Por eso nacen las <b>metodologías ágiles</b> (Manifiesto ágil, <b>2001</b>): dividir el proyecto en tareas pequeñas y entregar pronto piezas que funcionen.',
        hint: 'Hay cuatro falsas. Repasa quién hace las pruebas, cuántos tipos de documentación hay y qué se decide en el diseño.',
        items: [
          ['Lo ideal es que las pruebas las haga otra persona', 'Lo dicen los apuntes: personal distinto al que programó.'],
          ['Su gran defecto es que es inflexible', 'Se adapta mal a los cambios.'],
          ['Las metodologías ágiles nacen por ese defecto', 'Entregan pronto piezas pequeñas que funcionan y se adaptan a los cambios.'],
          ['Con ampliaciones, el modelo se vuelve cíclico', 'Cada ampliación vuelve a pasar por las fases.'],
          ['El Manifiesto ágil es de 2001', 'Es la fecha que piden.'],
          ['Las pruebas las hace quien programó, que conoce el código', 'Lo ideal es justo lo contrario: que las haga otra persona.'],
          ['El diseño ya fija todos los detalles del código', 'El diseño es el funcionamiento global y general, sin detalles.'],
          ['La documentación es solo el manual de usuario', 'Hay dos tipos: la de usuario y la técnica, para el equipo de desarrollo.'],
          ['La primera fase es la codificación', 'La primera es el análisis.']
        ],
        zones: [
          { id: 'v', label: 'Verdadero', cls: 'si', expect: ['Lo ideal es que las pruebas las haga otra persona', 'Su gran defecto es que es inflexible', 'Las metodologías ágiles nacen por ese defecto', 'Con ampliaciones, el modelo se vuelve cíclico', 'El Manifiesto ágil es de 2001'] },
          { id: 'f', label: 'Falso', cls: 'no', expect: ['Las pruebas las hace quien programó, que conoce el código', 'El diseño ya fija todos los detalles del código', 'La documentación es solo el manual de usuario', 'La primera fase es la codificación'] }
        ],
        recap: ['Pruebas: mejor otra persona. Documentación: de usuario y técnica. Diseño: general, sin detalles.', 'Defecto de la cascada: inflexible. De ahí salen las metodologías ágiles (2001).']
      }
    ],
    final: { repaso: [
      'Orden: análisis, diseño, codificación, pruebas, documentación, despliegue y mantenimiento.',
      'La primera fase es el análisis (los requisitos).',
      'Las pruebas, mejor que las haga personal distinto al que programó.',
      'Su gran defecto es que es inflexible; por eso nacen las metodologías ágiles (Manifiesto ágil de 2001).'
    ] }
  },
  {
    id: 'software', grupo: 'ut12', tag: 'UT1 · Teoría', t: 'Tipos de software y de lenguajes', sub: 'Sistema, aplicación o programación; generaciones y paradigmas',
    enun: ['Tres clasificaciones que caen en preguntas tipo test: el software según su función, los lenguajes por generaciones y los paradigmas de programación.'],
    steps: [
      {
        t: 'Software según su función', task: 'Clasifica cada programa o definición.', layout: 'tres',
        how: '<b>De sistema</b>: sirve y gestiona otros programas y comunica el software con el hardware. <b>De aplicación</b>: hace tareas específicas. <b>De programación</b>: ayuda a crear otros programas.',
        hint: 'La trampa típica: un IDE o un compilador sirven para crear programas.',
        items: [
          ['Sistema operativo', 'Gestiona los demás programas y hace de puente con el hardware.'],
          ['Comunica el software con el hardware', 'Es la definición del software de sistema.'],
          ['Procesador de textos', 'Hace una tarea concreta para el usuario.'],
          ['Navegador web', 'Hace una tarea concreta: navegar.'],
          ['Hace tareas específicas', 'Es la definición del software de aplicación.'],
          ['Compilador', 'Sirve para crear programas, así que es de programación.'],
          ['IDE', 'Es la trampa típica: un IDE es software de programación, no de sistema.'],
          ['Depurador', 'Ayuda a encontrar errores al programar.'],
          ['Ayuda a crear otros programas', 'Es la definición del software de programación.']
        ],
        zones: [
          { id: 'sis', label: 'De sistema', expect: ['Sistema operativo', 'Comunica el software con el hardware'] },
          { id: 'app', label: 'De aplicación', expect: ['Procesador de textos', 'Navegador web', 'Hace tareas específicas'] },
          { id: 'pro', label: 'De programación', expect: ['Compilador', 'IDE', 'Depurador', 'Ayuda a crear otros programas'] }
        ],
        recap: ['De sistema: el sistema operativo. De aplicación: procesador de textos, navegador. De programación: compiladores, IDE y depuradores.']
      },
      {
        t: 'Generaciones de lenguajes', task: 'Elige la generación de cada descripción.',
        how: '<b>1.ª</b> código máquina (binario). <b>2.ª</b> ensamblador. Esas dos son de <b>bajo nivel</b>. <b>3.ª</b> alto nivel, la solución paso a paso (C, C++, C#, Java). <b>4.ª</b> trabajan con grandes conjuntos de datos: BBDD, interfaces, web (SQL, PL/SQL, Unix Shell). <b>5.ª</b> hechos, reglas y restricciones.',
        hint: 'Cuanto más alta la generación, más se aleja del código máquina.',
        tokens: [['Generación', ['1.ª', '2.ª', '3.ª', '4.ª', '5.ª']]],
        slots: [
          { id: 'a', group: 'Generación', txt: 'Código máquina: ceros y unos.', expect: '1.ª', why: 'Es lo más cercano a la máquina.' },
          { id: 'b', group: 'Generación', txt: 'Ensamblador.', expect: '2.ª', why: 'Sigue siendo de bajo nivel, junto con el código máquina.' },
          { id: 'c', group: 'Generación', txt: 'C, C++, C# y Java: alto nivel, la solución se describe paso a paso.', expect: '3.ª', why: 'Lenguajes cercanos a las personas que describen cómo resolver el problema.' },
          { id: 'd', group: 'Generación', txt: 'SQL, PL/SQL y Unix Shell: trabajan con grandes conjuntos de datos.', expect: '4.ª', why: 'Son de 4.ª: bases de datos, interfaces y web.',
            bad: { '3.ª': 'SQL no describe la solución paso a paso como Java: trabaja con grandes conjuntos de datos. Es de 4.ª.' } },
          { id: 'e', group: 'Generación', txt: 'Programas formados por hechos, reglas y restricciones que tiene que cumplir la solución.', expect: '5.ª', why: 'La 5.ª generación describe las condiciones de la solución.' }
        ]
      },
      {
        t: 'Paradigmas', task: 'Pon cada rasgo o ejemplo en su paradigma.', layout: 'tres',
        how: 'El <b>imperativo</b> dice <b>cómo</b> hacerlo, con instrucciones una detrás de otra; dentro están la <b>estructurada</b> y la <b>orientada a objetos</b>. El <b>declarativo</b> dice <b>qué</b> hay que hacer, no cómo (el ejemplo de clase: «balón a Michael»).',
        hint: 'Si habla de objetos, es POO. Si dice qué pero no cómo, es declarativo.',
        items: [
          ['Solo secuencial, selectiva y repetitiva', 'La estructurada solo permite esas tres estructuras.'],
          ['Pascal, C y Fortran', 'Son los ejemplos de programación estructurada.'],
          ['Todo en un único bloque y poca reutilización', 'Es el inconveniente de la estructurada.'],
          ['Objetos que colaboran entre sí', 'Así es un programa orientado a objetos.'],
          ['Gran ventaja: objetos reutilizables', 'Es la ventaja de la POO frente a la estructurada.'],
          ['Ada, C++, VB.NET, Delphi y Java', 'Son los ejemplos de POO de los apuntes.'],
          ['Dices qué hay que hacer, no cómo', 'Es la idea del paradigma declarativo.'],
          ['Balón a Michael (ejemplo de clase)', 'Es el ejemplo de clase: pides el resultado sin explicar los pasos.']
        ],
        zones: [
          { id: 'est', label: 'Estructurada', desc: 'Imperativo', expect: ['Solo secuencial, selectiva y repetitiva', 'Pascal, C y Fortran', 'Todo en un único bloque y poca reutilización'] },
          { id: 'poo', label: 'Orientada a objetos', desc: 'Imperativo', expect: ['Objetos que colaboran entre sí', 'Gran ventaja: objetos reutilizables', 'Ada, C++, VB.NET, Delphi y Java'] },
          { id: 'dec', label: 'Declarativo', expect: ['Dices qué hay que hacer, no cómo', 'Balón a Michael (ejemplo de clase)'] }
        ],
        recap: ['Estructurada: tres estructuras, fácil de leer y mantener, pero todo en un bloque y poca reutilización.', 'POO: objetos reutilizables (Java, C++…).', 'Declarativo: el qué, no el cómo.']
      }
    ],
    final: { repaso: [
      'Un IDE o un compilador son software de programación, no de sistema.',
      'SQL es de 4.ª generación; C, C++, C# y Java, de 3.ª.',
      'Bajo nivel: código máquina y ensamblador. Alto nivel: el resto.',
      'Declarativo: qué, no cómo. Estructurada: secuencial, selectiva y repetitiva.'
    ] }
  },
  {
    id: 'ide', grupo: 'ut12', tag: 'UT2 · Teoría', t: 'El IDE y el equipo de trabajo', sub: 'Qué herramienta usas en cada caso y quién hace qué',
    enun: ['IDE significa Integrated Development Environment (entorno de desarrollo integrado): una aplicación que reúne herramientas para que programes más rápido. También repasas los roles de un equipo de desarrollo.'],
    steps: [
      {
        t: 'Herramientas del IDE', task: 'Elige la herramienta que usas en cada caso.',
        how: '<b>Editor de texto</b>: escribir el código, con autocompletado y analizador léxico. <b>Compilador o intérprete</b>: según el lenguaje. <b>Depurador</b>: ejecutar instrucción a instrucción para encontrar errores. <b>Constructor de interfaces</b>: crear la GUI de forma visual. <b>Control de versiones</b>: Git, trabajo en equipo. <b>Plugins</b>: extensiones.',
        hint: 'Para «instrucción a instrucción» la respuesta es siempre la misma herramienta.',
        tokens: [['Herramienta', ['Editor de texto', 'Compilador o intérprete', 'Depurador', 'Constructor de interfaces', 'Control de versiones', 'Plugins']]],
        slots: [
          { id: 'a', group: 'Herramienta', txt: 'Escribes el código y te aparece el autocompletado.', expect: 'Editor de texto', why: 'El editor trae ayudas como el autocompletado y el analizador léxico.' },
          { id: 'b', group: 'Herramienta', txt: 'Quieres ejecutar el programa instrucción a instrucción para encontrar un error.', expect: 'Depurador', why: 'Es justo para lo que sirve el depurador.' },
          { id: 'c', group: 'Herramienta', txt: 'Diseñas las ventanas del programa colocando botones con el ratón.', expect: 'Constructor de interfaces', why: 'Crea la interfaz gráfica (GUI) de forma visual.' },
          { id: 'd', group: 'Herramienta', txt: 'Trabajas en equipo y compartes el código con Git.', expect: 'Control de versiones', why: 'La integración con un VCS como Git sirve para trabajar en equipo.' },
          { id: 'e', group: 'Herramienta', txt: 'Quieres añadir al IDE una función que no trae.', expect: 'Plugins', why: 'Los plugins son extensiones del IDE.' },
          { id: 'f', group: 'Herramienta', txt: 'Traduces el programa para poder ejecutarlo.', expect: 'Compilador o intérprete', why: 'Según el tipo de lenguaje, el IDE trae uno u otro.' }
        ]
      },
      {
        t: 'Roles del equipo', task: 'Elige el rol que hace cada cosa.',
        how: '<b>Product Owner</b>: actúa en nombre del cliente. <b>Project Manager</b>: gestiona el proyecto (tareas, presupuesto, horas). <b>Tech Lead</b> (analista): lo técnico. <b>Team Lead</b>: las personas y su rendimiento. <b>UX/UI</b>: interfaces pensadas para el usuario. <b>Comercial</b>: necesidades comerciales del cliente.',
        hint: 'Tech Lead es lo técnico; Team Lead, las personas. Product Owner es el cliente; Project Manager, la gestión.',
        tokens: [['Rol', ['Product Owner', 'Project Manager', 'Tech Lead', 'Team Lead', 'Diseñador UX/UI', 'Comercial']]],
        slots: [
          { id: 'a', group: 'Rol', txt: 'Actúa en nombre del cliente y pasa al equipo las tareas para cumplir los requisitos.', expect: 'Product Owner', why: 'El Product Owner representa al cliente.' },
          { id: 'b', group: 'Rol', txt: 'Asigna tareas, presupuesto y horas, y habla con el cliente.', expect: 'Project Manager', why: 'Es quien gestiona el proyecto.',
            bad: { 'Product Owner': 'El Product Owner representa al cliente. Quien reparte tareas, presupuesto y horas es el Project Manager.' } },
          { id: 'c', group: 'Rol', txt: 'Supervisa los requisitos técnicos y de sistema y orienta técnicamente.', expect: 'Tech Lead', why: 'El Tech Lead (analista) se ocupa de lo técnico.',
            bad: { 'Team Lead': 'El Team Lead se ocupa de las personas y su rendimiento. Lo técnico es del Tech Lead.' } },
          { id: 'd', group: 'Rol', txt: 'Vela por el rendimiento del equipo y forma a quien acaba de entrar.', expect: 'Team Lead', why: 'El Team Lead cuida a las personas del equipo.',
            bad: { 'Tech Lead': 'El Tech Lead orienta en lo técnico. El rendimiento y la formación de las personas son del Team Lead.' } },
          { id: 'e', group: 'Rol', txt: 'Diseña las interfaces pensando en el usuario.', expect: 'Diseñador UX/UI', why: 'Interfaces y resultado enfocado al usuario.' },
          { id: 'f', group: 'Rol', txt: 'Recoge las necesidades comerciales del cliente.', expect: 'Comercial', why: 'Es la parte comercial del proyecto.' }
        ]
      },
      {
        t: 'Verdadero o falso', task: 'Separa las frases ciertas de las falsas.', layout: 'dos',
        how: 'Para elegir IDE se mira el <b>sistema operativo</b>, el <b>lenguaje y el framework</b> (no todos los frameworks van con todos los IDE) y las <b>herramientas</b>. Un IDE en la nube (Cloud 9, CodeAnywhere) se usa desde cualquier equipo y navegador, pero tiene menos usabilidad y cuesta dinero.',
        hint: 'Hay tres falsas.',
        items: [
          ['Un IDE puede servir para un lenguaje o para varios', 'Lo dicen los apuntes.'],
          ['Para elegir IDE miras el SO, el lenguaje y el framework', 'Y también las herramientas que trae.'],
          ['Un IDE en la nube se usa desde cualquier navegador', 'Es su ventaja: acceso desde cualquier equipo.'],
          ['Un IDE se puede configurar: ventanas, atajos, parámetros', 'Es muy configurable.'],
          ['Un IDE es software de sistema', 'Es software de programación.'],
          ['Todos los frameworks funcionan con cualquier IDE', 'No todos los frameworks son compatibles con todos los IDE.'],
          ['Un IDE en la nube es más cómodo y más barato', 'Sus inconvenientes son justo esos: menos usabilidad y precio.']
        ],
        zones: [
          { id: 'v', label: 'Verdadero', cls: 'si', expect: ['Un IDE puede servir para un lenguaje o para varios', 'Para elegir IDE miras el SO, el lenguaje y el framework', 'Un IDE en la nube se usa desde cualquier navegador', 'Un IDE se puede configurar: ventanas, atajos, parámetros'] },
          { id: 'f', label: 'Falso', cls: 'no', expect: ['Un IDE es software de sistema', 'Todos los frameworks funcionan con cualquier IDE', 'Un IDE en la nube es más cómodo y más barato'] }
        ],
        recap: ['IDE: software de programación, para uno o varios lenguajes, muy configurable.', 'IDE en la nube: acceso desde cualquier sitio, pero menos usabilidad y precio.']
      }
    ],
    final: { repaso: [
      'IDE = Integrated Development Environment.',
      'Depurador: ejecutar instrucción a instrucción. Editor: autocompletado. Control de versiones: trabajo en equipo.',
      'Product Owner = cliente; Project Manager = gestión. Tech Lead = técnico; Team Lead = personas.'
    ] }
  },
  {
    id: 'bases', grupo: 'ut12', tag: 'UT1 · Cálculo', t: 'Cambios de base', sub: 'Binario, octal y hexadecimal a decimal, y al revés',
    enun: [
      '**A decimal**: numera las posiciones de derecha a izquierda empezando en 0 y suma cada dígito por la base elevada a su posición.',
      '**De decimal a otra base**: divide entre la base una y otra vez y lee los restos de abajo arriba.',
      'En hexadecimal, A = 10, B = 11, C = 12, D = 13, E = 14 y F = 15.'
    ],
    steps: [
      {
        t: 'Binario a decimal', task: 'Pasa 110011 (base 2) a decimal.', lang: 'text',
        how: 'El dígito de la derecha está en la posición 0. Cada posición vale el doble que la anterior: 1, 2, 4, 8, 16, 32… Los ceros no suman nada.',
        hint: 'Hay seis dígitos, así que el de la izquierda está en la posición 5.',
        code: '110011(2) a decimal\n1 × 2⁵ = ⟦a⟧\n1 × 2⁴ = ⟦b⟧\n0 × 2³ = 0\n0 × 2² = 0\n1 × 2¹ = ⟦c⟧\n1 × 2⁰ = ⟦d⟧\nSuma: ⟦t⟧',
        holes: {
          a: { ok: ['32'], que: '1 × 2⁵', bad: { '64': '64 es 2⁶. Las posiciones empiezan en 0 por la derecha: el primer 1 está en la posición 5, y 2⁵ = 32.' } },
          b: { ok: ['16'], que: '1 × 2⁴' },
          c: { ok: ['2'], que: '1 × 2¹' },
          d: { ok: ['1'], que: '1 × 2⁰', bad: { '0': 'Cualquier número elevado a 0 da 1, así que 1 × 2⁰ = 1.' } },
          t: { ok: ['51'], que: 'la suma', why: '32 + 16 + 2 + 1 = 51.' }
        },
        extra: [['64', 'Es 2⁶. La posición de la izquierda es la 5, no la 6.'], ['0', 'Un número elevado a 0 vale 1.']],
        recap: ['110011(2) = 32 + 16 + 2 + 1 = **51**.']
      },
      {
        t: 'Decimal a binario', task: 'Pasa 66 a binario dividiendo entre 2.', lang: 'text',
        how: 'Divides entre 2, apuntas el resto (0 o 1) y sigues con el cociente hasta llegar a 0. El número es la lista de restos <b>leída de abajo arriba</b>.',
        hint: 'Un número par da resto 0 al dividir entre 2; uno impar, resto 1.',
        code: '66 : 2 = 33   resto ⟦r1⟧\n33 : 2 = 16   resto ⟦r2⟧\n16 : 2 = 8    resto 0\n8 : 2 = 4     resto 0\n4 : 2 = 2     resto 0\n2 : 2 = 1     resto 0\n1 : 2 = 0     resto 1\nRestos de abajo arriba: ⟦res⟧',
        holes: {
          r1: { ok: ['0'], que: 'el resto de 66 : 2', why: '66 es par.' },
          r2: { ok: ['1'], que: 'el resto de 33 : 2', why: '33 es impar: 2 × 16 = 32 y sobra 1.' },
          res: { ok: ['1000010'], que: 'el resultado', why: 'Leído desde el último resto hasta el primero.',
            bad: { '0100001': 'Esos son los restos leídos de arriba abajo. Se leen de abajo arriba: el último resto es el primer dígito.' } }
        },
        extra: [['0100001', 'Son los restos en el orden en que salen. Hay que leerlos de abajo arriba.']],
        recap: ['66 = **1000010** en binario. Comprueba: 64 + 2 = 66.']
      },
      {
        t: 'Hexadecimal a decimal', task: 'Pasa A3 (base 16) a decimal.', lang: 'text',
        how: 'Es igual que con binario, pero con potencias de 16. Primero cambia cada letra por su valor: A = 10.',
        hint: 'A está en la posición 1 y 3 en la posición 0.',
        code: 'A3(16) a decimal\nA vale ⟦v⟧\nA × 16¹ = 10 × 16 = ⟦m⟧\n3 × 16⁰ = 3\nSuma: ⟦t⟧',
        holes: {
          v: { ok: ['10'], que: 'el valor de A', why: 'En hexadecimal A vale 10.', bad: { '11': '11 es la B. La A vale 10.' } },
          m: { ok: ['160'], que: 'A × 16¹', why: 'La A está en la posición 1: 10 × 16 = 160.' },
          t: { ok: ['163'], que: 'la suma', why: '160 + 3 = 163.', bad: { '13': 'Has sumado 10 + 3 sin multiplicar la A por 16.' } }
        },
        extra: [['11', 'Es la B.'], ['13', 'Falta multiplicar la A por 16¹.']],
        recap: ['A3(16) = 10 × 16 + 3 = **163**.']
      },
      {
        t: 'Decimal a hexadecimal', task: 'Pasa 1034 a hexadecimal dividiendo entre 16.', lang: 'text',
        how: 'Divides entre 16. Si un resto es 10 o más, se escribe con su letra (10 = A … 15 = F). Lees los restos de abajo arriba.',
        hint: '16 × 64 = 1024, así que 1034 entre 16 da 64 y sobra 10.',
        code: '1034 : 16 = 64   resto ⟦r1⟧\n64 : 16 = 4      resto ⟦r2⟧\n4 : 16 = 0       resto 4\nRestos de abajo arriba: ⟦res⟧',
        holes: {
          r1: { ok: ['A'], que: 'el resto de 1034 : 16', why: 'Sobra 10, que en hexadecimal se escribe A.', bad: { '10': 'Un resto de 10 se escribe con una sola cifra hexadecimal: A.' } },
          r2: { ok: ['0'], que: 'el resto de 64 : 16', why: '64 es justo 4 × 16.' },
          res: { ok: ['40A'], que: 'el resultado', why: 'Leído de abajo arriba: 4, 0, A.', bad: { 'A04': 'Lo has leído de arriba abajo. Se lee de abajo arriba: 40A.' } }
        },
        extra: [['10', 'En hexadecimal cada resto es una sola cifra: 10 se escribe A.'], ['A04', 'Es el orden al revés.']],
        recap: ['1034 = **40A** en hexadecimal. Comprueba: 4 × 256 + 0 × 16 + 10 = 1034.']
      },
      {
        t: 'Octal', task: 'Pasa 193 a octal y 412 (base 8) a decimal.', lang: 'text',
        how: 'Octal es base 8: solo usa las cifras del 0 al 7. Se hace igual que las demás: dividir entre 8 para ir a octal, y potencias de 8 para volver a decimal (8⁰ = 1, 8¹ = 8, 8² = 64).',
        hint: '8 × 24 = 192 y 8² = 64.',
        code: '193 : 8 = 24   resto ⟦r1⟧\n24 : 8 = 3     resto ⟦r2⟧\n3 : 8 = 0      resto 3\n193 en octal: ⟦o⟧\n\n412(8) a decimal\n4 × 8² = ⟦a⟧\n1 × 8¹ = 8\n2 × 8⁰ = 2\nSuma: ⟦s⟧',
        holes: {
          r1: { ok: ['1'], que: 'el resto de 193 : 8', why: '8 × 24 = 192 y sobra 1.' },
          r2: { ok: ['0'], que: 'el resto de 24 : 8', why: '24 es justo 3 × 8.' },
          o: { ok: ['301'], que: '193 en octal', why: 'Restos de abajo arriba: 3, 0, 1.', bad: { '103': 'Lo has leído de arriba abajo. Se lee de abajo arriba: 301.' } },
          a: { ok: ['256'], que: '4 × 8²', why: '8² = 64 y 4 × 64 = 256.', bad: { '32': 'Eso es 4 × 8. El 4 está en la posición 2: 8² = 64.' } },
          s: { ok: ['266'], que: 'la suma', why: '256 + 8 + 2 = 266.' }
        },
        extra: [['103', 'Es el orden al revés.'], ['32', 'Es 4 × 8¹, y el 4 está en la posición 2.']],
        recap: ['193 = **301** en octal.', '412(8) = 256 + 8 + 2 = **266**.']
      }
    ],
    final: { repaso: [
      'A decimal: posiciones desde 0 por la derecha, dígito × base elevada a la posición, y sumar.',
      'De decimal a otra base: dividir entre la base y leer los restos de abajo arriba.',
      'Ejemplos de los apuntes: 110011(2) = 51; 66 = 1000010(2); A3(16) = 163; 1034 = 40A(16); 193 = 301(8); 412(8) = 266.'
    ] }
  },
  /* ====================== UT3 y UT4 ====================== */
  {
    id: 'breakpoint', grupo: 'ut34', tag: 'UT3 · Como la demo', t: 'Qué ves al parar en un breakpoint', sub: 'Breakpoint normal y condicional dentro de un bucle',
    enun: [
      'Es como la primera pregunta de la demo. El programa suma dentro de un bucle y hay un breakpoint en la línea de la suma.',
      'La clave: el depurador se para **antes** de ejecutar la línea marcada.'
    ],
    dado: ['Te dan (C#):', 'java', 'int total = 2;\nfor (int i = 1; i <= 3; i++)\n{\n    total += i * 2;   // ● breakpoint\n}\nConsole.WriteLine(total);'],
    steps: [
      {
        t: 'La traza completa', task: 'Sin depurador: completa cuánto vale total al acabar cada vuelta.', lang: 'text',
        how: 'Antes de razonar con el depurador, sigue el programa a mano. total empieza en 2 y en cada vuelta se le suma i * 2.',
        hint: 'Vuelta 1: se suma 2. Vuelta 2: se suma 4. Vuelta 3: se suma 6.',
        code: 'Antes del bucle: total = 2\ni = 1 → total += 1 * 2 → total = ⟦a⟧\ni = 2 → total += 2 * 2 → total = ⟦b⟧\ni = 3 → total += 3 * 2 → total = ⟦c⟧',
        holes: {
          a: { ok: ['4'], que: 'total tras la vuelta 1', why: '2 + 2 = 4.' },
          b: { ok: ['8'], que: 'total tras la vuelta 2', why: '4 + 4 = 8.' },
          c: { ok: ['14'], que: 'total tras la vuelta 3', why: '8 + 6 = 14. Es lo que escribe Console.WriteLine.', bad: { '12': '12 sale si total empezara en 0. Empieza en 2: 8 + 6 = 14.' } }
        },
        extra: [['12', 'Te has olvidado de que total empieza en 2.'], ['6', 'Es lo que se suma en la vuelta 3, no el total.']],
        recap: ['total vale 4, 8 y 14 al acabar cada vuelta. El programa escribe **14**.']
      },
      {
        t: 'Breakpoint condicional', task: 'El breakpoint tiene la condición i == 3. Elige qué ves en cada momento.',
        how: 'Un breakpoint para <b>antes</b> de ejecutar su línea. Con la condición <code>i == 3</code>, las vueltas 1 y 2 ya se hicieron enteras. Al parar, total lleva lo de esas vueltas; si pulsas <b>Step Over</b>, la línea se ejecuta y ya ves el valor nuevo.',
        hint: 'Al parar: todas las vueltas menos la actual. Después de Step Over: también la actual.',
        tokens: [['Valor', ['1', '2', '3', '4', '6', '8', '11', '14']]],
        slots: [
          { id: 'i', group: 'Valor', txt: 'Valor de **i** al pararse', expect: '3', why: 'Solo para cuando se cumple la condición i == 3.' },
          { id: 'al', group: 'Valor', txt: 'Valor de **total** al pararse', expect: '8', why: 'Ya se sumaron las vueltas 1 y 2 (2 + 2 + 4). La suma de la vuelta 3 todavía no.',
            bad: { '14': 'Es el error típico: contar la línea del breakpoint como ya ejecutada. Al parar, la suma de i = 3 todavía no se ha hecho: total vale 8.',
                   '6': '6 es lo que se va a sumar en esta vuelta (3 * 2), no lo que vale total.' } },
          { id: 'tras', group: 'Valor', txt: 'Valor de **total** tras pulsar Step Over', expect: '14', why: 'Step Over ejecuta la línea marcada: 8 + 6 = 14.',
            bad: { '8': 'Eso es al parar. Step Over ejecuta la línea, así que ya se han sumado los 6 de esta vuelta.', '11': 'Has sumado 3 en vez de 3 * 2.' } }
        ]
      },
      {
        t: 'Breakpoint sin condición', task: 'Quitas la condición, así que para en cada vuelta. Pulsas Continuar cada vez. Elige qué ves.',
        how: '<b>Continuar</b> (F5) reanuda el programa hasta el siguiente breakpoint. Si el breakpoint está dentro de un bucle, el siguiente es la misma línea en la vuelta siguiente. Si ya no quedan vueltas, el programa sigue hasta el final.',
        hint: 'En cada parada, total lleva lo de las vueltas anteriores.',
        tokens: [['total', ['2', '4', '6', '8', '14']], ['Qué pasa', ['Para otra vez en la suma', 'Termina y escribe 14', 'Termina sin escribir nada']]],
        slots: [
          { id: 'p1', group: 'total', txt: 'Primera parada (i = 1)', expect: '2', why: 'Todavía no se ha sumado nada: total vale lo del principio.',
            bad: { '4': 'Al parar, la suma de i = 1 no se ha hecho. total sigue en 2.' } },
          { id: 'p2', group: 'total', txt: 'Pulsas Continuar (i = 2)', expect: '4', why: 'Se ha hecho la vuelta 1: 2 + 2 = 4.' },
          { id: 'p3', group: 'total', txt: 'Pulsas Continuar otra vez (i = 3)', expect: '8', why: 'Se han hecho las vueltas 1 y 2: 4 + 4 = 8.' },
          { id: 'p4', group: 'Qué pasa', txt: 'Pulsas Continuar una vez más', expect: 'Termina y escribe 14', why: 'Se ejecuta la vuelta 3 (8 + 6), el bucle acaba y no queda ningún breakpoint por delante.',
            bad: { 'Para otra vez en la suma': 'Después de i = 3 el bucle termina (i <= 3 ya no se cumple): no vuelve a pasar por el breakpoint.' } }
        ]
      }
    ],
    final: { repaso: [
      'El breakpoint para antes de ejecutar su línea: al parar ves el valor sin esa línea; tras Step Over, con ella.',
      'Con i == 3 (o «recuento de visitas = 3») las vueltas anteriores ya se ejecutaron.',
      'Continuar corre hasta el siguiente breakpoint; en un bucle, es la vuelta siguiente.'
    ] }
  },
  {
    id: 'pila', grupo: 'ut34', tag: 'UT3 · Como la demo', t: 'Into, Over, Out y la pila de llamadas', sub: 'Moverte entre métodos y saber quién llamó a quién',
    enun: [
      'Un programa de facturas llama a varios métodos, uno dentro de otro: **Main** llama a **Exportar**, Exportar llama a **CalcularFactura** y CalcularFactura llama a **Redondear**.',
      'Hay un breakpoint dentro de Redondear y la ejecución está ahí parada.'
    ],
    steps: [
      {
        t: 'La pila de llamadas', task: 'Completa la ventana Pila de llamadas tal como la ves, de arriba abajo.', lang: 'text',
        how: 'La <b>pila de llamadas</b> muestra las llamadas que siguen en curso. <b>Arriba</b> está el método en el que estás parado; justo debajo, el que lo llamó; y <b>abajo del todo, Main</b>.',
        hint: 'El último método llamado va arriba.',
        code: 'Pila de llamadas\n⟦p1⟧   ← arriba\n⟦p2⟧\n⟦p3⟧\n⟦p4⟧   ← abajo',
        holes: {
          p1: { ok: ['Redondear'], que: 'el marco de arriba', why: 'Es el método en el que estás parado.',
            bad: { 'Main': 'Main va abajo del todo: es el primero que se llamó. Arriba va el método en el que estás parado.' } },
          p2: { ok: ['CalcularFactura'], que: 'el segundo marco', why: 'Llamó a Redondear.' },
          p3: { ok: ['Exportar'], que: 'el tercer marco', why: 'Llamó a CalcularFactura.' },
          p4: { ok: ['Main'], que: 'el marco de abajo', why: 'Es donde empieza todo.' }
        },
        recap: ['De arriba abajo: **Redondear**, **CalcularFactura**, **Exportar** y **Main**. Cada marco lo llamó el que tiene justo debajo.']
      },
      {
        t: 'Leer la pila', task: 'Responde mirando la pila.',
        how: 'Cada marco lo llamó el que tiene <b>justo debajo</b>. Si eliges un marco en la pila, ves las variables locales de ese método. <b>Step Out</b> termina el método actual y vuelve al que lo llamó.',
        hint: 'Para el llamador directo, baja un solo marco.',
        tokens: [['Método', ['Main', 'Exportar', 'CalcularFactura', 'Redondear']]],
        slots: [
          { id: 'a', group: 'Método', txt: 'Método en el que está parada la ejecución', expect: 'Redondear', why: 'El marco de arriba es el método en el que estás.' },
          { id: 'b', group: 'Método', txt: 'Marco que eliges para ver las variables del método que **llamó directamente** a Redondear', expect: 'CalcularFactura', why: 'El llamador directo es el marco que queda justo debajo.',
            bad: { 'Main': 'Main está abajo del todo, pero no llamó a Redondear. El llamador directo es el marco de justo debajo: CalcularFactura.', 'Exportar': 'Exportar llamó a CalcularFactura, no a Redondear.' } },
          { id: 'c', group: 'Método', txt: 'Método que llamó a CalcularFactura', expect: 'Exportar', why: 'Está justo debajo de CalcularFactura.' },
          { id: 'd', group: 'Método', txt: 'Método en el que acabas si pulsas **Step Out dos veces**', expect: 'Exportar', why: 'El primer Step Out termina Redondear y vuelve a CalcularFactura; el segundo termina CalcularFactura y vuelve a Exportar.',
            bad: { 'CalcularFactura': 'Ahí acabas con un solo Step Out. El segundo termina CalcularFactura y vuelve a Exportar.' } }
        ]
      },
      {
        t: '¿Qué botón pulsas?', task: 'Elige el botón para cada situación.',
        how: '<b>Step Into</b> (F11): avanza y, si hay una llamada, entra en el método. <b>Step Over</b> (F10): ejecuta la línea entera sin entrar. <b>Step Out</b> (Mayús+F11): termina el método y vuelve al que lo llamó. <b>Continuar</b> (F5): sigue hasta el siguiente breakpoint. Into entra, Over pasa por encima y Out sale.',
        hint: 'Para mirar un método por dentro y volver, hacen falta dos botones.',
        tokens: [['Botón', ['Step Into', 'Step Over', 'Step Out', 'Continuar', 'Step Into y Step Out', 'Step Over y Step Out']]],
        slots: [
          { id: 'a', group: 'Botón', txt: 'Estás en `resultado = Calcular(5);` y quieres ver las variables de dentro de Calcular y luego volver.', expect: 'Step Into y Step Out', why: 'Step Into entra en el método y Step Out lo termina y vuelve al que lo llamó.',
            bad: { 'Step Over y Step Out': 'Step Over ejecuta Calcular entera sin entrar, así que no verías sus variables.' } },
          { id: 'b', group: 'Botón', txt: 'Estás en `int r = Calcular(5);`, sabes que Calcular funciona y solo quieres ver r en la línea siguiente.', expect: 'Step Over', why: 'Ejecuta la llamada entera sin entrar y se para en la línea siguiente, con r ya asignado.',
            bad: { 'Step Into': 'Step Into te metería dentro de Calcular, y ya sabes que funciona.' } },
          { id: 'c', group: 'Botón', txt: 'Hay breakpoints en las líneas 10 y 40. Estás en la 10 y quieres llegar a la 40 sin ir línea a línea.', expect: 'Continuar', why: 'Continuar (F5) corre hasta el siguiente breakpoint.',
            bad: { 'Step Over': 'Step Over avanza solo una línea.' } },
          { id: 'd', group: 'Botón', txt: 'Estás dentro de un método que no te interesa y quieres volver al que lo llamó.', expect: 'Step Out', why: 'Termina el método actual y sale al que lo llamó.' },
          { id: 'e', group: 'Botón', txt: 'Estás en una línea que llama a un método y quieres ver qué pasa dentro.', expect: 'Step Into', why: 'Entra en el método llamado.' }
        ]
      }
    ],
    final: { repaso: [
      'Pila: arriba el método actual, justo debajo quien lo llamó, abajo del todo Main. Solo muestra llamadas en curso.',
      'Into entra, Over pasa por encima y Out sale. Ver un método por dentro y volver: Into y luego Out.',
      'Continuar va hasta el siguiente breakpoint.'
    ] }
  },
  {
    id: 'fallo', grupo: 'ut34', tag: 'UT3 · Como la demo', t: 'Buscar el fallo con el depurador', sub: 'La división entera y cómo usar los breakpoints para descartar',
    enun: ['Un programa calcula el porcentaje de aprobados y siempre sale 0. Con el depurador vas a ver por qué y a arreglarlo.'],
    dado: ['Te dan (C#):', 'java', 'int aprobados = 7;\nint total = 10;\ndouble porcentaje = aprobados / total * 100;   // sale 0\nConsole.WriteLine(porcentaje);'],
    steps: [
      {
        t: 'Inspeccionar la expresión', task: 'Escribes cada expresión en la ventana de inspección. Elige qué valor ves.',
        how: 'La división depende del tipo de los <b>operandos</b>, no de la variable donde se guarda. <code>int / int</code> da int aunque lo guardes en double (en los apuntes, 20 / 3 = 6). Se ve inspeccionando la expresión.',
        hint: '7 / 10 entre enteros: ¿cuántas veces cabe 10 en 7?',
        tokens: [['Valor', ['0', '0,7', '7', '70']]],
        slots: [
          { id: 'a', group: 'Valor', txt: '`aprobados / total`', expect: '0', why: 'Los dos son int: 7 / 10 entre enteros da 0 y se pierden los decimales.',
            bad: { '0,7': 'Daría 0,7 si uno de los dos fuera double. Entre dos int la división es entera: 0.' } },
          { id: 'b', group: 'Valor', txt: '`aprobados / total * 100`', expect: '0', why: '0 * 100 sigue siendo 0. Que porcentaje sea double no cambia nada: recibe el resultado ya calculado.',
            bad: { '70': 'Primero se hace 7 / 10 entre int, que da 0, y 0 * 100 = 0.' } },
          { id: 'c', group: 'Valor', txt: '`(double)aprobados / total * 100`', expect: '70', why: 'Al convertir un operando a double la división ya no es entera: 0,7 * 100 = 70.' }
        ]
      },
      {
        t: 'Arreglarlo', task: 'Elige la línea que da 70.', lang: 'java',
        how: 'Hay que convertir un operando <b>antes</b> de dividir: <code>(double)aprobados / total</code>. Si conviertes el resultado de la división, ya es tarde: el 0 ya está calculado.',
        hint: 'El cambio de tipo tiene que afectar a la división, no a lo que sale de ella.',
        code: 'int aprobados = 7;\nint total = 10;\ndouble porcentaje = ⟦fix⟧;',
        holes: {
          fix: { ok: ['(double)aprobados / total * 100'], que: 'la expresión', why: 'aprobados pasa a double, la división da 0,7 y por 100 da 70.' }
        },
        extra: [
          ['(double)(aprobados / total) * 100', 'El paréntesis hace primero la división entera (0) y luego convierte ese 0 a double: sigue dando 0.'],
          ['aprobados / total * 100.0', 'La división va antes que la multiplicación: 7 / 10 entre int ya da 0.'],
          ['(int)aprobados / total * 100', 'aprobados ya era int: no cambia nada.']
        ]
      },
      {
        t: 'Qué te dice el depurador', task: 'Lee cada situación y elige la respuesta.',
        how: 'Un breakpoint sirve para dos cosas: ver el estado del programa y <b>descartar errores</b>: si llegas bien a él, lo anterior no ha fallado. Si no se para, la ejecución no pasó por esa línea. Un <b>breakpoint condicional</b> solo para cuando se cumple la condición. Para ver una variable rápido, deja el ratón encima.',
        hint: 'La pila de llamadas enseña métodos, no valores.',
        tokens: [['Respuesta', ['Nunca pasó por esa línea', 'El fallo está después de la 50', 'El fallo está antes de la 50', 'Breakpoint con condición n < 0', 'Ratón encima de la variable', 'Mirar la pila de llamadas']]],
        slots: [
          { id: 'a', group: 'Respuesta', txt: 'Pones un breakpoint en la línea 20 y el programa termina sin pararse.', expect: 'Nunca pasó por esa línea', why: 'Un breakpoint solo para si la ejecución llega a su línea. Puede ser un if falso o un método que no se llama.' },
          { id: 'b', group: 'Respuesta', txt: 'El programa llega bien al breakpoint de la línea 50 y el error sale después.', expect: 'El fallo está después de la 50', why: 'Llegar bien a un breakpoint descarta errores en lo que se ejecutó antes.',
            bad: { 'El fallo está antes de la 50': 'Si hubiera fallado antes, no habría llegado bien a la línea 50. Hay que buscar a partir de ahí.' } },
          { id: 'c', group: 'Respuesta', txt: 'Un método se llama miles de veces y solo falla cuando recibe un n negativo.', expect: 'Breakpoint con condición n < 0', why: 'Para justo en el caso que falla, sin pasar una a una por las llamadas buenas.' },
          { id: 'd', group: 'Respuesta', txt: 'Estás parado y quieres saber ya cuánto vale contador, que está en la línea de al lado.', expect: 'Ratón encima de la variable', why: 'Al dejar el cursor sobre una variable ves su valor.',
            bad: { 'Mirar la pila de llamadas': 'La pila muestra llamadas, no valores de variables.' } }
        ]
      }
    ],
    final: { repaso: [
      'int / int da int aunque se guarde en double. Se arregla con (double)a / b.',
      '(double)(a / b) no sirve: convierte un resultado que ya es entero.',
      'Si no para en un breakpoint, la ejecución no pasó por ahí. Si llega bien, el fallo está después.',
      'Para un caso concreto, breakpoint condicional.'
    ] }
  },
  {
    id: 'commit', grupo: 'ut34', tag: 'UT4 · Como la demo', t: 'Qué entra en un commit', sub: 'Modificado, preparado y confirmado; diff, restore, revert y compañía',
    enun: [
      'Git guarda en un commit lo que **preparaste** con `git add`, tal como estaba en ese momento.',
      'Caso de la demo: haces `git add A.cs`, editas B.cs sin prepararlo y vuelves a cambiar A.cs. Después haces `git commit`.'
    ],
    steps: [
      {
        t: 'Los tres estados', task: 'Coloca cada frase y cada fichero del caso en su estado, justo antes del commit.', layout: 'tres',
        how: '<b>Modificado</b>: lo has cambiado, pero no está preparado ni confirmado. <b>Preparado</b> (staged): marcado con <code>git add</code> para el próximo commit; vive en la staging area. <b>Confirmado</b>: guardado en el repositorio local (la carpeta oculta .git).',
        hint: 'Lo que cambias después del git add vuelve a estar solo modificado.',
        items: [
          ['Lo has cambiado, sin más', 'Es el estado modificado.'],
          ['Marcado para el próximo commit', 'Es lo que hace git add.'],
          ['Guardado en el repositorio local', 'Es lo que hace git commit.'],
          ['Vive en la staging area', 'El área de preparación guarda lo que irá en el próximo commit.'],
          ['Vive en la carpeta oculta .git', 'El repositorio guarda los metadatos y las versiones.'],
          ['B.cs, editado y sin git add', 'Nunca lo preparaste.'],
          ['A.cs tal como estaba en el git add', 'Esa foto de A.cs es la que está preparada.'],
          ['La segunda edición de A.cs', 'La hiciste después del git add, así que no está preparada.']
        ],
        zones: [
          { id: 'mod', label: 'Modificado', expect: ['Lo has cambiado, sin más', 'B.cs, editado y sin git add', 'La segunda edición de A.cs'] },
          { id: 'pre', label: 'Preparado', expect: ['Marcado para el próximo commit', 'Vive en la staging area', 'A.cs tal como estaba en el git add'] },
          { id: 'con', label: 'Confirmado', expect: ['Guardado en el repositorio local', 'Vive en la carpeta oculta .git'] }
        ],
        recap: ['Antes del commit: A.cs (la versión del git add) está preparado; B.cs y la segunda edición de A.cs, solo modificados.']
      },
      {
        t: 'Haces el commit', task: 'Elige qué pasa con cada cosa al hacer git commit.',
        how: 'El commit guarda lo preparado <b>en el momento del git add</b>. Lo editado después y lo que no añadiste queda fuera. Sin <code>git add</code> no se confirma nada.',
        hint: 'Solo entra lo que estaba en la staging area.',
        tokens: [['Commit', ['Entra en el commit', 'Queda fuera']], ['Qué pasa', ['No se confirma nada', 'Se confirma Main.cs']]],
        slots: [
          { id: 'a', group: 'Commit', txt: 'A.cs tal como estaba en el git add', expect: 'Entra en el commit', why: 'Es lo que estaba preparado.' },
          { id: 'b', group: 'Commit', txt: 'B.cs', expect: 'Queda fuera', why: 'Nunca hiciste git add de B.cs: sigue modificado y sin preparar.',
            bad: { 'Entra en el commit': 'Un commit sin opciones no coge ficheros que no has preparado. B.cs se queda fuera.' } },
          { id: 'c', group: 'Commit', txt: 'La segunda edición de A.cs', expect: 'Queda fuera', why: 'El commit guarda la foto de A.cs del git add. Lo que cambiaste después queda fuera.',
            bad: { 'Entra en el commit': 'Es el error típico: el git add guardó la versión de ese momento. La edición posterior no está preparada.' } },
          { id: 'd', group: 'Qué pasa', txt: 'Otro caso: modificas Main.cs, **no** haces git add y ejecutas `git commit -m "arreglo"`.', expect: 'No se confirma nada', why: 'git commit solo guarda lo preparado. Git avisa de que no hay nada preparado.' }
        ]
      },
      {
        t: 'Mirar y deshacer', task: 'Elige el comando para cada situación.',
        how: '<code>git diff</code>: trabajo frente a preparado. <code>git diff HEAD</code>: trabajo frente al último commit. <code>git restore &lt;f&gt;</code>: descarta cambios del fichero. <code>git restore --staged &lt;f&gt;</code>: deshace el git add. <code>--amend</code>: cambia el mensaje del último commit. <code>git revert</code>: deshace un commit con otro nuevo, sin borrar historial. <code>git reset --hard</code>: borra todo lo posterior, muy peligroso. <code>.gitignore</code>: lo que Git no debe controlar.',
        hint: 'Si ya está compartido, nunca borres historial.',
        tokens: [['Comando', ['git diff', 'git diff HEAD', 'git restore <f>', 'git restore --staged <f>', 'git commit --amend', 'git revert', 'git reset --hard', '.gitignore']]],
        slots: [
          { id: 'a', group: 'Comando', txt: 'Ver en qué se diferencia tu trabajo de lo que ya preparaste.', expect: 'git diff', why: 'git diff compara el directorio de trabajo con la staging area.',
            bad: { 'git diff HEAD': 'git diff HEAD compara tu trabajo con el último commit, no con lo preparado.' } },
          { id: 'b', group: 'Comando', txt: 'Ver en qué se diferencia tu trabajo del último commit.', expect: 'git diff HEAD', why: 'HEAD es la última versión confirmada.' },
          { id: 'c', group: 'Comando', txt: 'Hiciste git add de Config.cs por error y quieres sacarlo del staging sin perder los cambios.', expect: 'git restore --staged <f>', why: 'Deshace el git add y deja los cambios en el fichero.',
            bad: { 'git restore <f>': 'Sin --staged descartarías los cambios del fichero, y los quieres conservar.' } },
          { id: 'd', group: 'Comando', txt: 'Main.cs tiene cambios sin preparar que no te gustan y quieres dejarlo como en el último commit.', expect: 'git restore <f>', why: 'Descarta los cambios del directorio de trabajo.',
            bad: { 'git restore --staged <f>': 'Con --staged solo lo sacarías del staging; los cambios seguirían en el fichero.' } },
          { id: 'e', group: 'Comando', txt: 'Escribiste mal el mensaje del último commit y aún no has hecho push.', expect: 'git commit --amend', why: '--amend cambia el mensaje del último commit. Es seguro porque todavía no está compartido.' },
          { id: 'f', group: 'Comando', txt: 'Subiste un commit con un error y tus compañeros ya lo descargaron.', expect: 'git revert', why: 'revert crea un commit nuevo que deshace el anterior sin borrar historial.',
            bad: { 'git reset --hard': 'reset --hard borra todo lo posterior y reescribe la rama: en un repositorio compartido rompe el historial de los demás.' } },
          { id: 'g', group: 'Comando', txt: 'git status te enseña siempre las carpetas bin/ y obj/ como nuevas.', expect: '.gitignore', why: 'Ahí pones lo que Git no debe controlar; en .NET, bin/ y obj/.' }
        ]
      }
    ],
    final: { repaso: [
      'El commit guarda lo preparado en el momento del git add. Lo editado después y lo no añadido queda fuera.',
      'Sin git add no se confirma nada.',
      'git diff = trabajo frente a preparado; git diff HEAD = trabajo frente al último commit.',
      'restore descarta; restore --staged deshace el add; --amend corrige el mensaje sin push; revert si ya está compartido.'
    ] }
  },
  {
    id: 'ramas', grupo: 'ut34', tag: 'UT4 · Como la demo', t: 'Ramas, remoto y conflictos', sub: 'branch, merge, fetch, pull, push y pull request',
    enun: ['Casos de ramas y de GitHub como los de la demo. Recuerda: `git merge` trae los cambios de la rama que nombras **a la rama en la que estás**.'],
    steps: [
      {
        t: 'Ramas', task: 'Elige la respuesta de cada caso.',
        how: '<code>git branch nueva</code> crea la rama, pero <b>no te cambia</b> a ella. <code>git checkout -b nueva</code> la crea y se cambia. Para llevar feature a main: <code>git checkout main</code> y después <code>git merge feature</code>.',
        hint: 'Después de git branch sigues en la misma rama.',
        tokens: [['Rama', ['En main', 'En nueva', 'En las dos']], ['Órdenes', ['checkout main + merge feature', 'merge main estando en feature']]],
        slots: [
          { id: 'a', group: 'Rama', txt: 'Estás en main, haces `git branch nueva`, editas un fichero y haces commit. ¿Dónde queda el commit?', expect: 'En main', why: 'git branch solo crea la rama; sigues en main.',
            bad: { 'En nueva': 'Seguías en main: git branch solo crea la rama. Para crearla y cambiarte a la vez, git checkout -b nueva.' } },
          { id: 'b', group: 'Órdenes', txt: 'Quieres que main reciba los cambios de feature.', expect: 'checkout main + merge feature', why: 'Te pones en la rama de destino (main) y fusionas feature.',
            bad: { 'merge main estando en feature': 'Así feature recibiría los cambios de main: justo al revés.' } }
        ]
      },
      {
        t: 'El repositorio remoto', task: 'Elige qué pasa o qué haces en cada caso.',
        how: '<code>fetch</code> descarga los cambios a la rama espejo (origin/main) <b>sin fusionarlos</b>: tu rama no cambia. <code>pull</code> = fetch + merge. <code>push</code> sube tus commits. origin/main solo cambia con fetch, pull o push. Clon y original son independientes.',
        hint: 'Confundir fetch con pull es el fallo típico.',
        tokens: [['Respuesta', ['Solo cambia origin/main', 'Se fusiona en tu rama', 'main va 2 por delante', 'origin/main va 2 por delante', 'Nada hasta push y pull', 'Pull, resolver y push']]],
        slots: [
          { id: 'a', group: 'Respuesta', txt: 'Estás en feature y haces `git fetch origin`. Una compañera ya subió un commit a main.', expect: 'Solo cambia origin/main', why: 'fetch actualiza las referencias del remoto y no integra nada en tu rama.',
            bad: { 'Se fusiona en tu rama': 'Eso lo hace pull (fetch + merge). fetch solo actualiza origin/main.' } },
          { id: 'b', group: 'Respuesta', txt: 'Estás en main y haces `git pull origin main`. Hay un commit nuevo y no hay conflictos.', expect: 'Se fusiona en tu rama', why: 'pull = fetch + merge: actualiza origin/main y lo fusiona en tu main.' },
          { id: 'c', group: 'Respuesta', txt: 'Haces dos commits en main y no haces push. ¿Cómo quedan main y origin/main?', expect: 'main va 2 por delante', why: 'Tus commits están solo en local hasta que los subas.',
            bad: { 'origin/main va 2 por delante': 'Es al revés: los commits nuevos están en tu main, y origin/main no cambia sin push.' } },
          { id: 'd', group: 'Respuesta', txt: 'Un compañero clona tu repositorio y hace tres commits en su copia. ¿Qué ves en el tuyo?', expect: 'Nada hasta push y pull', why: 'Los commits viajan con push (al remoto) y con pull o fetch (desde el remoto).' },
          { id: 'e', group: 'Respuesta', txt: 'Haces push y GitHub lo rechaza porque el remoto tiene commits que tú no tienes.', expect: 'Pull, resolver y push', why: 'Siempre pull antes de push: traes lo de los demás, resuelves si hay conflicto y subes.' }
        ]
      },
      {
        t: 'Resolver un conflicto', task: 'Estás en feature, haces git merge main y hay un conflicto en Index.cs. Necesitas partes de las dos versiones. Ordena los pasos.', lang: 'text', prose: true,
        how: 'Hay conflicto cuando las dos ramas cambiaron la misma parte de un fichero. Git no sabe cuál es la buena: lo resuelves a mano, quitas las marcas <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code>, <code>=======</code> y <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code>, pruebas, y Git no lo da por resuelto hasta que haces <code>git add</code>.',
        hint: 'Git sigue viendo el fichero como no fusionado hasta que lo preparas.',
        code: '1. ⟦k1⟧\n2. ⟦k2⟧\n3. ⟦k3⟧\n4. ⟦k4⟧\n5. ⟦k5⟧',
        holes: {
          k1: { ok: ['Combinar a mano las partes que hacen falta'], que: 'el paso 1' },
          k2: { ok: ['Borrar las marcas <<<<<<< ======= >>>>>>>'], que: 'el paso 2' },
          k3: { ok: ['Probar que funciona'], que: 'el paso 3' },
          k4: { ok: ['git add Index.cs'], que: 'el paso 4', bad: { 'git commit para cerrar el merge': 'Sin git add, Git sigue viendo Index.cs como no fusionado. Primero se prepara y luego se confirma.' } },
          k5: { ok: ['git commit para cerrar el merge'], que: 'el paso 5' }
        },
        extra: [
          ['Quedarte siempre con todo lo de main', 'Necesitas partes de las dos versiones: perderías lo tuyo.'],
          ['git push sin hacer git add', 'Git sigue viendo el fichero como no fusionado.']
        ],
        recap: ['Combinar, quitar marcas, probar, **git add** y commit del merge.']
      },
      {
        t: 'Contribuir sin permiso', task: 'Quieres mejorar un repositorio público de otra persona y no eres colaborador. Ordena los pasos.', lang: 'text', prose: true,
        how: 'Si eres <b>colaborador</b>: clonas, confirmas y haces push (siempre pull antes de push). Si <b>no tienes permiso</b>: haces un <b>fork</b> (una copia en tu cuenta), lo clonas, creas una rama, haces commits, push a tu fork y abres un <b>pull request</b> para que el dueño revise e integre.',
        hint: 'No puedes hacer push al repositorio de otra persona: primero necesitas tu copia en GitHub.',
        code: '1. ⟦f1⟧\n2. ⟦f2⟧\n3. ⟦f3⟧\n4. ⟦f4⟧\n5. ⟦f5⟧\n6. ⟦f6⟧',
        holes: {
          f1: { ok: ['Hacer un fork'], que: 'el paso 1', bad: { 'Clonar tu fork': 'Para clonar tu fork, antes tiene que existir: primero el fork.' } },
          f2: { ok: ['Clonar tu fork'], que: 'el paso 2' },
          f3: { ok: ['Crear una rama'], que: 'el paso 3' },
          f4: { ok: ['Hacer commits'], que: 'el paso 4' },
          f5: { ok: ['Push a tu fork'], que: 'el paso 5' },
          f6: { ok: ['Abrir un pull request'], que: 'el paso 6' }
        },
        extra: [['Push al repositorio original', 'No eres colaborador: no tienes permiso para subir ahí.']],
        recap: ['Fork, clonar, rama, commits, push al fork y **pull request**.']
      }
    ],
    final: { repaso: [
      'git branch crea pero no cambia de rama. Para llevar feature a main: checkout main y merge feature.',
      'fetch solo mueve origin/main; pull = fetch + merge. Push rechazado: pull, resolver y push.',
      'Conflicto: combinar, quitar marcas, probar, git add y commit.',
      'Sin permiso: fork y pull request.'
    ] }
  },
  {
    id: 'scrum', grupo: 'ut34', tag: 'UT4 · Como la demo', t: 'Scrum: quién decide y dónde se trata', sub: 'Roles, pila del producto, daily, revisión y retrospectiva',
    enun: ['Scrum trabaja con una lista priorizada de tareas (la **pila del producto**) y en **sprints** de duración fija. Aquí repasas quién decide cada cosa y en qué momento se trata cada problema.'],
    steps: [
      {
        t: 'Los tres roles', task: 'Pon cada función en su rol.', layout: 'tres',
        how: '<b>Product Owner</b>: decide <b>qué</b> se hace y en qué orden; tiene la visión y es el responsable de la pila del producto. <b>Scrum Master</b>: guía al equipo para seguir Scrum, sin autoridad sobre nadie; dirige la daily. <b>Equipo de desarrollo</b>: decide <b>cómo</b> hacerlo; entre 4 y 8 personas.',
        hint: 'El PO dice el qué; el equipo, el cómo.',
        items: [
          ['Decide qué se hace y en qué orden', 'Es el papel del Product Owner.'],
          ['Es el responsable de la pila del producto', 'La crea y la prioriza el Product Owner.'],
          ['Tiene la visión del producto', 'El ciclo empieza con la visión del Product Owner.'],
          ['Guía al equipo para seguir Scrum', 'Es el papel del Scrum Master.'],
          ['No tiene autoridad sobre los demás', 'El Scrum Master guía, no manda.'],
          ['Dirige la daily', 'La reunión diaria la dirige el Scrum Master.'],
          ['Ayuda a quitar impedimentos', 'Cuando alguien está bloqueado, el Scrum Master le ayuda.'],
          ['Decide cómo hacer lo que pide el PO', 'Es el papel del equipo de desarrollo.'],
          ['Entre 4 y 8 personas', 'Es el tamaño del equipo de desarrollo.'],
          ['Decide en qué clases se divide una función', 'Es el cómo, así que lo decide el equipo, no el PO.']
        ],
        zones: [
          { id: 'po', label: 'Product Owner', expect: ['Decide qué se hace y en qué orden', 'Es el responsable de la pila del producto', 'Tiene la visión del producto'] },
          { id: 'sm', label: 'Scrum Master', expect: ['Guía al equipo para seguir Scrum', 'No tiene autoridad sobre los demás', 'Dirige la daily', 'Ayuda a quitar impedimentos'] },
          { id: 'eq', label: 'Equipo de desarrollo', expect: ['Decide cómo hacer lo que pide el PO', 'Entre 4 y 8 personas', 'Decide en qué clases se divide una función'] }
        ],
        recap: ['El PO decide qué y en qué orden. El equipo decide cómo. El Scrum Master guía el proceso y dirige la daily, sin mandar.']
      },
      {
        t: '¿Dónde se trata?', task: 'Elige dónde va cada problema.',
        how: 'La <b>revisión</b> mira el producto con el cliente: sus cambios van a la <b>pila del producto</b>. La <b>retrospectiva</b> mira cómo trabaja el equipo. Dentro del sprint <b>no se cambian objetivos ni personas</b>: lo nuevo va a la pila del producto. Lo que bloquea a alguien se cuenta en la daily como impedimento.',
        hint: '¿Es del producto o de cómo trabaja el equipo?',
        tokens: [['Dónde', ['Pila del producto', 'Retrospectiva', 'Impedimento en la daily', 'Cambiar el objetivo del sprint']]],
        slots: [
          { id: 'a', group: 'Dónde', txt: 'En la revisión, el cliente pide poder exportar el informe a PDF.', expect: 'Pila del producto', why: 'Lo que cambia el producto va a la pila del producto y el PO lo prioriza.' },
          { id: 'b', group: 'Dónde', txt: 'Al cerrar el sprint notáis que las dailys siempre empiezan tarde.', expect: 'Retrospectiva', why: 'Es una mejora del proceso. La revisión es para el producto.' },
          { id: 'c', group: 'Dónde', txt: 'Las revisiones de código se os acumulan al final del sprint.', expect: 'Retrospectiva', why: 'También es cómo trabaja el equipo.',
            bad: { 'Pila del producto': 'No cambia el producto, cambia cómo trabajáis. Va a la retrospectiva.' } },
          { id: 'd', group: 'Dónde', txt: 'A mitad de sprint el cliente pide con urgencia una función nueva.', expect: 'Pila del producto', why: 'Va a la pila del producto para otro sprint.',
            bad: { 'Cambiar el objetivo del sprint': 'Dentro del sprint no se cambian objetivos ni personas. Lo nuevo va a la pila del producto y el PO lo prioriza.' } },
          { id: 'e', group: 'Dónde', txt: 'Una programadora lleva dos días sin acceso a la base de datos de pruebas.', expect: 'Impedimento en la daily', why: '«¿Qué me lo impide?» es una de las tres preguntas, y el Scrum Master ayuda a quitarlo.' }
        ]
      },
      {
        t: 'La daily', task: 'Completa la ficha de la reunión diaria.', lang: 'text', prose: true,
        how: 'La <b>Daily Scrum</b> dura <b>15 minutos</b>, siempre a la misma hora y en el mismo sitio, con todo el equipo, y la dirige el Scrum Master. Se responden tres preguntas. Si se alarga discutiendo un diseño, el detalle técnico se trata aparte.',
        hint: 'Las tres preguntas miran a ayer, a hoy y a lo que te frena.',
        code: 'Daily Scrum\nDuración: ⟦d⟧\nCuándo y dónde: ⟦w⟧\nLa dirige: ⟦q⟧\nPregunta: ⟦p1⟧\nPregunta: ⟦p2⟧\nPregunta: ⟦p3⟧',
        holes: {
          d: { ok: ['15 minutos'], que: 'la duración', why: 'Es corta a propósito.', bad: { '45 minutos': 'La daily dura 15 minutos. Los detalles técnicos se tratan aparte.' } },
          w: { ok: ['Misma hora y mismo sitio'], que: 'cuándo y dónde', why: 'Siempre igual, para que sea un hábito.' },
          q: { ok: ['El Scrum Master'], que: 'quién la dirige', why: 'La dirige el Scrum Master.', bad: { 'El Product Owner': 'El PO decide qué se hace, pero la daily la dirige el Scrum Master.' } },
          p1: { ok: ['¿Qué hice ayer?'], que: 'una de las preguntas', set: 'p' },
          p2: { ok: ['¿Qué haré hoy?'], que: 'una de las preguntas', set: 'p' },
          p3: { ok: ['¿Qué me lo impide?'], que: 'una de las preguntas', set: 'p' }
        },
        extra: [
          ['45 minutos', 'La daily dura 15 minutos.'],
          ['El Product Owner', 'La daily la dirige el Scrum Master.'],
          ['¿Qué quiere el cliente?', 'Eso es cosa del PO y de la revisión, no de la daily.']
        ],
        recap: ['15 minutos, misma hora y sitio, todo el equipo, dirigida por el Scrum Master.', 'Tres preguntas: ¿qué hice ayer?, ¿qué haré hoy?, ¿qué me lo impide?']
      }
    ],
    final: { repaso: [
      'El PO decide qué y en qué orden (pila del producto). El equipo decide cómo. El Scrum Master guía y dirige la daily.',
      'Revisión: el producto con el cliente; sus cambios, a la pila del producto. Retrospectiva: el proceso.',
      'Dentro del sprint no se cambian objetivos ni personas.',
      'Daily: 15 minutos y tres preguntas.'
    ] }
  },
  {
    id: 'sprint', grupo: 'ut34', tag: 'UT4 · Como la demo', t: 'El sprint y la pizarra', sub: 'Qué cabe en el sprint, columnas, WIP y definición de hecho',
    enun: ['Un sprint dura entre una semana y un mes y debe dar algo de valor para el cliente. Para elegir qué entra, mira dos cosas: que **quepa en las horas** y que **apoye el objetivo**. Lo que no ayuda al objetivo se queda fuera aunque quepa.'],
    steps: [
      {
        t: 'Caso 1: pedidos', task: 'Objetivo: que se puedan registrar pedidos. Tenéis 12 horas. Elige qué entra.',
        how: 'Suma las horas de lo que apoya el objetivo y comprueba que no pasa de la capacidad.',
        hint: 'Exportar no sirve para registrar.',
        tokens: [['Decisión', ['Entra', 'Se queda fuera']]],
        slots: [
          { id: 'a', group: 'Decisión', txt: 'Registro básico · 8 h', expect: 'Entra', why: 'Es justo el objetivo.' },
          { id: 'b', group: 'Decisión', txt: 'Validación de pedidos · 4 h', expect: 'Entra', why: 'Ayuda a registrar pedidos y, con el registro, suma 12 h: cabe justo.' },
          { id: 'c', group: 'Decisión', txt: 'Exportación · 6 h', expect: 'Se queda fuera', why: 'No apoya el objetivo y con las otras dos te pasarías de 12 h.',
            bad: { 'Entra': 'Exportar no sirve para registrar pedidos, y las tres suman 18 h.' } }
        ]
      },
      {
        t: 'Caso 2: pagos', task: 'Objetivo: que los clientes puedan pagar y recibir su justificante. Tenéis 10 horas. Elige qué entra.',
        how: 'Aquí hay una trampa: hay una combinación que cabe en 10 horas pero no cumple el objetivo.',
        hint: 'El tema oscuro no tiene nada que ver con pagar.',
        tokens: [['Decisión', ['Entra', 'Se queda fuera']]],
        slots: [
          { id: 'a', group: 'Decisión', txt: 'Pasarela de pago · 6 h', expect: 'Entra', why: 'Sin ella no se puede pagar.' },
          { id: 'b', group: 'Decisión', txt: 'Recibo por correo · 3 h', expect: 'Entra', why: 'Es el justificante. Con el pago suman 9 h: caben.' },
          { id: 'c', group: 'Decisión', txt: 'Tema oscuro · 4 h', expect: 'Se queda fuera', why: 'Pago y tema oscuro suman 10 h y cabrían, pero el tema oscuro no apoya el objetivo.',
            bad: { 'Entra': 'Con las tres serían 13 h. Y aunque pago más tema oscuro cabe (10 h), el tema oscuro no ayuda a pagar.' } }
        ]
      },
      {
        t: 'La pizarra Scrum', task: 'Ordena las columnas de la pizarra, de izquierda a derecha.', lang: 'text',
        how: 'Cada nota de la pizarra es una tarea con su estimación y su prioridad, y va avanzando de columna. Una tarea programada pero sin probar no está hecha.',
        hint: 'La última columna es la de lo terminado.',
        code: '⟦b1⟧ → ⟦b2⟧ → ⟦b3⟧ → ⟦b4⟧ → ⟦b5⟧',
        holes: {
          b1: { ok: ['Backlog'], que: 'la 1.ª columna' },
          b2: { ok: ['To Do'], que: 'la 2.ª columna' },
          b3: { ok: ['In Progress'], que: 'la 3.ª columna' },
          b4: { ok: ['Testing'], que: 'la 4.ª columna', bad: { 'Done': 'Antes de estar hecha, la tarea se prueba: Testing va antes que Done.' } },
          b5: { ok: ['Done'], que: 'la 5.ª columna' }
        },
        recap: ['Backlog → To Do → In Progress → Testing → Done. Una tarea programada y sin pruebas va en **Testing**.']
      },
      {
        t: 'Casos del tablero', task: 'Elige la respuesta de cada caso.',
        how: '<b>WIP</b> (trabajo empezado y sin terminar) debe ser bajo: mejor tareas pequeñas y acabarlas. Las entradas que no caben se <b>dividen</b>. En GitHub, cada tarea o bug es un <b>issue</b> con su label, en el Project; se cierra al terminar. La <b>definición de hecho</b> (integrar, probar, documentar) se cumple entera antes de dar algo por terminado.',
        hint: 'Las tareas o están hechas o no.',
        tokens: [['Respuesta', ['Testing', 'WIP demasiado alto', 'Dividirla en partes', 'Issue con label bug', 'Completar lo acordado', 'De una semana a un mes']]],
        slots: [
          { id: 'a', group: 'Respuesta', txt: 'Una tarea está programada pero le faltan las pruebas. ¿En qué columna va?', expect: 'Testing', why: 'Sin probar no está hecha.' },
          { id: 'b', group: 'Respuesta', txt: 'Día 8 de un sprint de 10: seis tareas en In Progress y ninguna en Done.', expect: 'WIP demasiado alto', why: 'Mucho empezado y nada terminado. Conviene terminar antes de empezar otra cosa.' },
          { id: 'c', group: 'Respuesta', txt: 'Una entrada de la pila se estima en 60 horas y el sprint da para 40.', expect: 'Dividirla en partes', why: 'El sprint tiene duración fija: las entradas grandes se dividen en partes que quepan y den valor.' },
          { id: 'd', group: 'Respuesta', txt: 'Un usuario encuentra un fallo en el login. ¿Cómo lo sigues en GitHub?', expect: 'Issue con label bug', why: 'Se añade al Project, se mueve por las columnas y se cierra al terminar.' },
          { id: 'e', group: 'Respuesta', txt: 'La definición de hecho pide integrar, probar y documentar, y el pull request solo tiene el código.', expect: 'Completar lo acordado', why: 'No está hecho hasta cumplir todo lo acordado. El tablero refleja el trabajo real.' },
          { id: 'f', group: 'Respuesta', txt: 'Cuánto dura un sprint.', expect: 'De una semana a un mes', why: 'Duración fija, entre una semana y un mes.' }
        ]
      }
    ],
    final: { repaso: [
      'Al elegir qué entra en el sprint: que quepa y que apoye el objetivo. Lo que no ayuda se queda fuera aunque quepa.',
      'Pizarra: Backlog, To Do, In Progress, Testing y Done.',
      'WIP bajo; las entradas grandes se dividen.',
      'No está hecho hasta cumplir la definición de hecho (integrar, probar y documentar).'
    ] }
  }
  ]
};
