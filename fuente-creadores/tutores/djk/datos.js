/* TutorDJK · Digitalización, UT1 y UT2. Datos para comun/tutor.js (formato explicado al principio de ese archivo).
   Fuente: resúmenes de la UT1 (digitalización, IT y OT) y de la UT2 (tecnologías habilitadoras digitales).
   En la UT2 no entran personas, empresas, fechas, cifras ni preguntas de cuántos hay. */
window.TUTOR = {
  store: 'tutordjk.v1', temaKey: 'tutordjk.tema',
  eyebrow: 'Digitalización · UT1 y UT2',
  intro: 'Son los temas del examen de Digitalización, partidos en pasos cortos: qué es digitalizar, IT y OT, revoluciones industriales y cada tecnología habilitadora. Arrastra cada ficha a su sitio (o tócala y luego toca el sitio), pulsa «Comprobar» y te explico lo que esté mal para que lo corrijas y sigas.',
  grupos: [
    ['ut1', 'UT1 · Digitalización, IT y OT', 'Qué es digitalizar, su historia y ventajas, las formas de digitalizarse, IT y OT, PLC y SCADA, y el gemelo digital.'],
    ['ut2', 'UT2 · Tecnologías habilitadoras digitales', 'Revoluciones industriales, qué THD es cada una, características, impacto, nube, ciberseguridad, blockchain, Big Data e IA, robótica e IIoT.']
  ],
  ejercicios: [
  /* ====================== UT1 ====================== */
  {
    id: 'digitalizacion', grupo: 'ut1', tag: 'UT1 · Digitalización', t: 'Qué es la digitalización', sub: 'Definición, historia y ventajas',
    enun: ['La **digitalización** es transformar la información analógica (palabras, imágenes o datos numéricos) en formatos digitales: hacer de forma electrónica lo que antes se hacía en papel y a mano. Aquí repasas qué es, cómo ha cambiado con el tiempo y qué ventajas tiene.'],
    steps: [
      {
        t: 'Verdadero o falso', task: 'Separa las frases ciertas de las falsas.', layout: 'dos',
        how: 'La digitalización convierte información y procesos en formatos digitales e <b>impulsa la eficiencia, la productividad y la innovación</b>. Es importante porque mejora la competitividad, facilita las <b>decisiones basadas en datos</b> y permite nuevas formas de trabajo y modelos de negocio. «Digital» viene de <i>digitalis</i>, «relativo al dedo», porque se contaba con los dedos.',
        hint: 'Hay cuatro falsas. Una le da la vuelta a lo que significa digital.',
        items: [
          ['Es hacer en formato electrónico lo que antes se hacía en papel', 'Es su definición: de lo analógico a lo digital.'],
          ['Impulsa la eficiencia, la productividad y la innovación', 'Es lo que dicen los apuntes que impulsa.'],
          ['Facilita tomar decisiones basadas en datos', 'Es una de las razones de su importancia.'],
          ['Permite nuevas formas de trabajo y modelos de negocio', 'Otra de las razones de su importancia.'],
          ['La palabra viene de digitalis, relativo al dedo', 'Se contaba con los dedos; de ahí viene dígito y el sistema decimal.'],
          ['Elimina la necesidad de tener clientes', 'Al contrario: mejora la comunicación con ellos.'],
          ['Digital es pasar números a una señal analógica', 'Es al revés: pasar una señal analógica (un sonido, una imagen) a números o dígitos.'],
          ['Digitalizarse es solo comprar ordenadores', 'Es transformar la información y los procesos, no comprar equipos.'],
          ['El software de ahora solo obedece y nunca decide', 'El software es cada vez más inteligente: analiza, procesa y toma decisiones de forma autónoma.']
        ],
        zones: [
          { id: 'v', label: 'Verdadero', cls: 'si', expect: ['Es hacer en formato electrónico lo que antes se hacía en papel', 'Impulsa la eficiencia, la productividad y la innovación', 'Facilita tomar decisiones basadas en datos', 'Permite nuevas formas de trabajo y modelos de negocio', 'La palabra viene de digitalis, relativo al dedo'] },
          { id: 'f', label: 'Falso', cls: 'no', expect: ['Elimina la necesidad de tener clientes', 'Digital es pasar números a una señal analógica', 'Digitalizarse es solo comprar ordenadores', 'El software de ahora solo obedece y nunca decide'] }
        ],
        recap: ['Digitalizar es pasar de lo analógico a lo digital. Impulsa eficiencia, productividad e innovación.', 'Es importante por la competitividad, las decisiones con datos y las nuevas formas de trabajo y de negocio.']
      },
      {
        t: 'La historia', task: 'Coloca qué pasó en cada época.', lang: 'text', prose: true,
        how: 'Primero nace la <b>informática empresarial</b>; después los <b>microprocesadores y el PC</b> hacen la tecnología accesible; en los 90 llega <b>Internet</b>, y desde 2010 explotan el <b>big data, el IoT, la IA y la nube</b>. El resultado: una economía basada en la información y el paso de procesos manuales a digitales.',
        hint: 'Sigue el orden lógico: ordenadores de empresa, ordenador personal, conectarlos y, por último, los datos.',
        code: '1950 y 1960 → ⟦a⟧\n1970 y 1980 → ⟦b⟧\nAños 90 → ⟦c⟧\n2010 hasta hoy → ⟦d⟧\nTendencias futuras → ⟦e⟧',
        holes: {
          a: { ok: ['Informática empresarial'], que: '1950 y 1960' },
          b: { ok: ['Microprocesadores y PC'], que: '1970 y 1980', bad: { 'Internet y conectividad global': 'Internet llega después, en los años 90. En los 70 y 80 lo nuevo son los microprocesadores y el PC.' } },
          c: { ok: ['Internet y conectividad global'], que: 'los años 90' },
          d: { ok: ['Big data, IoT, IA y nube'], que: '2010 hasta hoy' },
          e: { ok: ['IA y ML, blockchain, VR/AR y 5G'], que: 'las tendencias futuras', bad: { 'Big data, IoT, IA y nube': 'Eso ya está pasando desde 2010. Las tendencias futuras son la IA y el machine learning, el blockchain, la realidad virtual y aumentada, y el 5G.' } }
        },
        extra: [['Ordenadores de sobremesa', 'No es una época ni una tendencia futura: el ordenador personal llegó en los 70 y 80.']],
        recap: ['Informática empresarial → microprocesadores y PC → Internet → big data, IoT, IA y nube.', 'Tendencias futuras: IA y machine learning (ML), blockchain, realidad virtual y aumentada, y 5G.']
      },
      {
        t: 'Las ventajas', task: 'Elige qué ventaja muestra cada ejemplo.',
        how: 'Son cuatro: <b>eficiencia y precisión</b> (menos tiempo y menos errores), <b>comunicación con los clientes</b> (al momento), <b>facilita el trabajo</b> (la información está accesible al instante) y <b>nuevas oportunidades de negocio</b> (productos que antes no existían).',
        hint: 'Si el ejemplo es un producto nuevo que se vende, es una oportunidad de negocio.',
        tokens: [['Ventaja', ['Eficiencia y precisión', 'Comunicación con clientes', 'Facilita el trabajo', 'Nuevas oportunidades']]],
        slots: [
          { id: 'a', group: 'Ventaja', txt: 'Una tienda online procesa los pedidos sola, sin errores de copiar a mano.', expect: 'Eficiencia y precisión', why: 'Ahorra tiempo y evita los errores del trabajo manual.' },
          { id: 'b', group: 'Ventaja', txt: 'Reservas mesa en un restaurante desde casa.', expect: 'Comunicación con clientes', why: 'El cliente y la empresa se comunican al momento.' },
          { id: 'c', group: 'Ventaja', txt: 'Trabajas desde casa con un equipo de otro país.', expect: 'Facilita el trabajo', why: 'La información está accesible al instante: teletrabajo y equipos internacionales.',
            bad: { 'Comunicación con clientes': 'Aquí no hay clientes: es tu equipo. Que la información esté accesible al momento facilita el trabajo.' } },
          { id: 'd', group: 'Ventaja', txt: 'Una editorial vende libros electrónicos y cursos online.', expect: 'Nuevas oportunidades', why: 'Son productos que sin la digitalización no existirían.' },
          { id: 'e', group: 'Ventaja', txt: 'Una empresa responde una queja por chat en el momento.', expect: 'Comunicación con clientes', why: 'Resolver dudas y atender quejas al instante es comunicación con el cliente.' },
          { id: 'f', group: 'Ventaja', txt: 'Un programa se paga solo por el tiempo que se usa.', expect: 'Nuevas oportunidades', why: 'El software de pago por uso es un modelo de negocio nuevo.',
            bad: { 'Eficiencia y precisión': 'No se trata de hacer algo más rápido, sino de una forma nueva de vender: es una oportunidad de negocio.' } }
        ]
      }
    ],
    final: { repaso: [
      'Digitalizar: pasar información y procesos de lo analógico a lo digital. Impulsa eficiencia, productividad e innovación.',
      'Historia: informática empresarial → microprocesadores y PC → Internet → big data, IoT, IA y nube.',
      'Ventajas: eficiencia y precisión, comunicación con los clientes, facilita el trabajo y nuevas oportunidades de negocio.'
    ] }
  },
  {
    id: 'formas', grupo: 'ut1', tag: 'UT1 · Digitalización', t: 'Cómo se digitalizan las empresas', sub: 'Las formas de digitalizarse y en qué se diferencian de las ventajas',
    enun: ['Las empresas se digitalizan de **ocho formas**. No las confundas con las cuatro ventajas: las formas son lo que se hace; las ventajas, lo que se gana.'],
    steps: [
      {
        t: 'Cada forma', task: 'Elige la forma de digitalizarse que muestra cada caso.',
        how: 'Cada forma cambia una cosa: el papel (<b>documentos digitales</b>), el trabajo repetitivo (<b>procesos automatizados</b>), el correo postal (<b>comunicación electrónica</b>), dónde se guarda (<b>almacenamiento en la nube</b>), dónde se vende (<b>comercio electrónico</b>), cómo se decide (<b>análisis de datos</b>), los objetos (<b>Internet de las cosas</b>) y lo que se ve (<b>realidad virtual y aumentada</b>).',
        hint: 'Busca qué se sustituye en cada caso.',
        tokens: [['Forma', ['Documentos digitales', 'Procesos automatizados', 'Comunicación electrónica', 'Almacenamiento en la nube', 'Comercio electrónico', 'Análisis de datos', 'Internet de las cosas', 'Realidad virtual y aumentada']]],
        slots: [
          { id: 'a', group: 'Forma', txt: 'Los contratos en papel pasan a PDF para buscarlos y compartirlos.', expect: 'Documentos digitales', why: 'Del papel al formato electrónico.',
            bad: { 'Almacenamiento en la nube': 'Lo que cambia es el papel por el formato electrónico: son documentos digitales. La nube es dónde se guardan.' } },
          { id: 'b', group: 'Forma', txt: 'Un programa hace y envía las facturas cada mes sin que nadie las escriba.', expect: 'Procesos automatizados', why: 'Software que hace solo un trabajo repetitivo.' },
          { id: 'c', group: 'Forma', txt: 'Las cartas al proveedor se cambian por emails y WhatsApp.', expect: 'Comunicación electrónica', why: 'El correo postal se sustituye por email, chat y SMS.' },
          { id: 'd', group: 'Forma', txt: 'Los archivos están en servidores online y los abres desde cualquier sitio.', expect: 'Almacenamiento en la nube', why: 'Basta un dispositivo conectado para acceder.' },
          { id: 'e', group: 'Forma', txt: 'La tienda vende por su web sin que el cliente vaya al local.', expect: 'Comercio electrónico', why: 'Compraventa en plataformas digitales.' },
          { id: 'f', group: 'Forma', txt: 'Se estudian los datos de ventas para decidir qué comprar.', expect: 'Análisis de datos', why: 'Recoger y analizar datos para decidir con información.' },
          { id: 'g', group: 'Forma', txt: 'La nevera del bar avisa por internet si sube la temperatura.', expect: 'Internet de las cosas', why: 'Un objeto cotidiano conectado a Internet.' },
          { id: 'h', group: 'Forma', txt: 'Un cliente ve con el móvil cómo queda un sofá en su salón.', expect: 'Realidad virtual y aumentada', why: 'Mezcla lo real con elementos virtuales.' }
        ]
      },
      {
        t: '¿Ventaja o forma?', task: 'Separa las ventajas de las formas de digitalizarse.', layout: 'dos',
        how: 'Las <b>ventajas</b> son lo que gana la empresa: eficiencia y precisión, comunicación inmediata con los clientes, facilitar el trabajo y nuevas oportunidades de negocio. Las <b>formas</b> son cómo se digitaliza: documentos, procesos, comunicación electrónica, nube, comercio, datos, IoT y realidad virtual y aumentada.',
        hint: 'Pregúntate si es algo que se hace o algo que se consigue. Ojo con las dos de comunicación.',
        items: [
          ['Incrementar la eficiencia y la precisión', 'Es una ventaja: lo que se gana.'],
          ['Comunicación inmediata con los clientes', 'Es una ventaja: lo que se gana al comunicarse en el momento.'],
          ['Facilitar el trabajo', 'Es una ventaja: la información está accesible al instante.'],
          ['Nuevas oportunidades de negocio', 'Es una ventaja: productos y servicios nuevos.'],
          ['Comunicación electrónica', 'Es una forma: cambiar el correo postal por email, chat y SMS.'],
          ['Almacenamiento en la nube', 'Es una forma: guardar la información en servidores online.'],
          ['Comercio electrónico', 'Es una forma: vender por plataformas digitales.'],
          ['Análisis de datos', 'Es una forma: analizar datos para decidir.'],
          ['Procesos automatizados', 'Es una forma: software que hace las tareas repetitivas.']
        ],
        zones: [
          { id: 'ven', label: 'Ventaja', desc: 'Lo que se gana', expect: ['Incrementar la eficiencia y la precisión', 'Comunicación inmediata con los clientes', 'Facilitar el trabajo', 'Nuevas oportunidades de negocio'] },
          { id: 'for', label: 'Forma de digitalizarse', desc: 'Lo que se hace', expect: ['Comunicación electrónica', 'Almacenamiento en la nube', 'Comercio electrónico', 'Análisis de datos', 'Procesos automatizados'] }
        ],
        recap: ['Ventajas (4): eficiencia y precisión, comunicación con clientes, facilita el trabajo, nuevas oportunidades.', 'Formas (8): documentos, procesos, comunicación electrónica, nube, comercio, datos, IoT, realidad virtual y aumentada.']
      }
    ],
    final: { repaso: [
      'Formas: documentos digitales, procesos automatizados, comunicación electrónica, nube, comercio electrónico, análisis de datos, IoT y realidad virtual y aumentada.',
      'Comunicación electrónica es una forma; comunicación inmediata con los clientes es una ventaja.'
    ] }
  },
  {
    id: 'itot', grupo: 'ut1', tag: 'UT1 · IT y OT', t: 'IT y OT', sub: 'Componentes y ejemplos de cada una',
    enun: ['**IT** son las Tecnologías de la Información: manejan datos y sistemas de información (digitalización en negocio). **OT** son las Tecnologías de la Operación: vigilan y controlan operaciones físicas (digitalización en planta). Las IT se dedican al procesamiento de datos; las OT, a la automatización.'],
    steps: [
      {
        t: 'Los componentes', task: 'Pon cada componente en IT o en OT.', layout: 'dos',
        how: 'IT: <b>hardware, software, redes y bases de datos</b>. OT: <b>SCADA, PLC, sensores y actuadores, y redes industriales</b>. Ojo con las redes: las LAN y WAN son IT; las redes industriales, robustas y seguras, son OT.',
        hint: 'Si controla algo físico de la planta, es OT.',
        items: [
          ['Servidores, ordenadores y routers', 'Es el hardware de las IT.'],
          ['Sistemas operativos y aplicaciones', 'Es el software de las IT.'],
          ['Redes LAN, WAN e Internet', 'Son las redes de las IT.'],
          ['Bases de datos relacionales', 'Las bases de datos son un componente de las IT.'],
          ['Herramientas de análisis de datos', 'Son software de las IT.'],
          ['Sistema SCADA', 'Supervisa y controla procesos industriales: OT.'],
          ['PLC', 'Controla una máquina en tiempo real: OT.'],
          ['Sensores y actuadores', 'Miden y actúan sobre el mundo físico: OT.'],
          ['Redes industriales', 'Comunican los dispositivos de la planta: OT.']
        ],
        zones: [
          { id: 'it', label: 'IT', desc: 'Tecnologías de la Información', expect: ['Servidores, ordenadores y routers', 'Sistemas operativos y aplicaciones', 'Redes LAN, WAN e Internet', 'Bases de datos relacionales', 'Herramientas de análisis de datos'] },
          { id: 'ot', label: 'OT', desc: 'Tecnologías de la Operación', expect: ['Sistema SCADA', 'PLC', 'Sensores y actuadores', 'Redes industriales'] }
        ],
        recap: ['IT: hardware, software, redes y bases de datos.', 'OT: SCADA, PLC, sensores y actuadores, y redes industriales.']
      },
      {
        t: 'Los ejemplos', task: 'Pon cada ejemplo en IT o en OT.', layout: 'dos',
        how: 'Los ejemplos de IT van de <b>procesar y gestionar datos</b>. Los de OT van de <b>medir o mover algo físico</b>.',
        hint: 'Un sensor o algo que se mueve solo es OT.',
        items: [
          ['Traducción simultánea', 'Procesa datos (el idioma): IT.'],
          ['Simulador de vuelo', 'Es un programa que procesa datos: IT.'],
          ['Plataforma colaborativa', 'Gestiona información compartida: IT.'],
          ['Algoritmos de un navegador', 'Procesan datos: IT.'],
          ['App que analiza datos y hace gráficas', 'Analiza y representa datos: IT.'],
          ['Sensor que mide la luz', 'Mide algo físico: OT.'],
          ['Termostato', 'Controla la temperatura real: OT.'],
          ['Cámara que sigue el movimiento', 'Vigila algo físico: OT.'],
          ['Brazo robótico', 'Mueve cosas en la planta: OT.'],
          ['Vehículo autónomo', 'Se mueve y actúa en el mundo físico: OT.']
        ],
        zones: [
          { id: 'it', label: 'IT', desc: 'Digitalización en negocio', expect: ['Traducción simultánea', 'Simulador de vuelo', 'Plataforma colaborativa', 'Algoritmos de un navegador', 'App que analiza datos y hace gráficas'] },
          { id: 'ot', label: 'OT', desc: 'Digitalización en planta', expect: ['Sensor que mide la luz', 'Termostato', 'Cámara que sigue el movimiento', 'Brazo robótico', 'Vehículo autónomo'] }
        ],
        recap: ['IT: procesar y gestionar datos. OT: controlar y automatizar lo físico.']
      },
      {
        t: 'Los componentes de las IT', task: 'Elige a qué componente de las IT pertenece cada cosa.',
        how: 'Las IT tienen cuatro componentes: <b>hardware</b> (lo físico), <b>software</b> (los programas), <b>redes</b> (la conexión) y <b>bases de datos</b> (el almacenamiento estructurado, relacional o no relacional).',
        hint: 'Si es un programa, es software, aunque trabaje con datos.',
        tokens: [['Componente', ['Hardware', 'Software', 'Redes', 'Bases de datos']]],
        slots: [
          { id: 'a', group: 'Componente', txt: 'El router de la oficina.', expect: 'Hardware', why: 'Servidores, ordenadores y routers son hardware.' },
          { id: 'b', group: 'Componente', txt: 'El sistema operativo del portátil.', expect: 'Software', why: 'Los sistemas operativos son software.' },
          { id: 'c', group: 'Componente', txt: 'Una herramienta de análisis de datos.', expect: 'Software', why: 'Es un programa: software.',
            bad: { 'Bases de datos': 'La herramienta es un programa que analiza: es software. La base de datos es donde se guardan los datos.' } },
          { id: 'd', group: 'Componente', txt: 'La conexión WAN entre dos sedes.', expect: 'Redes', why: 'LAN, WAN e Internet son redes.' },
          { id: 'e', group: 'Componente', txt: 'Un almacenamiento no relacional.', expect: 'Bases de datos', why: 'Las bases de datos pueden ser relacionales o no relacionales.' },
          { id: 'f', group: 'Componente', txt: 'El servidor de la empresa.', expect: 'Hardware', why: 'Es una máquina física: hardware.' }
        ]
      }
    ],
    final: { repaso: [
      'IT = Tecnologías de la Información: procesamiento de datos. OT = Tecnologías de la Operación: automatización.',
      'IT: hardware, software, redes y bases de datos. OT: SCADA, PLC, sensores y actuadores, redes industriales.',
      'Ejemplos IT: traducción simultánea, simulador de vuelo. Ejemplos OT: termostato, brazo robótico, vehículo autónomo.'
    ] }
  },
  {
    id: 'plcscada', grupo: 'ut1', tag: 'UT1 · IT y OT', t: 'PLC, SCADA y gemelo digital', sub: 'Qué hace cada pieza de la OT y hacia dónde va',
    enun: ['En la planta, cada pieza tiene su papel: el **PLC** controla una máquina, el **SCADA** supervisa toda la planta, los **sensores** miden y los **actuadores** actúan. Hoy IT y OT se integran y aparece el **gemelo digital**.'],
    steps: [
      {
        t: 'Qué hace cada pieza', task: 'Elige la pieza que corresponde a cada descripción.',
        how: '<b>PLC</b> (Controlador Lógico Programable): el hardware que controla una máquina en tiempo real con una lógica programada. <b>SCADA</b> (Supervisión, Control y Adquisición de Datos): el software centralizado que supervisa, visualiza y registra los datos de muchos PLC. Los <b>sensores</b> recogen datos y los <b>actuadores</b> ejecutan acciones.',
        hint: 'El PLC es un aparato; el SCADA, un programa que ve toda la planta.',
        tokens: [['Pieza', ['PLC', 'SCADA', 'Sensor', 'Actuador', 'Red industrial']]],
        slots: [
          { id: 'a', group: 'Pieza', txt: 'Hardware que controla una máquina en tiempo real con una lógica programada.', expect: 'PLC', why: 'Es el Controlador Lógico Programable.',
            bad: { 'SCADA': 'El SCADA es software y vigila muchos PLC a la vez. El hardware que controla una máquina es el PLC.' } },
          { id: 'b', group: 'Pieza', txt: 'Software centralizado que supervisa, visualiza y registra los datos de muchos PLC.', expect: 'SCADA', why: 'Da una vista completa de las operaciones.',
            bad: { 'PLC': 'El PLC controla una sola máquina. El programa que lo ve todo y lo registra es el SCADA.' } },
          { id: 'c', group: 'Pieza', txt: 'Recoge datos del entorno físico.', expect: 'Sensor', why: 'Los sensores miden.' },
          { id: 'd', group: 'Pieza', txt: 'Ejecuta una acción a partir de esos datos.', expect: 'Actuador', why: 'Los actuadores actúan.',
            bad: { 'Sensor': 'El sensor solo mide. Quien ejecuta la acción es el actuador.' } },
          { id: 'e', group: 'Pieza', txt: 'Comunica los dispositivos de la planta; tiene que ser robusta y segura.', expect: 'Red industrial', why: 'Así garantiza las operaciones críticas.' }
        ]
      },
      {
        t: 'Un caso en la planta', task: 'Ordena quién actúa en cada momento.', lang: 'text', prose: true,
        how: 'El dato nace en el <b>sensor</b>, el <b>PLC</b> decide con su lógica programada, el <b>actuador</b> hace el movimiento y el <b>SCADA</b> lo muestra y lo registra junto con el resto de la planta.',
        hint: 'Primero hay que medir; al final, registrar.',
        code: 'Una llenadora de botellas:\n1. ⟦a⟧ detecta que la botella está llena\n2. ⟦b⟧ aplica su lógica programada y da la orden\n3. ⟦c⟧ cierra la válvula\n4. ⟦d⟧ muestra y registra los datos de toda la planta',
        holes: {
          a: { ok: ['El sensor'], que: 'quien detecta' },
          b: { ok: ['El PLC'], que: 'quien decide', bad: { 'El SCADA': 'El SCADA supervisa y registra; quien controla la máquina en tiempo real es el PLC.' } },
          c: { ok: ['El actuador'], que: 'quien cierra la válvula' },
          d: { ok: ['El SCADA'], que: 'quien registra toda la planta', bad: { 'El PLC': 'El PLC controla su máquina. Ver y registrar los datos de toda la planta es cosa del SCADA.' } }
        },
        recap: ['Sensor mide → PLC decide → actuador actúa → SCADA supervisa y registra.']
      },
      {
        t: 'El gemelo digital', task: 'Separa las frases ciertas de las falsas.', layout: 'dos',
        how: 'La tendencia actual es la <b>integración completa de IT y OT</b>. Con ella se crea un <b>gemelo digital</b>: una réplica virtual exacta de un objeto, proceso, sistema o espacio real, conectada a él con sensores IoT e inteligencia artificial. Recibe datos en tiempo real, simula escenarios y predice fallos.',
        hint: 'Hay tres falsas.',
        items: [
          ['Es una réplica virtual exacta de algo real', 'Es su definición.'],
          ['Se conecta con sensores IoT e inteligencia artificial', 'Así recibe los datos de su equivalente físico.'],
          ['Recibe datos en tiempo real', 'Por eso puede simular y predecir.'],
          ['Simula escenarios y predice fallos', 'Es para lo que sirve.'],
          ['Puede replicar un proceso, no solo un objeto', 'Replica objetos, procesos, sistemas o espacios.'],
          ['La tendencia actual es separar IT y OT', 'Es al revés: la integración completa de IT y OT.'],
          ['Es un modelo 3D que no recibe datos', 'Lo que lo distingue es que recibe datos en tiempo real.'],
          ['Sustituye a la máquina real', 'Es una copia para simular y predecir; la máquina real sigue trabajando.']
        ],
        zones: [
          { id: 'v', label: 'Verdadero', cls: 'si', expect: ['Es una réplica virtual exacta de algo real', 'Se conecta con sensores IoT e inteligencia artificial', 'Recibe datos en tiempo real', 'Simula escenarios y predice fallos', 'Puede replicar un proceso, no solo un objeto'] },
          { id: 'f', label: 'Falso', cls: 'no', expect: ['La tendencia actual es separar IT y OT', 'Es un modelo 3D que no recibe datos', 'Sustituye a la máquina real'] }
        ],
        recap: ['Convergencia IT/OT → gemelo digital: réplica virtual con datos en tiempo real que simula y predice.', 'Consigue decisiones más precisas y más eficiencia en la gestión de activos y recursos.']
      }
    ],
    final: { repaso: [
      'PLC: hardware que controla una máquina. SCADA: software que supervisa y registra muchos PLC.',
      'Sensores recogen datos; actuadores ejecutan acciones. Redes industriales: robustas y seguras.',
      'Gemelo digital: réplica virtual conectada con sensores IoT e IA; simula y predice fallos.'
    ] }
  },
  /* ====================== UT2 ====================== */
  {
    id: 'revoluciones', grupo: 'ut2', tag: 'UT2 · THD', t: 'Revoluciones industriales', sub: 'De la 1.0 a la 4.0 y qué es la Industria 4.0',
    enun: ['Las **tecnologías habilitadoras digitales (THD)** son las herramientas que impulsan la innovación y el desarrollo digital. Son la parte digital de la **Industria 4.0**, la última de las revoluciones industriales.'],
    steps: [
      {
        t: 'Cada revolución', task: 'Elige a qué revolución pertenece cada tecnología.',
        how: '<b>1.0</b>: máquina de vapor y telar mecánico. <b>2.0</b>: electricidad y cadena de montaje. <b>3.0</b>: electrónica, tecnologías de la información, robótica y PLC. <b>4.0</b>: IoT, big data, nube, impresión 3D, simulación, sistemas ciberfísicos, mantenimiento predictivo, ciberseguridad y robots colaborativos.',
        hint: 'La robótica llega en la 3.0, pero los robots colaborativos son de la 4.0.',
        tokens: [['Revolución', ['Industria 1.0', 'Industria 2.0', 'Industria 3.0', 'Industria 4.0']]],
        slots: [
          { id: 'a', group: 'Revolución', txt: 'Máquina de vapor', expect: 'Industria 1.0', why: 'La primera revolución.' },
          { id: 'b', group: 'Revolución', txt: 'Telar mecánico', expect: 'Industria 1.0', why: 'Junto con el vapor, la 1.0.' },
          { id: 'c', group: 'Revolución', txt: 'Electricidad', expect: 'Industria 2.0', why: 'La 2.0.' },
          { id: 'd', group: 'Revolución', txt: 'Cadena de montaje', expect: 'Industria 2.0', why: 'Junto con la electricidad, la 2.0.' },
          { id: 'e', group: 'Revolución', txt: 'Electrónica y tecnologías de la información', expect: 'Industria 3.0', why: 'La 3.0.' },
          { id: 'f', group: 'Revolución', txt: 'PLC (autómatas programables)', expect: 'Industria 3.0', why: 'Llegan con la electrónica.',
            bad: { 'Industria 4.0': 'Los PLC llegan con la electrónica, en la 3.0.' } },
          { id: 'g', group: 'Revolución', txt: 'Sistemas ciberfísicos (CPS)', expect: 'Industria 4.0', why: 'Son la base de las fábricas inteligentes.' },
          { id: 'h', group: 'Revolución', txt: 'Robots colaborativos', expect: 'Industria 4.0', why: 'Los cobots son de la 4.0.',
            bad: { 'Industria 3.0': 'La robótica llega en la 3.0, pero los robots colaborativos son de la 4.0.' } },
          { id: 'i', group: 'Revolución', txt: 'Mantenimiento predictivo', expect: 'Industria 4.0', why: 'Necesita sensores y datos: 4.0.' }
        ]
      },
      {
        t: 'La Industria 4.0', task: 'Elige qué rasgo de la Industria 4.0 muestra cada caso.',
        how: 'La Industria 4.0 fusiona el mundo <b>físico, el digital y el biológico</b>. Tiene tres rasgos: <b>fábricas inteligentes</b> (sistemas ciberfísicos que vigilan la producción de forma autónoma y descentralizada), <b>interconectividad</b> (máquinas, sistemas y personas comunicadas por la red) y <b>personalización masiva</b> (productos a medida con la eficiencia de la producción en serie).',
        hint: 'Si el producto es distinto para cada cliente, es personalización masiva.',
        tokens: [['Rasgo', ['Fábricas inteligentes', 'Interconectividad', 'Personalización masiva']]],
        slots: [
          { id: 'a', group: 'Rasgo', txt: 'Cada cliente diseña sus zapatillas y la fábrica las hace en serie sin perder eficiencia.', expect: 'Personalización masiva', why: 'A medida, con la eficiencia de la producción en serie.' },
          { id: 'b', group: 'Rasgo', txt: 'La máquina avisa por la red al sistema de pedidos y al encargado.', expect: 'Interconectividad', why: 'Máquinas, sistemas y personas se comunican por la red.' },
          { id: 'c', group: 'Rasgo', txt: 'Sistemas ciberfísicos vigilan la producción solos, sin un control central.', expect: 'Fábricas inteligentes', why: 'Vigilancia autónoma y descentralizada.',
            bad: { 'Interconectividad': 'Lo importante aquí es que los sistemas vigilan la producción solos: eso define la fábrica inteligente.' } },
          { id: 'd', group: 'Rasgo', txt: 'Un coche sale de la misma cadena que los demás, pero con los extras que eligió su comprador.', expect: 'Personalización masiva', why: 'Producto a medida dentro de la producción en serie.' }
        ]
      },
      {
        t: 'Digitalizarse', task: 'Separa las frases ciertas de las falsas.', layout: 'dos',
        how: '<b>HD</b> (habilitadores digitales) y <b>THD</b> son sinónimos. Digitalizarse no es instalar un programa o abrir una web: es transformar la estrategia y la cultura de la empresa. Lo primero es <b>conocer los habilitadores</b> y qué mejora cada uno, y se avanza con <b>pequeños pasos</b> hacia un objetivo, integrando las tecnologías en vez de acumularlas.',
        hint: 'Hay tres falsas.',
        items: [
          ['HD y THD significan lo mismo', 'Son sinónimos.'],
          ['La parte digital de la Industria 4.0 viene de las THD', 'Las THD son su parte digital.'],
          ['Lo primero es conocer los habilitadores y qué mejora cada uno', 'Es el primer paso imprescindible.'],
          ['Se avanza con pequeños pasos hacia un objetivo', 'Integrando las tecnologías que se incorporan.'],
          ['La 4.0 fusiona lo físico, lo digital y lo biológico', 'Es como se define.'],
          ['Lo importante es adoptar cuantas más tecnologías mejor', 'Lo importante es integrar las que se incorporan, no acumular.'],
          ['Digitalizarse es instalar un programa o abrir una web', 'Es transformar a fondo la estrategia y la cultura de la empresa.'],
          ['La máquina de escribir es una THD', 'No aparece entre las THD: robots, drones, AR y VR, impresión 3D, big data, nube, IoT, 5G, blockchain, IA.']
        ],
        zones: [
          { id: 'v', label: 'Verdadero', cls: 'si', expect: ['HD y THD significan lo mismo', 'La parte digital de la Industria 4.0 viene de las THD', 'Lo primero es conocer los habilitadores y qué mejora cada uno', 'Se avanza con pequeños pasos hacia un objetivo', 'La 4.0 fusiona lo físico, lo digital y lo biológico'] },
          { id: 'f', label: 'Falso', cls: 'no', expect: ['Lo importante es adoptar cuantas más tecnologías mejor', 'Digitalizarse es instalar un programa o abrir una web', 'La máquina de escribir es una THD'] }
        ],
        recap: ['THD = HD. Digitalizarse es cambiar la estrategia y la cultura, con pequeños pasos.']
      }
    ],
    final: { repaso: [
      '1.0 vapor y telar; 2.0 electricidad y cadena de montaje; 3.0 electrónica, TI, robótica y PLC; 4.0 IoT, big data, nube, CPS, cobots.',
      'Industria 4.0: fábricas inteligentes, interconectividad y personalización masiva. Fusiona lo físico, lo digital y lo biológico.',
      'Su parte digital son las THD. Digitalizarse: estrategia y cultura, con pequeños pasos.'
    ] }
  },
  {
    id: 'thd', grupo: 'ut2', tag: 'UT2 · THD', t: '¿Qué THD es?', sub: 'Reconocer cada tecnología por lo que hace',
    enun: ['En el examen te describen lo que hace una tecnología y tienes que saber cuál es. Cada una tiene un detalle que la delata.'],
    steps: [
      {
        t: 'Cada caso, su THD', task: 'Elige la tecnología de cada caso.',
        how: '<b>Gemelo digital</b>: copia virtual que recibe datos y simula. <b>Fabricación aditiva</b>: impresión 3D, piezas a demanda. <b>Realidad aumentada</b>: capas digitales sobre lo real; <b>realidad virtual</b>: entorno simulado. <b>Nube</b>: recursos por internet sin infraestructura propia. <b>Cobot</b>: robot que trabaja junto a personas. <b>IIoT</b>: sensores y máquinas conectados en tiempo real. <b>Big Data e IA</b>: analizan muchos datos para prever. <b>Ciberseguridad</b>: protege lo conectado.',
        hint: 'En la aumentada sigues viendo lo real; la virtual te aísla.',
        tokens: [['THD', ['Gemelo digital', 'Fabricación aditiva', 'Realidad aumentada', 'Realidad virtual', 'Nube', 'Cobot', 'IIoT', 'Big Data e IA', 'Ciberseguridad']]],
        slots: [
          { id: 'a', group: 'THD', txt: 'Antes de cambiar una línea de montaje, pruebas el cambio en una copia virtual que recibe datos de los sensores.', expect: 'Gemelo digital', why: 'Simula antes de tocar lo real.' },
          { id: 'b', group: 'THD', txt: 'Imprimes una pieza de recambio a demanda, personalizada y con poco desperdicio.', expect: 'Fabricación aditiva', why: 'Es la impresión 3D.' },
          { id: 'c', group: 'THD', txt: 'El técnico ve el esquema de cableado proyectado sobre la pieza real.', expect: 'Realidad aumentada', why: 'Información digital encima del mundo real.',
            bad: { 'Realidad virtual': 'El técnico sigue viendo la pieza real con información encima: es realidad aumentada. La virtual le aislaría.' } },
          { id: 'd', group: 'THD', txt: 'Un piloto practica en un simulador que le aísla del mundo real.', expect: 'Realidad virtual', why: 'Entorno 100 % digital.',
            bad: { 'Realidad aumentada': 'Si te aísla del mundo real, es realidad virtual.' } },
          { id: 'e', group: 'THD', txt: 'La empresa usa programas desde el navegador y paga según lo que consume.', expect: 'Nube', why: 'Recursos por internet, sin servidores propios.' },
          { id: 'f', group: 'THD', txt: 'Un brazo trabaja al lado de un operario y se para si lo toca.', expect: 'Cobot', why: 'Robot colaborativo: seguro junto a personas.' },
          { id: 'g', group: 'THD', txt: 'Las máquinas tienen sensores conectados que envían datos en tiempo real y lanzan alarmas solas.', expect: 'IIoT', why: 'Internet Industrial de las Cosas.',
            bad: { 'Big Data e IA': 'Aquí se trata de conectar sensores y máquinas para recoger datos y actuar: es IIoT. Big Data e IA analizarían después esos datos.' } },
          { id: 'h', group: 'THD', txt: 'Unos algoritmos estudian muchos datos de ventas para anticipar la demanda.', expect: 'Big Data e IA', why: 'Analizan grandes volúmenes de datos para prever.' },
          { id: 'i', group: 'THD', txt: 'Se separa la red de la fábrica de la de oficina y se pide doble verificación.', expect: 'Ciberseguridad', why: 'Protege los sistemas conectados frente a ataques.' }
        ]
      },
      {
        t: 'Realidad aumentada o virtual', task: 'Pon cada rasgo en su columna.', layout: 'dos',
        how: 'La <b>realidad aumentada</b> añade capas digitales al mundo real: lo sigues viendo, con el móvil, la tablet o gafas transparentes. La <b>realidad virtual</b> te mete en un entorno 100 % digital que te aísla, con cascos o visores (HMD).',
        hint: 'Pregúntate si sigues viendo lo que tienes delante.',
        items: [
          ['El mundo real con capas digitales encima', 'Es la aumentada.'],
          ['Sigues viendo el mundo real', 'Es la aumentada.'],
          ['Móvil, tablet o gafas transparentes', 'Dispositivos de la aumentada.'],
          ['Montaje guiado sobre la pieza real', 'Información encima de lo real: aumentada.'],
          ['Probar un mueble en tu casa', 'Ves tu casa con el mueble encima: aumentada.'],
          ['Entorno 100 % digital', 'Es la virtual.'],
          ['Te aísla del mundo real', 'Es la virtual.'],
          ['Cascos o visores (HMD)', 'Dispositivos de la virtual.'],
          ['Simuladores y formación sin riesgo', 'Entorno simulado: virtual.'],
          ['Recorridos virtuales', 'Visitas a un lugar simulado: virtual.']
        ],
        zones: [
          { id: 'ra', label: 'Realidad aumentada', expect: ['El mundo real con capas digitales encima', 'Sigues viendo el mundo real', 'Móvil, tablet o gafas transparentes', 'Montaje guiado sobre la pieza real', 'Probar un mueble en tu casa'] },
          { id: 'rv', label: 'Realidad virtual', expect: ['Entorno 100 % digital', 'Te aísla del mundo real', 'Cascos o visores (HMD)', 'Simuladores y formación sin riesgo', 'Recorridos virtuales'] }
        ],
        recap: ['Aumentada: lo real más capas digitales. Virtual: entorno 100 % digital que te aísla.', 'Con la virtual se practica sin riesgo y las veces que haga falta: menos errores y accidentes.']
      }
    ],
    final: { repaso: [
      'Gemelo digital simula; fabricación aditiva = impresión 3D; nube sin infraestructura propia; cobot junto a personas.',
      'IIoT conecta sensores y máquinas; Big Data e IA analizan y prevén; ciberseguridad protege lo conectado.',
      'Aumentada: ves lo real con capas encima. Virtual: te aísla en un entorno simulado.'
    ] }
  },
  {
    id: 'caracteristicas', grupo: 'ut2', tag: 'UT2 · THD', t: 'Características, errores y productos', sub: 'Qué hace útiles a las THD y qué errores evitar',
    enun: ['Las THD tienen una serie de **características** que las hacen útiles para las empresas. Al digitalizarse hay **errores** típicos que conviene reconocer. Y las THD cambian cómo se crean **productos y servicios**.'],
    steps: [
      {
        t: 'Las características', task: 'Elige qué característica muestra cada ejemplo.',
        how: '<b>Versatilidad</b>: sirven en muchos contextos. <b>Automatización</b>: trabajan solas. <b>Interconexión</b>: se comunican entre sí. <b>Analítica avanzada</b>: datos en tiempo real y su análisis. <b>Seguridad</b>: cifrado, varios pasos, firma digital. <b>Escalabilidad</b>: crecen con la empresa. <b>Personalización</b>: experiencias a medida. <b>Ahorro</b>: caras al principio, rentables a la larga. <b>Innovación</b>: nuevos productos y negocios.',
        hint: 'Si varios sistemas distintos se pasan datos, es interconexión.',
        tokens: [['Característica', ['Versatilidad', 'Automatización', 'Interconexión', 'Analítica avanzada', 'Seguridad', 'Escalabilidad', 'Personalización', 'Ahorro', 'Innovación']]],
        slots: [
          { id: 'a', group: 'Característica', txt: 'El IoT conecta robots en una fábrica y también apaga las luces de una oficina.', expect: 'Versatilidad', why: 'La misma tecnología sirve en contextos muy distintos.' },
          { id: 'b', group: 'Característica', txt: 'Metes los datos y el programa de contabilidad hace los cálculos solo.', expect: 'Automatización', why: 'Trabaja sin ayuda.' },
          { id: 'c', group: 'Característica', txt: 'La tienda online une la compra, el cobro con tarjeta y el email de confirmación.', expect: 'Interconexión', why: 'Varios sistemas se comunican entre sí.',
            bad: { 'Automatización': 'Lo importante aquí es que tres sistemas distintos se comunican entre sí: es interconexión.' } },
          { id: 'd', group: 'Característica', txt: 'El reconocimiento facial registra entradas y saca estadísticas de puntualidad.', expect: 'Analítica avanzada', why: 'Datos en tiempo real y su análisis.' },
          { id: 'e', group: 'Característica', txt: 'El banco te manda un SMS con un código para confirmar el pago.', expect: 'Seguridad', why: 'Autenticación en varios pasos.' },
          { id: 'f', group: 'Característica', txt: 'El sistema crece y se adapta cuando la empresa necesita más.', expect: 'Escalabilidad', why: 'Crece con las necesidades.' },
          { id: 'g', group: 'Característica', txt: 'Cada empleado consulta sus nóminas y elige horario flexible.', expect: 'Personalización', why: 'Una experiencia a medida que fideliza.' },
          { id: 'h', group: 'Característica', txt: 'La nevera inteligente cuesta más, pero a la larga ahorra.', expect: 'Ahorro', why: 'Gasto inicial alto, ahorro a largo plazo.' },
          { id: 'i', group: 'Característica', txt: 'Con la impresión 3D la empresa ofrece un producto que antes no podía hacer.', expect: 'Innovación', why: 'Nuevos productos y modelos de negocio.' }
        ]
      },
      {
        t: 'Los errores', task: 'Elige qué error comete cada empresa.',
        how: '<b>No tener estrategia global</b>: tecnologías sueltas sin un objetivo común. <b>No adaptarse a los cambios</b>: la tecnología avanza y la empresa se queda atrás. <b>Intentar abarcarlo todo</b>: usar todas las herramientas en vez de elegir las útiles, y acabar con poca presencia y bajo compromiso. <b>No invertir en ciberseguridad</b>: todo lo conectado queda expuesto. <b>No medir el progreso</b>: no se sabe si funciona.',
        hint: 'Abrir perfil en todas partes y no atender ninguno es intentar abarcarlo todo.',
        tokens: [['Error', ['No tener estrategia global', 'No adaptarse a los cambios', 'Intentar abarcarlo todo', 'No invertir en ciberseguridad', 'No medir el progreso']]],
        slots: [
          { id: 'a', group: 'Error', txt: 'Cada departamento compra su programa por su cuenta, sin un objetivo común.', expect: 'No tener estrategia global', why: 'Tecnologías sueltas sin objetivo común.' },
          { id: 'b', group: 'Error', txt: 'Abre perfil en todas las redes sociales y no atiende bien ninguno.', expect: 'Intentar abarcarlo todo', why: 'Lleva a poca presencia y bajo compromiso.' },
          { id: 'c', group: 'Error', txt: 'Conecta todas las máquinas a internet sin proteger nada.', expect: 'No invertir en ciberseguridad', why: 'Lo conectado queda expuesto a ataques.' },
          { id: 'd', group: 'Error', txt: 'Lleva un año con la tienda online y nunca ha mirado si vende más.', expect: 'No medir el progreso', why: 'Sin evaluar no sabe si la digitalización funciona.' },
          { id: 'e', group: 'Error', txt: 'Sigue con el mismo sistema aunque la tecnología ha cambiado mucho.', expect: 'No adaptarse a los cambios', why: 'La tecnología avanza y la empresa se queda atrás.',
            bad: { 'No tener estrategia global': 'Aquí el problema no es la falta de un objetivo común, sino quedarse parado mientras la tecnología avanza.' } }
        ]
      },
      {
        t: 'Productos y servicios', task: 'Elige cómo ayudan las THD en cada caso.',
        how: '<b>Prototipado acelerado</b>: la IA y los gemelos digitales prueban antes de fabricar prototipos caros. <b>Personalización masiva</b>: gracias al IoT y al análisis de datos. <b>Nuevos servicios digitales</b>: de vender la máquina a vender su mantenimiento predictivo. <b>Decisiones con datos</b>: entender fallos y anticipar la demanda. <b>Eficiencia y agilidad</b>: automatización, robótica y nube reducen el time-to-market (tiempo de salida al mercado) y los costes.',
        hint: 'Vender el mantenimiento en vez de la máquina es un servicio nuevo.',
        tokens: [['Cómo ayudan', ['Prototipado acelerado', 'Personalización masiva', 'Nuevos servicios digitales', 'Decisiones con datos', 'Eficiencia y agilidad']]],
        slots: [
          { id: 'a', group: 'Cómo ayudan', txt: 'Se prueba el diseño en un gemelo digital antes de fabricar el prototipo físico.', expect: 'Prototipado acelerado', why: 'Se ahorran prototipos físicos caros.' },
          { id: 'b', group: 'Cómo ayudan', txt: 'El fabricante deja de vender solo la máquina y vende su mantenimiento predictivo.', expect: 'Nuevos servicios digitales', why: 'Un servicio basado en datos.' },
          { id: 'c', group: 'Cómo ayudan', txt: 'Los datos de ventas permiten anticipar la demanda del verano.', expect: 'Decisiones con datos', why: 'Big Data para anticipar la demanda.' },
          { id: 'd', group: 'Cómo ayudan', txt: 'Con robots y nube el producto sale antes al mercado y cuesta menos.', expect: 'Eficiencia y agilidad', why: 'Menos time-to-market y menos costes.' },
          { id: 'e', group: 'Cómo ayudan', txt: 'Con IoT y análisis de datos cada cliente recibe un producto a su medida.', expect: 'Personalización masiva', why: 'A medida, pero a escala.' }
        ]
      }
    ],
    final: { repaso: [
      'Características: versatilidad, automatización, interconexión, analítica avanzada, seguridad, escalabilidad, personalización, ahorro e innovación.',
      'Errores: sin estrategia global, no adaptarse, abarcarlo todo, no invertir en ciberseguridad, no medir.',
      'Time-to-market: el tiempo que tarda un producto en salir al mercado.'
    ] }
  },
  {
    id: 'impacto', grupo: 'ut2', tag: 'UT2 · THD', t: 'Impacto y sectores', sub: 'Medio ambiente, empresas, clientes y sectores',
    enun: ['Las THD tienen efectos buenos y malos en el **medio ambiente**, cambian las **empresas** y la experiencia de los **clientes**, y se usan en casi todos los **sectores**. Las prácticas sostenibles buscan equilibrar el éxito económico con el impacto social y ambiental.'],
    steps: [
      {
        t: 'Medio ambiente', task: 'Separa los efectos positivos de los daños.', layout: 'dos',
        how: 'Lo <b>positivo</b>: menos papel, más eficiencia energética, menos desplazamientos y mejor vigilancia ambiental. Los <b>daños</b>: residuos electrónicos por la obsolescencia rápida, huella de carbono de dispositivos y centros de datos, más consumo energético por la nube y agotamiento de minerales y metales.',
        hint: 'Los centros de datos y los aparatos que se tiran son los daños.',
        items: [
          ['Menos papel con documentos electrónicos', 'Efecto positivo.'],
          ['Climatización automática y gestión de la energía', 'Más eficiencia energética: positivo.'],
          ['Menos desplazamientos con el teletrabajo', 'Efecto positivo.'],
          ['Vigilar el medio ambiente con sensores y drones', 'Mejor monitoreo ambiental: positivo.'],
          ['Residuos electrónicos por la obsolescencia rápida', 'Es un daño.'],
          ['Huella de carbono de los centros de datos', 'Es un daño.'],
          ['Más consumo energético por la nube', 'Es un daño.'],
          ['Agotamiento de minerales y metales', 'Es un daño.']
        ],
        zones: [
          { id: 'pos', label: 'Efecto positivo', cls: 'si', expect: ['Menos papel con documentos electrónicos', 'Climatización automática y gestión de la energía', 'Menos desplazamientos con el teletrabajo', 'Vigilar el medio ambiente con sensores y drones'] },
          { id: 'neg', label: 'Daño', cls: 'no', expect: ['Residuos electrónicos por la obsolescencia rápida', 'Huella de carbono de los centros de datos', 'Más consumo energético por la nube', 'Agotamiento de minerales y metales'] }
        ],
        recap: ['Casi todas las THD dependen de centros de datos que gastan energía y generan residuos electrónicos.', 'Soluciones que se repiten: renovables, eficiencia, guardar solo lo útil, alargar la vida de los equipos y reciclar.']
      },
      {
        t: 'Empresas y clientes', task: 'Pon cada cambio en la columna de quién lo nota.', layout: 'dos',
        how: 'Para las <b>empresas</b>: automatización y eficiencia, personalización como ventaja competitiva, innovación y modelos de negocio disruptivos (economía colaborativa, suscripciones). Para los <b>clientes</b>: chatbots y asistentes virtuales, información en tiempo real, más calidad y entregas rápidas, y nuevas experiencias con AR y VR.',
        hint: 'Los modelos de negocio son cosa de la empresa.',
        items: [
          ['Automatización y menos errores humanos', 'Lo gana la empresa.'],
          ['Personalización como ventaja competitiva', 'Lo gana la empresa frente a la competencia.'],
          ['Nuevos productos y mercados', 'Innovación para la empresa.'],
          ['Economía colaborativa y suscripciones', 'Modelos de negocio disruptivos: empresa.'],
          ['Atención con chatbots y asistentes virtuales', 'Mejor experiencia para el cliente.'],
          ['Información en tiempo real', 'Lo nota el cliente.'],
          ['Entregas más rápidas', 'Lo nota el cliente.'],
          ['Nuevas experiencias con AR y VR', 'Lo vive el cliente.']
        ],
        zones: [
          { id: 'emp', label: 'Para las empresas', expect: ['Automatización y menos errores humanos', 'Personalización como ventaja competitiva', 'Nuevos productos y mercados', 'Economía colaborativa y suscripciones'] },
          { id: 'cli', label: 'Para los clientes', expect: ['Atención con chatbots y asistentes virtuales', 'Información en tiempo real', 'Entregas más rápidas', 'Nuevas experiencias con AR y VR'] }
        ],
        recap: ['Empresa: automatización, personalización, innovación, modelos disruptivos.', 'Cliente: chatbots, información en tiempo real, calidad y entregas rápidas, AR y VR.']
      },
      {
        t: 'IT u OT', task: 'Pon cada tarea en IT o en OT.', layout: 'dos',
        how: 'Las THD impactan en las <b>IT</b> (almacenamiento, protección, procesamiento y transmisión de datos) y en las <b>OT</b> (monitorización y control de la producción y de la cadena de suministro).',
        hint: 'Si habla de datos, IT; si habla de producción, OT.',
        items: [
          ['Almacenar datos', 'IT.'],
          ['Proteger datos', 'IT.'],
          ['Transmitir datos', 'IT.'],
          ['Controlar la producción', 'OT.'],
          ['Controlar la cadena de suministro', 'OT.'],
          ['Monitorizar las máquinas', 'OT.']
        ],
        zones: [
          { id: 'it', label: 'IT', expect: ['Almacenar datos', 'Proteger datos', 'Transmitir datos'] },
          { id: 'ot', label: 'OT', expect: ['Controlar la producción', 'Controlar la cadena de suministro', 'Monitorizar las máquinas'] }
        ],
        recap: ['IT: almacenar, proteger, procesar y transmitir datos. OT: monitorizar y controlar la producción y la cadena de suministro.']
      },
      {
        t: 'Los sectores', task: 'Elige el sector de cada aplicación.',
        how: 'Cada sector usa las THD a su manera: telemedicina en <b>salud</b>, control de calidad en <b>fabricación</b>, redes eléctricas inteligentes en <b>energía</b>, flotas y rutas en <b>transporte</b>, fraudes en <b>banca</b>, evaluación automatizada en <b>educación</b>, votación electrónica en la <b>Administración</b>, BIM en <b>construcción</b> y streaming en <b>medios y ocio</b>.',
        hint: 'BIM es el modelado de información de construcción.',
        tokens: [['Sector', ['Salud', 'Fabricación', 'Energía', 'Transporte y logística', 'Finanzas y banca', 'Educación', 'Administración pública', 'Construcción', 'Medios y ocio']]],
        slots: [
          { id: 'a', group: 'Sector', txt: 'Telemedicina y monitoreo remoto de pacientes.', expect: 'Salud', why: 'Aplicación sanitaria.' },
          { id: 'b', group: 'Sector', txt: 'BIM y seguimiento de obras.', expect: 'Construcción', why: 'BIM: modelado de información de construcción.' },
          { id: 'c', group: 'Sector', txt: 'Detección de fraudes y análisis de riesgos.', expect: 'Finanzas y banca', why: 'Aplicación bancaria.' },
          { id: 'd', group: 'Sector', txt: 'Gestión de flotas y planificación de rutas.', expect: 'Transporte y logística', why: 'Mover vehículos y mercancías.' },
          { id: 'e', group: 'Sector', txt: 'Trámites digitales y votación electrónica segura.', expect: 'Administración pública', why: 'Servicios al ciudadano.' },
          { id: 'f', group: 'Sector', txt: 'Redes eléctricas inteligentes y menos emisiones.', expect: 'Energía', why: 'Energía y medio ambiente.' },
          { id: 'g', group: 'Sector', txt: 'Formación en línea y evaluación automatizada.', expect: 'Educación', why: 'Aplicación educativa.' },
          { id: 'h', group: 'Sector', txt: 'Control de calidad e impresión 3D en la producción.', expect: 'Fabricación', why: 'Aplicación industrial.' },
          { id: 'i', group: 'Sector', txt: 'Streaming y publicidad dirigida.', expect: 'Medios y ocio', why: 'Contenidos y entretenimiento.' }
        ]
      }
    ],
    final: { repaso: [
      'Positivo: menos papel, eficiencia energética, menos desplazamientos, vigilancia ambiental. Daños: residuos, huella de carbono, consumo de la nube, minerales.',
      'Empresas: automatización, personalización, innovación, modelos disruptivos. Clientes: chatbots, tiempo real, entregas rápidas, AR y VR.',
      'BIM = modelado de información de construcción.'
    ] }
  },
  {
    id: 'nube', grupo: 'ut2', tag: 'UT2 · Nube', t: 'La nube y el edge', sub: 'Cómo funciona, qué cambia y dónde procesar',
    enun: ['La **computación en la nube** da acceso por internet y bajo demanda a recursos informáticos ya configurados (servidores, almacenamiento, aplicaciones). Los datos y programas se guardan y ejecutan en centros de datos remotos, no en tu hardware.'],
    steps: [
      {
        t: 'Cómo funciona', task: 'Ordena los pasos de una petición a la nube.', lang: 'text', prose: true,
        how: 'Todo servicio en la nube sigue tres pasos: el usuario hace la <b>solicitud</b>, los servidores del centro de datos hacen el <b>procesamiento</b> y la <b>respuesta</b> vuelve al dispositivo casi al instante.',
        hint: 'Pedir, trabajar, devolver.',
        code: '1. ⟦a⟧: el usuario pide un servicio desde su dispositivo por internet\n2. ⟦b⟧: los servidores del centro de datos ejecutan la lógica y guardan o consultan los datos\n3. ⟦c⟧: el resultado vuelve al dispositivo casi al instante',
        holes: {
          a: { ok: ['Solicitud'], que: 'el paso 1' },
          b: { ok: ['Procesamiento'], que: 'el paso 2' },
          c: { ok: ['Respuesta'], que: 'el paso 3' }
        },
        recap: ['Solicitud → procesamiento en el centro de datos remoto → respuesta.']
      },
      {
        t: 'Conceptos de la nube', task: 'Elige el concepto que describe cada frase.',
        how: 'Con la nube se pasa de una gran inversión inicial en servidores (<b>CapEx</b>) a pagar por consumo (<b>OpEx</b>). <b>Escalabilidad</b>: subir o bajar recursos al momento. <b>Multi-tenancy</b>: varios clientes comparten, aislados, un servidor físico. <b>PUE</b>: índice de eficiencia energética de un centro de datos. <b>Nube híbrida</b>: lo sensible en servidores privados. <b>Multicloud</b>: varios proveedores para no depender de uno.',
        hint: 'Híbrida mezcla privado y público; multicloud usa varios proveedores.',
        tokens: [['Concepto', ['De CapEx a OpEx', 'Escalabilidad', 'Multi-tenancy', 'Índice PUE', 'Nube híbrida', 'Multicloud']]],
        slots: [
          { id: 'a', group: 'Concepto', txt: 'En vez de comprar servidores al principio, pagas según lo que consumes.', expect: 'De CapEx a OpEx', why: 'De inversión inicial a pago por consumo.' },
          { id: 'b', group: 'Concepto', txt: 'Subes o bajas los recursos al momento según lo que necesitas.', expect: 'Escalabilidad', why: 'Es su definición.' },
          { id: 'c', group: 'Concepto', txt: 'Varios clientes comparten, aislados, el mismo servidor físico y se aprovecha mejor.', expect: 'Multi-tenancy', why: 'Por eso ahorra energía frente a servidores propios medio vacíos.' },
          { id: 'd', group: 'Concepto', txt: 'Mide la eficiencia energética de un centro de datos.', expect: 'Índice PUE', why: 'Es lo que mide.' },
          { id: 'e', group: 'Concepto', txt: 'Lo más sensible en servidores privados y el resto en la nube pública.', expect: 'Nube híbrida', why: 'Se elige por la soberanía digital.' },
          { id: 'f', group: 'Concepto', txt: 'Usas varios proveedores para seguir funcionando aunque uno falle.', expect: 'Multicloud', why: 'Continuidad de negocio.',
            bad: { 'Nube híbrida': 'La híbrida mezcla servidores privados y nube pública. Usar varios proveedores para no depender de uno es multicloud.' } }
        ]
      },
      {
        t: '¿Edge o nube?', task: 'Decide dónde conviene procesar cada cosa.', layout: 'dos',
        how: 'Con <b>edge computing</b> el procesamiento se reparte entre la nube y los dispositivos del <b>borde de la red</b>, cerca de la máquina: se usa cuando hay que <b>responder en milisegundos</b>. La <b>nube</b> se usa para <b>analizar muchos datos</b> sin infraestructura propia.',
        hint: 'Si no puede esperar a que el dato vaya y vuelva por internet, es edge.',
        items: [
          ['Parar un robot en cuanto un sensor detecta a una persona', 'Hay que responder en milisegundos: edge.'],
          ['Ajustar una máquina en milisegundos', 'Respuesta inmediata cerca de la máquina: edge.'],
          ['Responder junto a la máquina sin esperar a internet', 'Eso es procesar en el borde: edge.'],
          ['Analizar los datos de producción de todo el año', 'Analizar mucho: nube.'],
          ['Compartir los materiales de un aula virtual', 'Acceso desde cualquier sitio: nube.'],
          ['Consultar un historial desde distintos hospitales', 'Datos compartidos por internet: nube.'],
          ['Usar un programa desde el navegador (SaaS)', 'Software como servicio: nube.']
        ],
        zones: [
          { id: 'edge', label: 'Edge (borde)', desc: 'Respuesta inmediata', expect: ['Parar un robot en cuanto un sensor detecta a una persona', 'Ajustar una máquina en milisegundos', 'Responder junto a la máquina sin esperar a internet'] },
          { id: 'nube', label: 'Nube', desc: 'Analizar y compartir', expect: ['Analizar los datos de producción de todo el año', 'Compartir los materiales de un aula virtual', 'Consultar un historial desde distintos hospitales', 'Usar un programa desde el navegador (SaaS)'] }
        ],
        recap: ['Edge: responder en milisegundos, cerca de la máquina. Nube: analizar muchos datos y compartir.']
      }
    ],
    final: { repaso: [
      'Nube: solicitud → procesamiento en un centro de datos remoto → respuesta.',
      'De CapEx (inversión inicial) a OpEx (pago por consumo). Multi-tenancy ahorra; PUE mide la eficiencia.',
      'Híbrida: lo sensible en privado. Multicloud: varios proveedores. Edge: responder en milisegundos.'
    ] }
  },
  {
    id: 'ciber', grupo: 'ut2', tag: 'UT2 · Ciberseguridad', t: 'Ciberseguridad', sub: 'Amenazas, cómo es un ataque y cómo se responde',
    enun: ['La **ciberseguridad** protege dispositivos, redes, cuentas y datos frente a accesos sin permiso o daños. No basta con instalar programas: hacen falta normas, un plan de respuesta y formar a las personas, porque muchos ataques empiezan con un enlace falso.'],
    steps: [
      {
        t: 'Las amenazas', task: 'Elige la amenaza de cada caso.',
        how: '<b>Malware</b>: programas dañinos que espían, roban o bloquean. <b>Ransomware</b>: secuestra los archivos y pide un rescate. <b>Phishing</b>: mensajes falsos que imitan a alguien conocido para robar contraseñas. <b>Denegación de servicio</b>: tantas peticiones que la web deja de funcionar. <b>Cadena de suministro</b>: entran por un proveedor. <b>Amenaza interna</b>: errores o abusos de quien ya tiene acceso.',
        hint: 'Si piden un rescate, es ransomware.',
        tokens: [['Amenaza', ['Malware', 'Ransomware', 'Phishing', 'Denegación de servicio', 'Cadena de suministro', 'Amenaza interna']]],
        slots: [
          { id: 'a', group: 'Amenaza', txt: 'Te llega un correo que imita a tu banco y te pide la contraseña.', expect: 'Phishing', why: 'Mensaje falso que se hace pasar por alguien conocido.' },
          { id: 'b', group: 'Amenaza', txt: 'Los archivos de un ayuntamiento quedan bloqueados y piden un rescate.', expect: 'Ransomware', why: 'Secuestra los archivos y pide rescate.',
            bad: { 'Malware': 'El ransomware es un tipo de malware, pero el que secuestra archivos y pide rescate tiene nombre propio: ransomware.' } },
          { id: 'c', group: 'Amenaza', txt: 'La web recibe tantas peticiones que deja de funcionar.', expect: 'Denegación de servicio', why: 'Satura el servicio.' },
          { id: 'd', group: 'Amenaza', txt: 'Entran en el programa de un proveedor para llegar a todos sus clientes.', expect: 'Cadena de suministro', why: 'Usan la relación con un proveedor.' },
          { id: 'e', group: 'Amenaza', txt: 'Un empleado con acceso borra datos por error.', expect: 'Amenaza interna', why: 'Viene de quien ya tiene acceso.' },
          { id: 'f', group: 'Amenaza', txt: 'Un programa escondido en el ordenador espía lo que tecleas.', expect: 'Malware', why: 'Programa dañino que espía.' }
        ]
      },
      {
        t: 'Cómo es un ataque', task: 'Ordena las fases de un ataque.', lang: 'text', prose: true,
        how: 'Un ataque sigue casi siempre el mismo camino: <b>buscan información</b>, <b>entran</b> (con un mensaje falso o un fallo de seguridad), <b>se extienden</b> por el sistema, <b>roban o bloquean</b> y al final <b>ocultan el rastro</b>.',
        hint: 'Antes de entrar tienen que saber por dónde; lo último es borrar las huellas.',
        code: '1. ⟦a⟧\n2. ⟦b⟧\n3. ⟦c⟧\n4. ⟦d⟧\n5. ⟦e⟧',
        holes: {
          a: { ok: ['Buscan información'], que: 'la fase 1' },
          b: { ok: ['Entran'], que: 'la fase 2' },
          c: { ok: ['Se extienden por el sistema'], que: 'la fase 3' },
          d: { ok: ['Roban o bloquean'], que: 'la fase 4' },
          e: { ok: ['Ocultan el rastro'], que: 'la fase 5', bad: { 'Roban o bloquean': 'Robar o bloquear es el objetivo, pero lo último que hacen es ocultar el rastro.' } }
        },
        recap: ['Buscan información → entran → se extienden → roban o bloquean → ocultan el rastro.']
      },
      {
        t: 'Cómo se evita', task: 'Ordena el ciclo de la ciberseguridad.', lang: 'text', prose: true,
        how: 'Ninguna medida es perfecta, así que se combinan varias (<b>defensa en profundidad</b>): red protegida, actualizaciones, contraseñas difíciles y doble verificación, copias de seguridad y formación. Y es un <b>ciclo continuo</b>: identificar riesgos, proteger, detectar, responder y recuperar.',
        hint: 'No puedes proteger lo que no conoces; recuperar es lo último.',
        code: '1. ⟦a⟧ los riesgos\n2. ⟦b⟧\n3. ⟦c⟧\n4. ⟦d⟧\n5. ⟦e⟧\n… y vuelta a empezar',
        holes: {
          a: { ok: ['Identificar'], que: 'el paso 1' },
          b: { ok: ['Proteger'], que: 'el paso 2' },
          c: { ok: ['Detectar'], que: 'el paso 3' },
          d: { ok: ['Responder'], que: 'el paso 4', bad: { 'Recuperar': 'Primero se responde al ataque para frenarlo; recuperar es el último paso.' } },
          e: { ok: ['Recuperar'], que: 'el paso 5' }
        },
        recap: ['Identificar → proteger → detectar → responder → recuperar, sin parar.', 'Defensa en profundidad: varias medidas a la vez, porque ninguna funciona al cien por cien.']
      },
      {
        t: 'Qué se protege', task: 'Elige qué se cuida o qué se pierde en cada caso.',
        how: 'La ciberseguridad cuida tres cosas: <b>confidencialidad</b> (solo lo ve quien debe), <b>integridad</b> (nadie lo altera) y <b>disponibilidad</b> (está cuando hace falta).',
        hint: 'Una web caída pierde la disponibilidad.',
        tokens: [['Principio', ['Confidencialidad', 'Integridad', 'Disponibilidad']]],
        slots: [
          { id: 'a', group: 'Principio', txt: 'Solo ve tu nómina quien debe verla.', expect: 'Confidencialidad', why: 'Solo lo ve quien debe.' },
          { id: 'b', group: 'Principio', txt: 'Nadie puede cambiar la nota de un examen sin permiso.', expect: 'Integridad', why: 'Nadie lo altera.' },
          { id: 'c', group: 'Principio', txt: 'La web de citas funciona cuando la necesitas.', expect: 'Disponibilidad', why: 'Está cuando hace falta.' },
          { id: 'd', group: 'Principio', txt: 'Una denegación de servicio tumba la web. ¿Qué se pierde?', expect: 'Disponibilidad', why: 'La web deja de estar cuando hace falta.' },
          { id: 'e', group: 'Principio', txt: 'Alguien cambia el importe de un pedido por el camino. ¿Qué se pierde?', expect: 'Integridad', why: 'El dato ha sido alterado.',
            bad: { 'Confidencialidad': 'Aquí no se trata de que alguien lo vea, sino de que lo cambia: se pierde la integridad.' } },
          { id: 'f', group: 'Principio', txt: 'Un phishing roba tu contraseña y otra persona lee tu correo. ¿Qué se pierde?', expect: 'Confidencialidad', why: 'Lo ve quien no debe.' }
        ]
      },
      {
        t: 'Ante un ransomware', task: 'Separa lo que hay que hacer de lo que no.', layout: 'dos',
        how: 'Lo correcto: <b>avisar</b> al organismo nacional de ciberseguridad, <b>pedir ayuda experta</b>, ampliar plazos y mantener la atención presencial, y <b>recuperar los servicios poco a poco</b> tras comprobar que la amenaza está controlada. <b>Pagar no garantiza</b> recuperar los datos ni que no vuelvan a atacar.',
        hint: 'Hay tres incorrectas. Una es pagar.',
        items: [
          ['Avisar al organismo nacional de ciberseguridad', 'Es lo correcto: hay que avisar del ataque.'],
          ['Pedir ayuda experta', 'Lo correcto.'],
          ['Mantener la atención presencial', 'Para que los ciudadanos sigan atendidos.'],
          ['Ampliar los plazos de los trámites', 'Para no perjudicar a nadie mientras no funciona.'],
          ['Recuperar los servicios poco a poco', 'Tras comprobar que la amenaza está controlada.'],
          ['Pagar el rescate para recuperarlo todo', 'Pagar no garantiza recuperar los datos ni que no vuelvan a atacar.'],
          ['Encender todo enseguida sin revisar', 'Primero hay que comprobar que la amenaza está controlada.'],
          ['Confiar en una sola medida de seguridad', 'Ninguna es perfecta: se combinan varias.']
        ],
        zones: [
          { id: 'si', label: 'Correcto', cls: 'si', expect: ['Avisar al organismo nacional de ciberseguridad', 'Pedir ayuda experta', 'Mantener la atención presencial', 'Ampliar los plazos de los trámites', 'Recuperar los servicios poco a poco'] },
          { id: 'no', label: 'Incorrecto', cls: 'no', expect: ['Pagar el rescate para recuperarlo todo', 'Encender todo enseguida sin revisar', 'Confiar en una sola medida de seguridad'] }
        ],
        recap: ['Avisar, pedir ayuda, mantener la atención y recuperar poco a poco. No pagar: no garantiza nada.']
      }
    ],
    final: { repaso: [
      'Amenazas: malware, ransomware, phishing, denegación de servicio, cadena de suministro, amenaza interna.',
      'Ataque: buscan información → entran → se extienden → roban o bloquean → ocultan el rastro.',
      'Ciclo: identificar, proteger, detectar, responder, recuperar. Confidencialidad, integridad y disponibilidad.'
    ] }
  },
  {
    id: 'blockchain', grupo: 'ut2', tag: 'UT2 · Blockchain', t: 'Blockchain y trazabilidad', sub: 'Cómo funciona, tipos y conceptos',
    enun: ['La **blockchain** es un registro de datos distribuido que validan muchos nodos, sin un centro único. La información se agrupa en bloques encadenados en orden, y así se consigue la **trazabilidad**: el historial completo y fiable de un activo.'],
    steps: [
      {
        t: 'Cómo funciona', task: 'Separa las frases ciertas de las falsas.', layout: 'dos',
        how: 'Cada bloque lleva la huella de su transacción y <b>la del bloque anterior</b>. Una vez validado, un bloque <b>no se puede borrar ni modificar</b>: habría que falsificar la mayoría de las copias de la red. Se usa en cadena de suministro, salud, contratos inteligentes, votaciones, propiedad intelectual, donaciones y criptoactivos.',
        hint: 'Hay tres falsas.',
        items: [
          ['La validan muchos nodos, sin un centro único', 'Es un registro distribuido.'],
          ['Cada bloque lleva la huella del anterior', 'Por eso están encadenados.'],
          ['Un bloque validado no se puede borrar ni cambiar', 'Habría que falsificar la mayoría de las copias.'],
          ['Da el historial completo de un activo', 'Eso es la trazabilidad.'],
          ['Una blockchain privada puede funcionar sin internet', 'Dentro de la red local de una empresa.'],
          ['Un servidor central guarda la única copia', 'Al contrario: hay muchas copias repartidas por la red.'],
          ['Para cambiar un dato basta con editar su bloque', 'Habría que falsificar la mayoría de las copias de la red.'],
          ['Solo sirve para criptomonedas', 'También para cadena de suministro, salud, contratos, votaciones y más.']
        ],
        zones: [
          { id: 'v', label: 'Verdadero', cls: 'si', expect: ['La validan muchos nodos, sin un centro único', 'Cada bloque lleva la huella del anterior', 'Un bloque validado no se puede borrar ni cambiar', 'Da el historial completo de un activo', 'Una blockchain privada puede funcionar sin internet'] },
          { id: 'f', label: 'Falso', cls: 'no', expect: ['Un servidor central guarda la única copia', 'Para cambiar un dato basta con editar su bloque', 'Solo sirve para criptomonedas'] }
        ],
        recap: ['Registro distribuido, bloques encadenados, imposible de cambiar sin falsificar la mayoría de copias.']
      },
      {
        t: 'Los tipos', task: 'Elige el tipo de blockchain de cada frase.',
        how: '<b>Pública</b>: cualquiera entra sin permiso; totalmente descentralizada. <b>Privada o permisionada</b>: una entidad decide quién entra y qué ve. <b>Híbrida o federada</b>: acceso restringido, pero el libro se puede consultar en público.',
        hint: 'Si una sola entidad decide, es privada.',
        tokens: [['Tipo', ['Pública', 'Privada o permisionada', 'Híbrida o federada']]],
        slots: [
          { id: 'a', group: 'Tipo', txt: 'Cualquiera entra sin pedir permiso; totalmente descentralizada.', expect: 'Pública', why: 'Abierta a todos.' },
          { id: 'b', group: 'Tipo', txt: 'Una sola entidad decide quién entra y qué ve.', expect: 'Privada o permisionada', why: 'Una entidad controla el acceso.' },
          { id: 'c', group: 'Tipo', txt: 'Solo unos pocos escriben, pero cualquiera puede consultar el libro.', expect: 'Híbrida o federada', why: 'Acceso restringido y consulta pública.',
            bad: { 'Privada o permisionada': 'En la privada la entidad decide también qué se ve. Si el libro se puede consultar en público, es híbrida.' } },
          { id: 'd', group: 'Tipo', txt: 'Funciona dentro de la red local de una empresa, sin internet.', expect: 'Privada o permisionada', why: 'La controla la empresa.' }
        ]
      },
      {
        t: 'Los conceptos', task: 'Elige el concepto de cada caso.',
        how: '<b>Contrato inteligente</b>: programa que ejecuta solo una transacción al cumplirse las condiciones. <b>Trazabilidad</b>: seguir todo el recorrido de un activo. <b>Aprendizaje federado</b>: entrenar IA con los datos en local, sin centralizarlos (menos energía y más privacidad). <b>Oráculo</b>: conecta la blockchain con el mundo físico.',
        hint: 'Si algo se paga solo al cumplirse una condición, es un contrato inteligente.',
        tokens: [['Concepto', ['Contrato inteligente', 'Trazabilidad', 'Aprendizaje federado', 'Oráculo']]],
        slots: [
          { id: 'a', group: 'Concepto', txt: 'Un programa paga al proveedor en cuanto se registra que el pedido ha llegado.', expect: 'Contrato inteligente', why: 'Se ejecuta solo al cumplirse la condición.' },
          { id: 'b', group: 'Concepto', txt: 'Escaneas el QR del envase y ves todo el recorrido del alimento, con su temperatura.', expect: 'Trazabilidad', why: 'El historial completo del producto.' },
          { id: 'c', group: 'Concepto', txt: 'Se entrena una IA con los datos de cada sitio sin juntarlos en un servidor.', expect: 'Aprendizaje federado', why: 'Menos energía y más privacidad.' },
          { id: 'd', group: 'Concepto', txt: 'Lleva a la blockchain un dato del mundo físico, como la lectura de un sensor.', expect: 'Oráculo', why: 'Conecta lo digital con lo físico.' }
        ]
      }
    ],
    final: { repaso: [
      'Blockchain: registro distribuido validado por muchos nodos; bloques encadenados que no se pueden cambiar.',
      'Pública (cualquiera), privada o permisionada (una entidad decide), híbrida o federada (restringida, consulta pública).',
      'Contrato inteligente: se ejecuta solo. Aprendizaje federado: IA con datos en local.'
    ] }
  },
  {
    id: 'datos', grupo: 'ut2', tag: 'UT2 · Big Data e IA', t: 'Big Data e IA', sub: 'Qué es cada uno y cómo se reparten el trabajo',
    enun: ['**Big Data** son datos tan grandes que un ordenador normal no puede guardarlos ni procesarlos. La **IA** son programas que aprenden de ejemplos y encuentran patrones solos, en vez de seguir reglas escritas. Se necesitan: la IA necesita muchísimos datos, y solo una IA puede revisarlos todos.'],
    steps: [
      {
        t: 'Volumen, velocidad y variedad', task: 'Elige qué rasgo del Big Data describe cada frase.',
        how: 'El Big Data se describe por su <b>volumen</b> (enorme), su <b>velocidad</b> (llegan sin parar, en tiempo real) y su <b>variedad</b> (texto, fotos, vídeo, datos de sensores).',
        hint: 'Si habla de tipos distintos de datos, es variedad.',
        tokens: [['Rasgo', ['Volumen', 'Velocidad', 'Variedad']]],
        slots: [
          { id: 'a', group: 'Rasgo', txt: 'Llegan sin parar y en tiempo real.', expect: 'Velocidad', why: 'Es la velocidad.' },
          { id: 'b', group: 'Rasgo', txt: 'Son tantos que un ordenador normal no puede guardarlos.', expect: 'Volumen', why: 'Es el volumen.' },
          { id: 'c', group: 'Rasgo', txt: 'Hay texto, fotos, vídeo y lecturas de sensores.', expect: 'Variedad', why: 'Distintos tipos de datos.' },
          { id: 'd', group: 'Rasgo', txt: 'Cada pago con tarjeta genera un dato al instante.', expect: 'Velocidad', why: 'Datos que llegan continuamente.',
            bad: { 'Volumen': 'Lo que destaca aquí es que llegan al instante y sin parar: velocidad.' } }
        ]
      },
      {
        t: 'Los pasos', task: 'Ordena cómo trabajan juntos el Big Data y la IA.', lang: 'text', prose: true,
        how: 'Los dos primeros pasos son de <b>Big Data</b>: <b>recoger</b> los datos y <b>guardarlos y limpiarlos</b>. Los dos últimos, de la <b>IA</b>: <b>entrenar</b> (aprender de ejemplos resueltos) y <b>predecir</b> ante algo nuevo.',
        hint: 'No se puede limpiar lo que no se ha recogido, ni predecir sin haber entrenado.',
        code: '1. ⟦a⟧: móviles, webs y sensores generan datos\n2. ⟦b⟧: en la nube, repartidos en servidores, sin errores ni repetidos\n3. ⟦c⟧: la IA ve muchos ejemplos ya resueltos y aprende\n4. ⟦d⟧: responde ante algo nuevo y mejora con cada dato',
        holes: {
          a: { ok: ['Recoger'], que: 'el paso 1' },
          b: { ok: ['Guardar y limpiar'], que: 'el paso 2' },
          c: { ok: ['Entrenar'], que: 'el paso 3', bad: { 'Predecir': 'Antes de predecir, la IA tiene que aprender de ejemplos: primero se entrena.' } },
          d: { ok: ['Predecir'], que: 'el paso 4' }
        },
        recap: ['Recoger y guardar y limpiar (Big Data) → entrenar y predecir (IA).']
      },
      {
        t: '¿Big Data o IA?', task: 'Pon cada tarea en su columna.', layout: 'dos',
        how: 'El <b>Big Data</b> junta, guarda y limpia datos enormes. La <b>IA</b> aprende de ejemplos y predice. Un panel que solo junta datos es Big Data; si además aprende y predice, es IA. La IA no piensa: busca patrones, y con datos malos se equivoca.',
        hint: 'Si predice o reconoce algo nuevo, es IA.',
        items: [
          ['Panel que junta la ocupación de muchos hoteles', 'Solo junta datos, sin mostrar los de cada uno: Big Data.'],
          ['Guardar los datos repartidos en servidores', 'Guardar es tarea del Big Data.'],
          ['Quitar errores y datos repetidos', 'Limpiar es tarea del Big Data.'],
          ['Aprender de ejemplos ya resueltos', 'Entrenar es tarea de la IA.'],
          ['Decidir si un pago nuevo es un fraude', 'Predice ante un caso nuevo: IA.'],
          ['Encontrar patrones sin reglas escritas', 'Es lo que distingue a la IA de un programa normal.']
        ],
        zones: [
          { id: 'bd', label: 'Big Data', desc: 'Junta, guarda y limpia', expect: ['Panel que junta la ocupación de muchos hoteles', 'Guardar los datos repartidos en servidores', 'Quitar errores y datos repetidos'] },
          { id: 'ia', label: 'IA', desc: 'Aprende y predice', expect: ['Aprender de ejemplos ya resueltos', 'Decidir si un pago nuevo es un fraude', 'Encontrar patrones sin reglas escritas'] }
        ],
        recap: ['Big Data: volumen, velocidad y variedad. IA: aprende de ejemplos y predice.', 'La IA no piensa: busca patrones. La privacidad la protege el RGPD, con datos agregados.']
      }
    ],
    final: { repaso: [
      'Big Data: volumen, velocidad y variedad. IA: aprende de ejemplos en vez de seguir reglas escritas.',
      'Recoger → guardar y limpiar → entrenar → predecir.',
      'Para contaminar menos: guardar solo lo útil, renovables y modelos de IA más pequeños.'
    ] }
  },
  {
    id: 'robotica', grupo: 'ut2', tag: 'UT2 · Robótica e IIoT', t: 'Robótica e IIoT', sub: 'Tipos de robot, sus partes, capas del IIoT y mantenimiento',
    enun: ['Un **robot** es una máquina programable que percibe, decide y actúa. El **IIoT** (Internet Industrial de las Cosas) conecta máquinas y sensores que comparten datos para mejorar la producción. Juntos: el robot actúa y el IIoT informa.'],
    steps: [
      {
        t: 'Tipos de robot', task: 'Elige el tipo de robot de cada caso.',
        how: '<b>Industrial</b>: brazo fijo, preciso y rápido, en zona protegida. <b>AGV</b>: sigue rutas fijas. <b>AMR</b>: calcula su ruta y esquiva obstáculos. <b>Cobot</b>: trabaja junto a personas, limita fuerza y velocidad y se para al contacto. <b>De servicio</b>: fuera de la fábrica (aspiradores, cirugía asistida). <b>Dron</b>: robot aéreo.',
        hint: 'AGV sigue la ruta fija; AMR la calcula.',
        tokens: [['Tipo', ['Industrial', 'AGV', 'AMR', 'Cobot', 'De servicio', 'Dron']]],
        slots: [
          { id: 'a', group: 'Tipo', txt: 'Brazo fijo, muy preciso y rápido, que suelda dentro de una zona vallada.', expect: 'Industrial', why: 'Brazo fijo en zona protegida.' },
          { id: 'b', group: 'Tipo', txt: 'Carro que lleva piezas siguiendo siempre la misma ruta fija.', expect: 'AGV', why: 'Sigue rutas fijas.' },
          { id: 'c', group: 'Tipo', txt: 'Carro que calcula su ruta y esquiva a quien se cruza.', expect: 'AMR', why: 'Calcula su ruta y esquiva obstáculos.',
            bad: { 'AGV': 'El AGV solo sigue rutas fijas. Si calcula la ruta y esquiva obstáculos, es un AMR.' } },
          { id: 'd', group: 'Tipo', txt: 'Trabaja al lado de un operario y se detiene si lo toca.', expect: 'Cobot', why: 'Limita fuerza y velocidad y se para al contacto.' },
          { id: 'e', group: 'Tipo', txt: 'Aspiradora que limpia la casa sola.', expect: 'De servicio', why: 'Trabaja fuera de la fábrica.' },
          { id: 'f', group: 'Tipo', txt: 'Vigila cultivos y fumiga desde el aire.', expect: 'Dron', why: 'Robot aéreo.' }
        ]
      },
      {
        t: 'Las partes de un robot', task: 'Elige la parte que describe cada frase.',
        how: '<b>Estructura mecánica</b>: eslabones y articulaciones (cada articulación es un eje). <b>Actuadores</b>: los motores. <b>Sensores</b>: miden. <b>Controlador</b>: corrige el movimiento con lo que miden los sensores (control con realimentación). <b>Efector final</b>: la herramienta del extremo.',
        hint: 'La pinza o la ventosa del extremo es el efector final.',
        tokens: [['Parte', ['Estructura mecánica', 'Actuadores', 'Sensores', 'Controlador', 'Efector final']]],
        slots: [
          { id: 'a', group: 'Parte', txt: 'Eslabones y articulaciones; cada articulación es un eje.', expect: 'Estructura mecánica', why: 'Es el esqueleto del robot.' },
          { id: 'b', group: 'Parte', txt: 'Los motores que mueven las articulaciones.', expect: 'Actuadores', why: 'Producen el movimiento.' },
          { id: 'c', group: 'Parte', txt: 'Miden la posición y lo que pasa alrededor.', expect: 'Sensores', why: 'Dan los datos al controlador.' },
          { id: 'd', group: 'Parte', txt: 'Corrige el movimiento con lo que miden los sensores.', expect: 'Controlador', why: 'Es el control con realimentación.',
            bad: { 'Sensores': 'Los sensores solo miden. Quien usa esa medida para corregir el movimiento es el controlador.' } },
          { id: 'e', group: 'Parte', txt: 'La pinza, la ventosa o el soldador del extremo del brazo.', expect: 'Efector final', why: 'La herramienta del extremo.' }
        ]
      },
      {
        t: 'Las capas del IIoT', task: 'Ordena las capas de un sistema IIoT.', lang: 'text', prose: true,
        how: 'De abajo arriba: <b>dispositivos</b> (sensores y actuadores), <b>conectividad</b> (cable, wifi, 5G o LoRaWAN), <b>procesamiento</b> (edge o nube), <b>plataforma</b> (Big Data, IA y gemelo digital) y <b>acción</b> (paneles, alertas o ajustes). Para que máquinas de distintas marcas se entiendan se usan protocolos como <b>MQTT</b> (publicar y suscribir) u <b>OPC UA</b>. Frente al IoT de consumo, el IIoT exige más fiabilidad, respuesta inmediata y aguantar ambientes duros.',
        hint: 'El dato nace en el sensor, viaja, se procesa, se analiza y se actúa.',
        code: 'Capas de un sistema IIoT, de abajo arriba:\n1. ⟦a⟧: sensores y actuadores\n2. ⟦b⟧: cable, wifi, 5G o LoRaWAN\n3. ⟦c⟧: en el borde (edge) o en la nube\n4. ⟦d⟧: Big Data, IA y gemelo digital\n5. ⟦e⟧: paneles, alertas o ajustes automáticos',
        holes: {
          a: { ok: ['Dispositivos'], que: 'la capa 1' },
          b: { ok: ['Conectividad'], que: 'la capa 2' },
          c: { ok: ['Procesamiento'], que: 'la capa 3', bad: { 'Plataforma': 'La plataforma (Big Data, IA, gemelo) va después. Decidir si se procesa en el borde o en la nube es el procesamiento.' } },
          d: { ok: ['Plataforma'], que: 'la capa 4' },
          e: { ok: ['Acción'], que: 'la capa 5' }
        },
        recap: ['Dispositivos → conectividad → procesamiento → plataforma → acción.', 'MQTT: protocolo ligero de publicar y suscribir.']
      },
      {
        t: 'El mantenimiento', task: 'Elige el tipo de mantenimiento de cada caso.',
        how: '<b>Correctivo</b>: se repara tras la avería (paradas caras). <b>Preventivo</b>: por calendario (cambia piezas que aún están bien). <b>Predictivo</b>: cuando los datos avisan de que algo empieza a fallar; es el uso estrella del IIoT.',
        hint: 'Si los sensores avisan antes del fallo, es predictivo.',
        tokens: [['Mantenimiento', ['Correctivo', 'Preventivo', 'Predictivo']]],
        slots: [
          { id: 'a', group: 'Mantenimiento', txt: 'Se repara cuando la máquina ya se ha roto.', expect: 'Correctivo', why: 'Después de la avería.' },
          { id: 'b', group: 'Mantenimiento', txt: 'Se cambian las piezas cada cierto tiempo, estén como estén.', expect: 'Preventivo', why: 'Va por calendario.' },
          { id: 'c', group: 'Mantenimiento', txt: 'Los sensores ven que sube la vibración y se cambia la pieza antes de que falle.', expect: 'Predictivo', why: 'Los datos avisan antes del fallo.',
            bad: { 'Preventivo': 'El preventivo va por calendario, no por datos. Si los sensores avisan, es predictivo.' } },
          { id: 'd', group: 'Mantenimiento', txt: 'Es el uso estrella del IIoT.', expect: 'Predictivo', why: 'Necesita datos de sensores en tiempo real.' },
          { id: 'e', group: 'Mantenimiento', txt: 'Provoca paradas caras e imprevistas.', expect: 'Correctivo', why: 'Se espera a que se rompa.' },
          { id: 'f', group: 'Mantenimiento', txt: 'Puede tirar piezas que aún estaban buenas.', expect: 'Preventivo', why: 'Cambia por fecha, no por estado.' }
        ]
      }
    ],
    final: { repaso: [
      'Robot: percibe, decide y actúa. Industrial, AGV (ruta fija), AMR (calcula ruta), cobot, de servicio y dron.',
      'IIoT: dispositivos → conectividad → procesamiento → plataforma → acción. MQTT y OPC UA.',
      'Correctivo tras la avería, preventivo por calendario, predictivo cuando los datos avisan.'
    ] }
  }
  ]
};
