/* TutorITK · Itinerario personal para la empleabilidad I, prevención de riesgos laborales.
   Datos para comun/tutor.js (formato explicado al principio de ese archivo).
   Fuente: resúmenes de PRL UT1-UT2 y UT3-UT5 (apuntes del Dpto. FOL). */
window.TUTOR = {
  store: 'tutoritk.v1', temaKey: 'tutoritk.tema',
  eyebrow: 'Itinerario personal para la empleabilidad I · Prevención de riesgos',
  intro: 'Son los temas de los exámenes de prevención de riesgos, partidos en pasos cortos: evaluar un riesgo, organizar la prevención, elegir la medida y el EPI, apagar cada fuego y actuar en un accidente. Arrastra cada ficha a su sitio (o tócala y luego toca el sitio), pulsa «Comprobar» y te explico lo que esté mal para que lo corrijas y sigas.',
  grupos: [
    ['ut12', 'UT1 y UT2 · Salud laboral y gestión de la prevención', 'Conceptos de la LPRL, la matriz del INSHT, las modalidades de prevención, los delegados y los derechos y obligaciones.'],
    ['ut35', 'UT3, UT4 y UT5 · Factores de riesgo y primeros auxilios', 'Factores de riesgo y daños, prevención y protección con los EPI, señales, fuego, emergencias y el protocolo PAS.']
  ],
  ejercicios: [
  /* ====================== UT1 y UT2 ====================== */
  {
    id: 'conceptos', grupo: 'ut12', tag: 'UT1 · Conceptos', t: 'Conceptos básicos de la prevención', sub: 'Definiciones del art. 4 de la LPRL, la salud y las normas',
    enun: ['Las definiciones del artículo 4 de la Ley de Prevención de Riesgos Laborales (LPRL) caen casi seguro. Aquí las relacionas con su nombre, junto con los tres aspectos de la salud y las normas básicas.'],
    steps: [
      {
        t: 'Cada concepto', task: 'Elige el concepto de cada definición.',
        how: 'Fíjate en la palabra clave: <b>riesgo</b> es una posibilidad; <b>daño</b> es lo que ya ha pasado; <b>grave e inminente</b> es probable en un futuro inmediato; <b>equipo de trabajo</b> es cualquier máquina o instalación; <b>condición de trabajo</b> es cualquier característica del trabajo que influya en los riesgos; el <b>EPI</b> lo lleva o sujeta el trabajador.',
        hint: 'Riesgo es lo que puede pasar; daño, lo que ya ha pasado.',
        tokens: [['Concepto', ['Prevención', 'Riesgo laboral', 'Daños derivados del trabajo', 'Riesgo grave e inminente', 'Equipo de trabajo', 'Condición de trabajo', 'EPI']]],
        slots: [
          { id: 'a', group: 'Concepto', txt: 'Actividades o medidas en todas las fases de la actividad de la empresa para evitar o disminuir los riesgos.', expect: 'Prevención', why: 'Es la definición de prevención.' },
          { id: 'b', group: 'Concepto', txt: 'Posibilidad de que un trabajador sufra un daño derivado del trabajo.', expect: 'Riesgo laboral', why: 'Su gravedad se valora con la probabilidad del daño y su severidad.',
            bad: { 'Daños derivados del trabajo': 'El daño es lo que ya ha pasado. Aquí habla de una posibilidad: es el riesgo laboral.' } },
          { id: 'c', group: 'Concepto', txt: 'Enfermedades, patologías o lesiones sufridas con motivo u ocasión del trabajo.', expect: 'Daños derivados del trabajo', why: 'Es lo que ya ha ocurrido.' },
          { id: 'd', group: 'Concepto', txt: 'Es racionalmente probable que pase en un futuro inmediato y puede causar un daño grave.', expect: 'Riesgo grave e inminente', why: 'Con agentes peligrosos cuenta aunque el daño no se vea enseguida.' },
          { id: 'e', group: 'Concepto', txt: 'Cualquier máquina, aparato, instrumento o instalación usada en el trabajo.', expect: 'Equipo de trabajo', why: 'Es la definición de equipo de trabajo.' },
          { id: 'f', group: 'Concepto', txt: 'Cualquier característica del trabajo que pueda influir de forma significativa en la generación de riesgos.', expect: 'Condición de trabajo', why: 'Incluye locales, agentes del ambiente, procedimientos, organización y carga de trabajo.' },
          { id: 'g', group: 'Concepto', txt: 'Equipo que el trabajador lleva o sujeta para protegerse de uno o varios riesgos.', expect: 'EPI', why: 'Equipo de protección individual, con sus complementos y accesorios.' }
        ]
      },
      {
        t: 'La salud y las normas', task: 'Elige el aspecto de la salud o la norma de cada frase.',
        how: 'Para la OMS, la salud es un estado completo de bienestar <b>físico, mental y social</b>, no solo la ausencia de enfermedad. Las normas básicas: la <b>Constitución</b> (1978, art. 40.2), la <b>Directiva 89/391/CEE</b> (1989) y la <b>Ley 31/1995</b>, de 8 de noviembre, de Prevención de Riesgos Laborales.',
        hint: 'La ley española es de 1995.',
        tokens: [['Salud', ['Física', 'Psíquica o mental', 'Social']], ['Norma', ['Constitución, art. 40.2', 'Directiva 89/391/CEE', 'Ley 31/1995 (LPRL)']]],
        slots: [
          { id: 'a', group: 'Salud', txt: 'La integridad corporal.', expect: 'Física', why: 'La salud física es el cuerpo.' },
          { id: 'b', group: 'Salud', txt: 'El equilibrio emocional.', expect: 'Psíquica o mental', why: 'La salud psíquica o mental.' },
          { id: 'c', group: 'Salud', txt: 'El bienestar en las relaciones con los demás.', expect: 'Social', why: 'La salud social.' },
          { id: 'd', group: 'Norma', txt: '1978: los poderes públicos deben velar por la seguridad e higiene en el trabajo.', expect: 'Constitución, art. 40.2', why: 'Es la Constitución, artículo 40.2.' },
          { id: 'e', group: 'Norma', txt: '1989: obliga a España a actualizar su legislación de prevención.', expect: 'Directiva 89/391/CEE', why: 'Es una directiva europea.' },
          { id: 'f', group: 'Norma', txt: '1995: la base de la seguridad y salud laboral en España.', expect: 'Ley 31/1995 (LPRL)', why: 'Ley 31/1995, de 8 de noviembre, de Prevención de Riesgos Laborales.' }
        ]
      }
    ],
    final: { repaso: [
      'Riesgo: posibilidad de daño; se valora por probabilidad y severidad. Daño: lo que ya ha pasado.',
      'Salud (OMS): bienestar físico, mental y social.',
      'Constitución art. 40.2 (1978), Directiva 89/391/CEE (1989) y Ley 31/1995 (LPRL).'
    ] }
  },
  {
    id: 'matriz', grupo: 'ut12', tag: 'UT2 · Evaluación', t: 'Evaluar un riesgo con la matriz del INSHT', sub: 'Análisis, valoración y qué hacer según el nivel',
    enun: ['La evaluación de riesgos detecta y mide los riesgos que no se han podido eliminar. Tiene dos fases, y en la segunda se usa la **matriz del INSHT**, que cruza la probabilidad con las consecuencias. Es una pregunta de desarrollo muy probable.'],
    steps: [
      {
        t: 'Las dos fases', task: 'Pon cada tarea en su fase de la evaluación.', layout: 'dos',
        how: '<b>1. Análisis</b>: identificar el peligro y estimar el riesgo según la probabilidad (baja, media o alta), la severidad (ligeramente dañino, dañino o extremadamente dañino) y las personas y el tiempo de exposición. <b>2. Valoración</b>: decidir si el riesgo es tolerable, en 5 niveles: trivial, tolerable, moderado, importante e intolerable.',
        hint: 'Primero se mide; después se decide.',
        items: [
          ['Identificar el peligro', 'Es lo primero del análisis.'],
          ['Estimar la probabilidad: baja, media o alta', 'Se estima en el análisis.'],
          ['Estimar la severidad: LD, D o ED', 'Ligeramente dañino, dañino o extremadamente dañino.'],
          ['Ver las personas expuestas y el tiempo de exposición', 'También forma parte del análisis.'],
          ['Decidir si el riesgo es tolerable o no', 'Es la valoración.'],
          ['Darle uno de los 5 niveles con la matriz', 'Trivial, tolerable, moderado, importante o intolerable.']
        ],
        zones: [
          { id: 'an', label: '1. Análisis del riesgo', expect: ['Identificar el peligro', 'Estimar la probabilidad: baja, media o alta', 'Estimar la severidad: LD, D o ED', 'Ver las personas expuestas y el tiempo de exposición'] },
          { id: 'va', label: '2. Valoración del riesgo', expect: ['Decidir si el riesgo es tolerable o no', 'Darle uno de los 5 niveles con la matriz'] }
        ],
        recap: ['Análisis: peligro, probabilidad, severidad, personas y tiempo. Valoración: nivel del riesgo con la matriz.']
      },
      {
        t: 'Rellena la matriz', task: 'Completa el nivel de riesgo de cada combinación.', lang: 'text', prose: true,
        how: 'El truco: el nivel <b>sube un escalón</b> cada vez que sube la probabilidad o la gravedad. Los niveles, de menos a más: trivial, tolerable, moderado, importante e intolerable. La diagonal del medio es moderado; las esquinas son trivial (baja + ligeramente dañino) e intolerable (alta + extremadamente dañino).',
        hint: 'Empieza por las esquinas y la diagonal de moderados.',
        code: 'Baja + Ligeramente dañino → ⟦a⟧\nMedia + Ligeramente dañino → ⟦b⟧\nAlta + Ligeramente dañino → ⟦c⟧\nBaja + Dañino → ⟦d⟧\nMedia + Dañino → ⟦e⟧\nAlta + Dañino → ⟦f⟧\nBaja + Extremadamente dañino → ⟦g⟧\nMedia + Extremadamente dañino → ⟦h⟧\nAlta + Extremadamente dañino → ⟦i⟧',
        holes: {
          a: { ok: ['Trivial'], que: 'baja + ligeramente dañino' },
          b: { ok: ['Tolerable'], que: 'media + ligeramente dañino' },
          c: { ok: ['Moderado'], que: 'alta + ligeramente dañino' },
          d: { ok: ['Tolerable'], que: 'baja + dañino' },
          e: { ok: ['Moderado'], que: 'media + dañino', bad: { 'Importante': 'Media y dañino está en el centro de la matriz: es moderado.' } },
          f: { ok: ['Importante'], que: 'alta + dañino' },
          g: { ok: ['Moderado'], que: 'baja + extremadamente dañino', bad: { 'Intolerable': 'Intolerable es solo con probabilidad alta. Con probabilidad baja, el extremadamente dañino se queda en moderado.', 'Importante': 'Con probabilidad baja se queda en moderado.' } },
          h: { ok: ['Importante'], que: 'media + extremadamente dañino' },
          i: { ok: ['Intolerable'], que: 'alta + extremadamente dañino' }
        },
        recap: ['Ligeramente dañino: trivial, tolerable, moderado. Dañino: tolerable, moderado, importante. Extremadamente dañino: moderado, importante, intolerable.', 'Preguntas típicas: media + dañino = **moderado**; alta + extremadamente dañino = **intolerable**; baja + extremadamente dañino = **moderado**.']
      },
      {
        t: 'Qué hacer según el nivel', task: 'Elige la actuación de cada nivel de riesgo.',
        how: 'Según el nivel se planifica la actuación. Cuanto más alto, antes hay que actuar: con un riesgo <b>importante</b> no se empieza el trabajo, y con uno <b>intolerable</b> tampoco se sigue; si no se puede reducir, se prohíbe.',
        hint: 'Importante: no se empieza. Intolerable: ni se empieza ni se sigue.',
        tokens: [['Actuación', ['Ninguna acción específica', 'Mejoras baratas y comprobaciones', 'Reducirlo en un plazo', 'No empezar hasta reducirlo', 'No empezar ni seguir']]],
        slots: [
          { id: 't', group: 'Actuación', txt: 'Trivial', expect: 'Ninguna acción específica', why: 'No hace falta hacer nada.' },
          { id: 'to', group: 'Actuación', txt: 'Tolerable', expect: 'Mejoras baratas y comprobaciones', why: 'No hace falta mejorar la prevención, pero conviene buscar mejoras baratas y comprobar de vez en cuando.' },
          { id: 'mo', group: 'Actuación', txt: 'Moderado', expect: 'Reducirlo en un plazo', why: 'Hay que reducirlo, con las inversiones necesarias y en un plazo determinado.' },
          { id: 'i', group: 'Actuación', txt: 'Importante', expect: 'No empezar hasta reducirlo', why: 'Si ya se está haciendo, se arregla antes que los moderados.',
            bad: { 'No empezar ni seguir': 'Eso es el intolerable. Con uno importante no se empieza hasta reducirlo, y si ya se está haciendo se arregla antes que los moderados.' } },
          { id: 'in', group: 'Actuación', txt: 'Intolerable', expect: 'No empezar ni seguir', why: 'Si no se puede reducir ni con recursos ilimitados, se prohíbe el trabajo.' }
        ]
      }
    ],
    final: { repaso: [
      'Dos fases: análisis (peligro, probabilidad, severidad, personas y tiempo) y valoración (5 niveles).',
      'El nivel sube un escalón con cada subida de probabilidad o gravedad.',
      'Trivial: nada. Tolerable: mejoras baratas. Moderado: reducir en un plazo. Importante: no empezar. Intolerable: ni empezar ni seguir; si no se reduce, se prohíbe.'
    ] }
  },
  {
    id: 'gestion', grupo: 'ut12', tag: 'UT2 · Gestión', t: 'Organizar la prevención', sub: 'Los 6 elementos, las 5 modalidades, delegados y Comité',
    enun: ['Toda empresa tiene que organizar la prevención y tener un plan de prevención. Aquí repasas cómo se monta el sistema, qué modalidad toca en cada empresa y cuántos delegados le corresponden.'],
    steps: [
      {
        t: 'Los 6 elementos', task: 'Ordena los elementos del sistema de gestión de la prevención.', lang: 'text', prose: true,
        how: 'Se empieza por la <b>política</b> (directrices y objetivos), se <b>organiza</b> (modalidad y representación de los trabajadores), se <b>evalúan</b> los riesgos que no se han podido eliminar, se <b>planifica</b> la actividad preventiva, se <b>ejecuta</b> y coordina, y al final se hace la <b>auditoría</b>: el sistema tiene que estar documentado y auditado.',
        hint: 'No puedes planificar sin haber evaluado antes.',
        code: '1. ⟦a⟧\n2. ⟦b⟧\n3. ⟦c⟧\n4. ⟦d⟧\n5. ⟦e⟧\n6. ⟦f⟧',
        holes: {
          a: { ok: ['Política de prevención'], que: 'el elemento 1' },
          b: { ok: ['Organización de la prevención'], que: 'el elemento 2' },
          c: { ok: ['Evaluación de los riesgos'], que: 'el elemento 3' },
          d: { ok: ['Planificación de la actividad preventiva'], que: 'el elemento 4', bad: { 'Evaluación de los riesgos': 'La planificación se hace a partir de la evaluación inicial, así que la evaluación va antes.' } },
          e: { ok: ['Ejecución y coordinación'], que: 'el elemento 5' },
          f: { ok: ['Auditoría'], que: 'el elemento 6' }
        },
        recap: ['Política → organización → evaluación → planificación → ejecución → auditoría.']
      },
      {
        t: '¿Qué modalidad?', task: 'Elige la modalidad de organización de cada caso.',
        how: '<b>El propio empresario</b>: solo con hasta 25 trabajadores, actividad no peligrosa, trabajando habitualmente en el centro y con capacidad; nunca la vigilancia de la salud. <b>Trabajadores designados</b>: la empresa nombra a uno o varios. <b>Servicio propio</b>: obligatorio con más de 500, o de 250 a 500 con actividad peligrosa. <b>Servicio ajeno</b>: entidades externas acreditadas por la autoridad laboral. <b>Mancomunado</b>: varias empresas del mismo centro.',
        hint: 'Mira el número de trabajadores y si la actividad es peligrosa.',
        tokens: [['Modalidad', ['El propio empresario', 'Trabajadores designados', 'Servicio propio', 'Servicio ajeno', 'Servicio mancomunado']]],
        slots: [
          { id: 'a', group: 'Modalidad', txt: 'Una tienda de 12 trabajadores, sin actividad peligrosa. La dueña trabaja allí y tiene la capacidad necesaria.', expect: 'El propio empresario', why: 'Cumple los cuatro requisitos. Aun así, la vigilancia de la salud la tiene que cubrir una entidad externa.' },
          { id: 'b', group: 'Modalidad', txt: 'Una empresa de 600 trabajadores.', expect: 'Servicio propio', why: 'Con más de 500 trabajadores es obligatorio.' },
          { id: 'c', group: 'Modalidad', txt: 'Una empresa de 300 trabajadores con actividad peligrosa.', expect: 'Servicio propio', why: 'De 250 a 500 trabajadores con actividad peligrosa también es obligatorio.',
            bad: { 'El propio empresario': 'El empresario solo puede con hasta 25 trabajadores y sin actividad peligrosa.' } },
          { id: 'd', group: 'Modalidad', txt: 'Varias empresas del mismo centro comercial se juntan para la prevención.', expect: 'Servicio mancomunado', why: 'Cuenta como servicio propio de cada una.' },
          { id: 'e', group: 'Modalidad', txt: 'La empresa contrata a una entidad especializada externa acreditada por la autoridad laboral.', expect: 'Servicio ajeno', why: 'Se acude a ella cuando el empresario no lo asume y los designados no bastan.' },
          { id: 'f', group: 'Modalidad', txt: 'La empresa nombra a dos empleados con capacidad, tiempo, medios y acceso a la información.', expect: 'Trabajadores designados', why: 'Tienen que ser suficientes en número.' }
        ]
      },
      {
        t: 'Delegados y Comité', task: 'Elige cuántos delegados de prevención corresponden y si hace falta Comité.',
        how: 'Delegados según la plantilla: <b>1</b> (1 a 49), <b>2</b> (50 a 100), <b>3</b> (101 a 500), <b>4</b> (501 a 1.000), <b>5</b> (1.001 a 2.000), <b>6</b> (2.001 a 3.000), <b>7</b> (3.001 a 4.000) y <b>8</b> (4.001 o más). El <b>Comité de Seguridad y Salud</b> es obligatorio con 50 o más trabajadores; es paritario (tantos delegados como representantes de la empresa) y colegiado (actúan juntos).',
        hint: 'Los cortes son 50, 100, 500, 1.000, 2.000, 3.000 y 4.000.',
        tokens: [['Delegados', ['1', '2', '3', '4', '5', '6', '7', '8']], ['Comité', ['Sí', 'No']]],
        slots: [
          { id: 'a', group: 'Delegados', txt: '30 trabajadores', expect: '1', why: 'De 1 a 49 trabajadores, 1 delegado.' },
          { id: 'b', group: 'Delegados', txt: '80 trabajadores', expect: '2', why: 'De 50 a 100, 2 delegados.' },
          { id: 'c', group: 'Delegados', txt: '250 trabajadores', expect: '3', why: 'De 101 a 500, 3 delegados.' },
          { id: 'd', group: 'Delegados', txt: '900 trabajadores', expect: '4', why: 'De 501 a 1.000, 4 delegados.' },
          { id: 'e', group: 'Delegados', txt: '1.500 trabajadores', expect: '5', why: 'De 1.001 a 2.000, 5 delegados.' },
          { id: 'f', group: 'Delegados', txt: '5.000 trabajadores', expect: '8', why: 'Con 4.001 o más, 8 delegados.' },
          { id: 'g', group: 'Comité', txt: '¿Comité de Seguridad y Salud con 40 trabajadores?', expect: 'No', why: 'Es obligatorio desde 50.' },
          { id: 'h', group: 'Comité', txt: '¿Comité de Seguridad y Salud con 80 trabajadores?', expect: 'Sí', why: 'Con 50 o más es obligatorio.' }
        ]
      },
      {
        t: 'Verdadero o falso', task: 'Separa las frases ciertas de las falsas.', layout: 'dos',
        how: 'El <b>plan de prevención</b> es obligatorio para todas las empresas y se guarda a disposición de la Autoridad Laboral, las autoridades sanitarias y los representantes de los trabajadores. Sus dos instrumentos son la evaluación de riesgos y la planificación de la acción preventiva.',
        hint: 'Hay cuatro falsas.',
        items: [
          ['El plan de prevención es obligatorio para todas las empresas', 'Lo dicen los apuntes.'],
          ['El empresario nunca puede asumir la vigilancia de la salud', 'Lo cubre una entidad externa.'],
          ['El servicio propio tiene al menos 2 especialidades', 'De entre seguridad, higiene, ergonomía y psicosociología, y medicina del trabajo.'],
          ['El servicio mancomunado cuenta como propio de cada empresa', 'Así lo tratan los apuntes.'],
          ['Los delegados se eligen por y entre los representantes del personal', 'Es como se eligen.'],
          ['El plan de prevención solo es obligatorio con 50 trabajadores o más', 'Es obligatorio para todas.'],
          ['El Comité de Seguridad y Salud es obligatorio desde 25 trabajadores', 'Es desde 50.'],
          ['Los servicios ajenos los acredita el empresario', 'Los acredita la autoridad laboral.'],
          ['Paritario significa que lo forman solo trabajadores', 'Paritario es mismo número de delegados que de representantes de la empresa.']
        ],
        zones: [
          { id: 'v', label: 'Verdadero', cls: 'si', expect: ['El plan de prevención es obligatorio para todas las empresas', 'El empresario nunca puede asumir la vigilancia de la salud', 'El servicio propio tiene al menos 2 especialidades', 'El servicio mancomunado cuenta como propio de cada empresa', 'Los delegados se eligen por y entre los representantes del personal'] },
          { id: 'f', label: 'Falso', cls: 'no', expect: ['El plan de prevención solo es obligatorio con 50 trabajadores o más', 'El Comité de Seguridad y Salud es obligatorio desde 25 trabajadores', 'Los servicios ajenos los acredita el empresario', 'Paritario significa que lo forman solo trabajadores'] }
        ],
        recap: ['Plan de prevención: obligatorio para todas. Comité: desde 50, paritario y colegiado.', 'El empresario no puede asumir nunca la vigilancia de la salud.']
      }
    ],
    final: { repaso: [
      'Seis elementos: política, organización, evaluación, planificación, ejecución y auditoría.',
      'Empresario: hasta 25 y sin actividad peligrosa. Servicio propio: más de 500, o 250-500 con actividad peligrosa.',
      'Delegados: 1 (1-49), 2 (50-100), 3 (101-500)… hasta 8 (4.001 o más). Comité desde 50.'
    ] }
  },
  {
    id: 'derechos', grupo: 'ut12', tag: 'UT2 · Derechos', t: 'Derechos, obligaciones y responsabilidades', sub: 'Quién hace qué, la vigilancia de la salud y los 9 principios',
    enun: ['Quién tiene que hacer cada cosa en prevención: la empresa, el trabajador como derecho o el trabajador como obligación. También la vigilancia de la salud (art. 22 LPRL), los principios del art. 15 y las responsabilidades de la empresa.'],
    steps: [
      {
        t: '¿De quién es?', task: 'Pon cada frase en su columna.', layout: 'tres',
        how: 'La <b>empresa</b> garantiza la seguridad y salud, integra la prevención y paga las medidas. El <b>trabajador</b> tiene derecho a información, formación, paralizar la actividad ante un riesgo grave e inminente, vigilancia de la salud y consulta y participación. Y está obligado a respetar las normas, usar bien los equipos, avisar de los riesgos, velar por su seguridad y la de los demás y cooperar.',
        hint: 'Si es algo que el trabajador recibe, es un derecho; si es algo que tiene que hacer, una obligación.',
        items: [
          ['Pagar las medidas de seguridad', 'Las paga siempre la empresa, nunca el trabajador.'],
          ['Hacer el plan de prevención y guardar la documentación', 'Es una obligación de la empresa.'],
          ['Dar los equipos de protección', 'Es una obligación de la empresa.'],
          ['Coordinarse con contratas y subcontratas', 'La empresa se coordina con las otras del mismo centro.'],
          ['Recibir información y formación', 'Es un derecho del trabajador.'],
          ['Parar ante un riesgo grave e inminente', 'Es un derecho del trabajador.'],
          ['Ser consultado y participar', 'Es un derecho del trabajador.'],
          ['Respetar las normas de prevención', 'Es una obligación del trabajador.'],
          ['Usar bien máquinas, herramientas y EPI', 'Es una obligación del trabajador.'],
          ['Avisar enseguida de cualquier riesgo', 'Al superior, y es una obligación del trabajador.'],
          ['Cooperar con el empresario', 'Es una obligación del trabajador.']
        ],
        zones: [
          { id: 'emp', label: 'Obligación de la empresa', expect: ['Pagar las medidas de seguridad', 'Hacer el plan de prevención y guardar la documentación', 'Dar los equipos de protección', 'Coordinarse con contratas y subcontratas'] },
          { id: 'der', label: 'Derecho del trabajador', expect: ['Recibir información y formación', 'Parar ante un riesgo grave e inminente', 'Ser consultado y participar'] },
          { id: 'obl', label: 'Obligación del trabajador', expect: ['Respetar las normas de prevención', 'Usar bien máquinas, herramientas y EPI', 'Avisar enseguida de cualquier riesgo', 'Cooperar con el empresario'] }
        ],
        recap: ['La empresa paga, planifica y da los equipos. El trabajador tiene derecho a información, formación, parar ante un riesgo grave, vigilancia de la salud y participar; y debe cumplir las normas, usar bien los equipos, avisar y cooperar.']
      },
      {
        t: 'Vigilancia de la salud', task: 'Elige la respuesta de cada frase.',
        how: 'La vigilancia de la salud (art. 22) es <b>voluntaria</b>: necesita el consentimiento del trabajador. Es obligatoria, con informe previo de los representantes, si es imprescindible para evaluar los efectos del trabajo, si la salud del trabajador puede ser un peligro para él o para otros, o si lo dice una ley. La información médica solo la ven el personal médico y las autoridades sanitarias; la empresa solo recibe si es <b>apto o no apto</b>.',
        hint: 'Por defecto hace falta el consentimiento.',
        tokens: [['Tipo', ['Voluntaria', 'Obligatoria']], ['Quién', ['Solo apto o no apto', 'Todo el informe médico', 'El personal médico', 'El propio empresario']]],
        slots: [
          { id: 'a', group: 'Tipo', txt: 'En general, la vigilancia de la salud es…', expect: 'Voluntaria', why: 'Necesita el consentimiento del trabajador.' },
          { id: 'b', group: 'Tipo', txt: 'Cuando la salud del trabajador puede ser un peligro para otros', expect: 'Obligatoria', why: 'Es una de las excepciones.' },
          { id: 'c', group: 'Tipo', txt: 'Cuando es imprescindible para evaluar los efectos del trabajo en la salud', expect: 'Obligatoria', why: 'Es otra de las excepciones.' },
          { id: 'd', group: 'Quién', txt: 'Qué recibe la empresa', expect: 'Solo apto o no apto', why: 'Las conclusiones sobre la aptitud para el puesto y las medidas que haya que mejorar.',
            bad: { 'Todo el informe médico': 'Se respeta la confidencialidad: la empresa no ve el informe médico.' } },
          { id: 'e', group: 'Quién', txt: 'Quién ve la información médica', expect: 'El personal médico', why: 'El personal médico y las autoridades sanitarias.',
            bad: { 'El propio empresario': 'El empresario nunca puede asumir la vigilancia de la salud ni ver la información médica.' } }
        ]
      },
      {
        t: 'Los 9 principios', task: 'Ordena los principios de la acción preventiva (art. 15 LPRL).', lang: 'text', prose: true,
        how: 'Van de lo más eficaz a lo que complementa: primero <b>evitar</b> el riesgo; lo que no se pueda evitar, se <b>evalúa</b> y se combate en su origen. Luego se adapta el trabajo a la persona, se sigue la técnica, se sustituye lo peligroso, se planifica, se antepone lo colectivo a lo individual y, al final, se dan instrucciones.',
        hint: 'El primero es evitar los riesgos y el último, dar instrucciones.',
        code: '1. ⟦a⟧\n2. ⟦b⟧\n3. ⟦c⟧\n4. ⟦d⟧\n5. ⟦e⟧\n6. ⟦f⟧\n7. ⟦g⟧\n8. ⟦h⟧\n9. ⟦i⟧',
        holes: {
          a: { ok: ['Evitar los riesgos'], que: 'el principio 1' },
          b: { ok: ['Evaluar los que no se pueden evitar'], que: 'el principio 2', bad: { 'Evitar los riesgos': 'Evitar es el primero. Solo lo que no se puede evitar se evalúa.' } },
          c: { ok: ['Combatir los riesgos en su origen'], que: 'el principio 3' },
          d: { ok: ['Adaptar el trabajo a la persona'], que: 'el principio 4' },
          e: { ok: ['Tener en cuenta la evolución de la técnica'], que: 'el principio 5' },
          f: { ok: ['Sustituir lo peligroso por lo que tenga poco o ningún peligro'], que: 'el principio 6' },
          g: { ok: ['Planificar la prevención'], que: 'el principio 7' },
          h: { ok: ['Anteponer la protección colectiva a la individual'], que: 'el principio 8' },
          i: { ok: ['Dar instrucciones a los trabajadores'], que: 'el principio 9' }
        },
        recap: ['Evitar, evaluar, combatir en el origen, adaptar a la persona, técnica, sustituir, planificar, colectiva antes que individual e instrucciones.']
      },
      {
        t: 'Responsabilidades de la empresa', task: 'Elige la responsabilidad de cada caso.',
        how: '<b>Administrativa</b>: por incumplir la normativa; multa, suspensión, paralización o cierre. <b>Recargo de prestaciones</b>: accidente por falta de medidas; la empresa paga un 30 % a 50 % más. <b>Civil</b>: daño por culpa o negligencia; indemnización. <b>Penal</b>: poner en peligro grave la vida o la salud; prisión, multa o inhabilitación.',
        hint: 'La penal es la más grave: puede haber prisión.',
        tokens: [['Responsabilidad', ['Administrativa', 'Recargo de prestaciones', 'Civil', 'Penal']]],
        slots: [
          { id: 'a', group: 'Responsabilidad', txt: 'La inspección ve que no se cumple la normativa y multa a la empresa.', expect: 'Administrativa', why: 'Por incumplir la normativa de PRL.' },
          { id: 'b', group: 'Responsabilidad', txt: 'Hay un accidente por falta de medidas y la prestación del trabajador sube entre un 30 % y un 50 %, que paga la empresa.', expect: 'Recargo de prestaciones', why: 'Ese recargo lo paga el empresario.' },
          { id: 'c', group: 'Responsabilidad', txt: 'La empresa tiene que indemnizar por los daños causados por su negligencia.', expect: 'Civil', why: 'Indemnización por daños y perjuicios.' },
          { id: 'd', group: 'Responsabilidad', txt: 'Se pone en peligro grave la vida de los trabajadores y hay condena de prisión.', expect: 'Penal', why: 'Prisión, multa o inhabilitación.' }
        ]
      }
    ],
    final: { repaso: [
      'Las medidas las paga la empresa, nunca el trabajador.',
      'Derechos: información, formación, parar ante riesgo grave e inminente, vigilancia de la salud, consulta y participación.',
      'Vigilancia de la salud: voluntaria salvo excepciones; la empresa solo sabe si eres apto o no.',
      'Art. 15: el primero es evitar los riesgos; la protección colectiva va antes que la individual.'
    ] }
  },
  /* ====================== UT3, UT4 y UT5 ====================== */
  {
    id: 'factores', grupo: 'ut35', tag: 'UT3 · Riesgos', t: 'Factores de riesgo y daños', sub: 'Los 4 grupos de factores, los agentes y qué daño es cada caso',
    enun: ['Hay 4 grandes grupos de factores de riesgo. Saber a cuál pertenece un riesgo te dice qué daño provoca y qué técnica de prevención lo combate.'],
    steps: [
      {
        t: 'Los 4 grupos', task: 'Pon cada riesgo o rasgo en su grupo.', layout: 'dos',
        how: '<b>Condiciones de seguridad</b>: riesgos mecánicos (caídas, golpes, cortes, aplastamientos) y eléctricos; provocan accidentes. <b>Medioambientales</b>: agentes físicos, químicos o biológicos; provocan enfermedades profesionales. <b>Ergonómicos</b>: la carga de trabajo, física y mental. <b>Psicosociales</b>: el puesto, la organización del trabajo y lo individual.',
        hint: 'Los ergonómicos son la carga de trabajo; los psicosociales, la organización y el clima.',
        items: [
          ['Caída al mismo nivel', 'Riesgo mecánico: condiciones de seguridad.'],
          ['Corte con una herramienta', 'Riesgo mecánico: condiciones de seguridad.'],
          ['Riesgo eléctrico', 'También es de condiciones de seguridad.'],
          ['Provocan accidentes de trabajo', 'Es lo propio de las condiciones de seguridad.'],
          ['Ruido y vibraciones', 'Agentes físicos: medioambientales.'],
          ['Virus y bacterias', 'Agentes biológicos: medioambientales.'],
          ['Provocan enfermedades profesionales', 'Es lo propio de los medioambientales.'],
          ['Manipulación de cargas y posturas', 'Carga física: ergonómicos.'],
          ['Tareas intelectuales (carga mental)', 'Carga mental: ergonómicos.'],
          ['Pueden causar fatiga y envejecimiento prematuro', 'Es lo que produce la carga de trabajo.'],
          ['La organización del trabajo', 'Es un factor psicosocial.'],
          ['Pueden causar insatisfacción, mobbing o burnout', 'Son los daños de los factores psicosociales.']
        ],
        zones: [
          { id: 'seg', label: 'Condiciones de seguridad', expect: ['Caída al mismo nivel', 'Corte con una herramienta', 'Riesgo eléctrico', 'Provocan accidentes de trabajo'] },
          { id: 'med', label: 'Medioambientales', expect: ['Ruido y vibraciones', 'Virus y bacterias', 'Provocan enfermedades profesionales'] },
          { id: 'erg', label: 'Ergonómicos', expect: ['Manipulación de cargas y posturas', 'Tareas intelectuales (carga mental)', 'Pueden causar fatiga y envejecimiento prematuro'] },
          { id: 'psi', label: 'Psicosociales', expect: ['La organización del trabajo', 'Pueden causar insatisfacción, mobbing o burnout'] }
        ],
        recap: ['Seguridad → accidentes. Medioambientales → enfermedades profesionales. Ergonómicos → fatiga. Psicosociales → insatisfacción, mobbing, burnout.']
      },
      {
        t: 'Físicos, químicos o biológicos', task: 'Clasifica cada agente medioambiental.', layout: 'tres',
        how: 'El daño de un agente medioambiental depende de la <b>concentración</b> y del <b>tiempo de exposición</b>. El <b>VLA</b> (Valor Límite Ambiental) marca la concentración máxima de un contaminante para que no dañe la salud.',
        hint: 'Los físicos son energía (sonido, luz, calor, radiación).',
        items: [
          ['Ruido', 'Agente físico.'],
          ['Iluminación', 'Agente físico.'],
          ['Temperatura y humedad', 'Agente físico.'],
          ['Radiaciones', 'Agente físico, ionizantes o no.'],
          ['Sustancias inflamables o tóxicas', 'Sustancias peligrosas: agente químico.'],
          ['Sustancias cancerígenas', 'También son sustancias peligrosas: agente químico.'],
          ['Agentes con VLA', 'Los contaminantes químicos tienen valor límite ambiental.'],
          ['Hongos', 'Agente biológico.'],
          ['Gusanos (parásitos)', 'Agente biológico.'],
          ['Contagio por la sangre (vía parenteral)', 'Agente biológico.']
        ],
        zones: [
          { id: 'fis', label: 'Físicos', expect: ['Ruido', 'Iluminación', 'Temperatura y humedad', 'Radiaciones'] },
          { id: 'qui', label: 'Químicos', expect: ['Sustancias inflamables o tóxicas', 'Sustancias cancerígenas', 'Agentes con VLA'] },
          { id: 'bio', label: 'Biológicos', expect: ['Hongos', 'Gusanos (parásitos)', 'Contagio por la sangre (vía parenteral)'] }
        ],
        recap: ['Físicos: ruido, vibraciones, radiaciones, temperatura, humedad, iluminación. Químicos: sustancias peligrosas y agentes con VLA. Biológicos: virus, bacterias, hongos, parásitos, sangre.']
      },
      {
        t: 'Radiaciones', task: 'Elige si cada radiación es ionizante o no.',
        how: 'Las <b>ionizantes</b> tienen más energía y frecuencia: solo los <b>rayos X</b> y los <b>rayos gamma</b>. Las demás son no ionizantes: líneas de alta tensión, radio y TV, microondas, infrarrojos, luz visible, ultravioleta y telefonía móvil.',
        hint: 'Solo hay dos ionizantes.',
        tokens: [['Tipo', ['Ionizante', 'No ionizante']]],
        slots: [
          { id: 'a', group: 'Tipo', txt: 'Rayos X', expect: 'Ionizante', why: 'Es una de las dos ionizantes.' },
          { id: 'b', group: 'Tipo', txt: 'Microondas', expect: 'No ionizante', why: 'Tiene menos energía.' },
          { id: 'c', group: 'Tipo', txt: 'Ultravioleta (UV)', expect: 'No ionizante', why: 'Está entre las no ionizantes: tiene menos energía.' },
          { id: 'd', group: 'Tipo', txt: 'Rayos gamma', expect: 'Ionizante', why: 'Es la otra ionizante.' },
          { id: 'e', group: 'Tipo', txt: 'Telefonía móvil', expect: 'No ionizante', why: 'Tiene menos energía.' }
        ]
      },
      {
        t: '¿Qué daño es?', task: 'Elige el tipo de daño o la causa de cada caso.',
        how: '<b>Accidente de trabajo</b>: lesión corporal, por cuenta ajena (hoy también propia) y con relación de causalidad. También cuentan el accidente <b>in itinere</b> (ir o volver del trabajo), los de tareas distintas a tu categoría y los de actos de salvamento. <b>Enfermedad profesional</b>: la que está en el cuadro del RD 1299/2006 (6 grupos; el 3 es el de agentes biológicos). <b>Mobbing</b>: presión al menos una vez por semana durante más de 6 meses. <b>Burnout</b>: desgaste en quien trata con clientes, usuarios o pacientes.',
        hint: 'Un accidente al ir o volver del trabajo también es accidente de trabajo.',
        tokens: [['Daño', ['Accidente de trabajo', 'Enfermedad profesional', 'Mobbing', 'Burnout', 'Estrés']], ['Causa', ['Técnica', 'Humana', 'Mixta']]],
        slots: [
          { id: 'a', group: 'Daño', txt: 'Te caes y te rompes un brazo de camino al trabajo.', expect: 'Accidente de trabajo', why: 'Es un accidente in itinere.' },
          { id: 'b', group: 'Daño', txt: 'Te haces daño ayudando a rescatar a un compañero.', expect: 'Accidente de trabajo', why: 'Los actos de salvamento cuentan como accidente de trabajo.' },
          { id: 'c', group: 'Daño', txt: 'Una sordera por años de ruido en la fábrica, recogida en el cuadro del RD 1299/2006.', expect: 'Enfermedad profesional', why: 'Está causada por las condiciones del trabajo y recogida en el cuadro.',
            bad: { 'Accidente de trabajo': 'Un accidente es una lesión puntual. Un daño que aparece con años de exposición y está en el cuadro es enfermedad profesional.' } },
          { id: 'd', group: 'Daño', txt: 'Un compañero te presiona y te humilla cada semana desde hace ocho meses.', expect: 'Mobbing', why: 'Presión psicológica sistemática, al menos una vez por semana durante más de 6 meses.' },
          { id: 'e', group: 'Daño', txt: 'Una enfermera acaba agotada emocionalmente y trata a los pacientes con frialdad.', expect: 'Burnout', why: 'Desgaste emocional y despersonalización en quien trata con pacientes.',
            bad: { 'Mobbing': 'En el mobbing alguien te acosa. Aquí nadie la presiona: el desgaste viene de tratar con pacientes. Es burnout.' } },
          { id: 'f', group: 'Daño', txt: 'Las exigencias del trabajo superan lo que puedes afrontar.', expect: 'Estrés', why: 'Las demandas del entorno superan tu capacidad.' },
          { id: 'g', group: 'Causa', txt: 'Una máquina sin resguardo de seguridad.', expect: 'Técnica', why: 'Es una condición insegura.' },
          { id: 'h', group: 'Causa', txt: 'Un trabajador sin formación se salta un paso por descuido.', expect: 'Humana', why: 'Es un acto inseguro.' },
          { id: 'i', group: 'Causa', txt: 'Una escalera rota y alguien que sube por ella con prisa y sin mirar.', expect: 'Mixta', why: 'Se dan las dos causas a la vez.' }
        ]
      }
    ],
    final: { repaso: [
      'Cuatro grupos: seguridad, medioambientales, ergonómicos y psicosociales.',
      'El daño de un contaminante depende de la concentración y del tiempo de exposición.',
      'Ionizantes: solo rayos X y gamma.',
      'In itinere también es accidente de trabajo. Enfermedad profesional: cuadro del RD 1299/2006.'
    ] }
  },
  {
    id: 'medidas', grupo: 'ut35', tag: 'UT4 · Medidas', t: 'Del riesgo al EPI', sub: 'Prevención o protección, técnica, protección colectiva y EPI',
    enun: ['Ante un riesgo se sigue siempre la misma cadena: qué tipo de factor es, qué técnica lo previene, qué protección colectiva se pone primero y, como complemento, qué EPI se lleva.'],
    steps: [
      {
        t: 'Prevención o protección', task: 'Separa lo que es prevención de lo que es protección.', layout: 'dos',
        how: 'La <b>prevención</b> evita o reduce el riesgo y actúa sobre la <b>causa</b>. La <b>protección</b> no evita el riesgo: reduce sus consecuencias y actúa sobre el <b>trabajador</b>. Primero se intenta prevenir; lo que no se puede eliminar, se protege.',
        hint: '¿Quita el riesgo o solo te protege de él?',
        items: [
          ['Evita o reduce el riesgo', 'Es prevención.'],
          ['Actúa sobre la causa del riesgo', 'Es prevención.'],
          ['Detectar, evaluar y eliminar riesgos', 'Es el ejemplo de prevención.'],
          ['No evita el riesgo: reduce sus consecuencias', 'Es protección.'],
          ['Actúa sobre el trabajador', 'Es protección.'],
          ['Barandillas', 'Protección colectiva.'],
          ['Casco', 'Protección individual (EPI).']
        ],
        zones: [
          { id: 'pre', label: 'Prevención', expect: ['Evita o reduce el riesgo', 'Actúa sobre la causa del riesgo', 'Detectar, evaluar y eliminar riesgos'] },
          { id: 'pro', label: 'Protección', expect: ['No evita el riesgo: reduce sus consecuencias', 'Actúa sobre el trabajador', 'Barandillas', 'Casco'] }
        ],
        recap: ['Prevención: sobre la causa. Protección: sobre el trabajador, primero la colectiva y después los EPI.']
      },
      {
        t: 'Técnicas de prevención', task: 'Elige la técnica de cada frase.',
        how: '<b>Seguridad en el trabajo</b>: contra los accidentes (locales, maquinaria, herramientas). <b>Higiene industrial</b>: contra los contaminantes ambientales; mide y compara con los VLA. <b>Ergonomía</b>: adapta el trabajo a la persona. <b>Psicología laboral</b>: riesgos psicosociales. <b>Medicina laboral</b>: vigilancia de la salud y rehabilitación.',
        hint: 'Medir contaminantes es higiene; adaptar el puesto, ergonomía.',
        tokens: [['Técnica', ['Seguridad en el trabajo', 'Higiene industrial', 'Ergonomía', 'Psicología laboral', 'Medicina laboral']]],
        slots: [
          { id: 'a', group: 'Técnica', txt: 'Lucha contra los accidentes de trabajo revisando locales, maquinaria y herramientas.', expect: 'Seguridad en el trabajo', why: 'Es la técnica contra los accidentes.' },
          { id: 'b', group: 'Técnica', txt: 'Mide un contaminante en el aire y lo compara con su VLA.', expect: 'Higiene industrial', why: 'Previene las enfermedades profesionales.' },
          { id: 'c', group: 'Técnica', txt: 'Pone un reposamuñecas y adapta el puesto a la persona.', expect: 'Ergonomía', why: 'Evita la fatiga física o mental.' },
          { id: 'd', group: 'Técnica', txt: 'Cuida la selección de personal, la orientación profesional y el clima laboral.', expect: 'Psicología laboral', why: 'Previene los daños psicológicos.' },
          { id: 'e', group: 'Técnica', txt: 'Hace la vigilancia de la salud y la rehabilitación.', expect: 'Medicina laboral', why: 'Mantiene la salud del trabajador.' }
        ]
      },
      {
        t: 'Caso 1: ruido', task: 'Completa la cadena para el ruido de las máquinas de un taller.', lang: 'text', prose: true,
        how: 'El ruido es un agente físico (factor medioambiental), así que lo combate la <b>higiene industrial</b>. La protección colectiva va primero: <b>insonorización y aislamiento</b>. El EPI del oído, como complemento: <b>tapones u orejeras</b>.',
        hint: 'Primero lo que protege a todos; después lo que lleva cada uno.',
        code: 'Riesgo: ruido de las máquinas de un taller\nTipo de factor: ⟦f⟧\nTécnica de prevención: ⟦t⟧\nProtección colectiva (primero): ⟦c⟧\nEPI (complemento): ⟦e⟧',
        holes: {
          f: { ok: ['Medioambiental (agente físico)'], que: 'el tipo de factor' },
          t: { ok: ['Higiene industrial'], que: 'la técnica', bad: { 'Seguridad en el trabajo': 'Seguridad en el trabajo lucha contra los accidentes. Contra un agente del ambiente, como el ruido, actúa la higiene industrial.' } },
          c: { ok: ['Insonorización y aislamiento'], que: 'la protección colectiva' },
          e: { ok: ['Tapones u orejeras'], que: 'el EPI', bad: { 'Insonorización y aislamiento': 'Eso protege a todos: es colectiva. El EPI lo lleva cada trabajador.' } }
        },
        extra: [['Seguridad en el trabajo', 'Es contra los accidentes, no contra los agentes del ambiente.'], ['Barandillas y redes', 'Son contra las caídas.'], ['Gafas', 'Protegen los ojos, no el oído.']],
        recap: ['Ruido → medioambiental físico → higiene industrial → insonorización → tapones u orejeras.']
      },
      {
        t: 'Caso 2: andamio', task: 'Completa la cadena para un trabajo en un andamio alto.', lang: 'text', prose: true,
        how: 'Una caída a distinto nivel es un riesgo mecánico: <b>condiciones de seguridad</b>. Lo combate la <b>seguridad en el trabajo</b>. Protección colectiva: <b>barandillas y redes</b>. EPI de todo el cuerpo: <b>arnés</b>.',
        hint: 'Las caídas provocan accidentes, no enfermedades.',
        code: 'Riesgo: caída desde un andamio\nTipo de factor: ⟦f⟧\nTécnica de prevención: ⟦t⟧\nProtección colectiva (primero): ⟦c⟧\nEPI (complemento): ⟦e⟧',
        holes: {
          f: { ok: ['Condiciones de seguridad'], que: 'el tipo de factor', bad: { 'Medioambiental (agente físico)': 'Una caída no es un agente del ambiente: es un riesgo mecánico de las condiciones de seguridad.' } },
          t: { ok: ['Seguridad en el trabajo'], que: 'la técnica' },
          c: { ok: ['Barandillas y redes'], que: 'la protección colectiva' },
          e: { ok: ['Arnés'], que: 'el EPI', bad: { 'Barandillas y redes': 'Protegen a todos: son colectivas.' } }
        },
        extra: [['Medioambiental (agente físico)', 'Una caída es un riesgo mecánico, no un agente del ambiente.'], ['Higiene industrial', 'Es contra los contaminantes, no contra las caídas.'], ['Tapones u orejeras', 'Son para el ruido.']],
        recap: ['Caída → condiciones de seguridad → seguridad en el trabajo → barandillas y redes → arnés.']
      },
      {
        t: 'Caso 3: sustancia tóxica', task: 'Completa la cadena para un taller con una sustancia tóxica en el aire.', lang: 'text', prose: true,
        how: 'Las sustancias tóxicas son agentes químicos (medioambientales): <b>higiene industrial</b>. Protección colectiva contra los riesgos ambientales: <b>ventiladores y extractores</b>. EPI de las vías respiratorias: <b>mascarilla</b>.',
        hint: 'Lo colectivo saca el aire sucio; el EPI filtra el que respiras.',
        code: 'Riesgo: una sustancia tóxica en el aire\nTipo de factor: ⟦f⟧\nTécnica de prevención: ⟦t⟧\nProtección colectiva (primero): ⟦c⟧\nEPI (complemento): ⟦e⟧',
        holes: {
          f: { ok: ['Medioambiental (agente químico)'], que: 'el tipo de factor' },
          t: { ok: ['Higiene industrial'], que: 'la técnica' },
          c: { ok: ['Ventiladores y extractores'], que: 'la protección colectiva' },
          e: { ok: ['Mascarilla'], que: 'el EPI', bad: { 'Ventiladores y extractores': 'Protegen a todos: son colectivos.' } }
        },
        extra: [['Medioambiental (agente biológico)', 'Biológicos son virus, bacterias y hongos.'], ['Ergonomía', 'Adapta el puesto a la persona; no mide contaminantes.'], ['Guantes', 'Protegen las manos, no las vías respiratorias.']],
        recap: ['Sustancia tóxica en el aire → medioambiental químico → higiene industrial → ventiladores y extractores → mascarilla.']
      },
      {
        t: 'Los EPI', task: 'Pon cada obligación en su columna.', layout: 'dos',
        how: 'Los EPI son un <b>complemento</b> de la protección colectiva y tienen que llevar la marca <b>CE</b>. El empresario los da gratis, vigila que se usen, informa y enseña a usarlos. El trabajador los usa y cuida, los guarda y avisa de cualquier defecto.',
        hint: 'Quien paga y enseña, y quien usa y cuida.',
        items: [
          ['Darlos gratis', 'Los paga siempre el empresario.'],
          ['Vigilar que se usen', 'Es del empresario.'],
          ['Informar de qué riesgos protegen y cuándo usarlos', 'Es del empresario, antes de usarlos.'],
          ['Enseñar a usarlos y dar instrucciones de mantenimiento', 'Es del empresario.'],
          ['Usarlos y cuidarlos bien', 'Es del trabajador.'],
          ['Guardarlos en su sitio después de usarlos', 'Es del trabajador.'],
          ['Avisar enseguida de cualquier defecto o daño', 'Al superior; es del trabajador.']
        ],
        zones: [
          { id: 'emp', label: 'Empresario', expect: ['Darlos gratis', 'Vigilar que se usen', 'Informar de qué riesgos protegen y cuándo usarlos', 'Enseñar a usarlos y dar instrucciones de mantenimiento'] },
          { id: 'tra', label: 'Trabajador', expect: ['Usarlos y cuidarlos bien', 'Guardarlos en su sitio después de usarlos', 'Avisar enseguida de cualquier defecto o daño'] }
        ],
        recap: ['Empresario: gratis, vigilar, informar y enseñar. Trabajador: usar, cuidar, guardar y avisar.']
      }
    ],
    final: { repaso: [
      'Prevención: sobre la causa. Protección: sobre el trabajador.',
      'La protección colectiva va antes que la individual; los EPI son un complemento, con marca CE.',
      'Ruido: insonorización y tapones. Caídas: barandillas y arnés. Sustancia tóxica en el aire: extractores y mascarilla.',
      'Seguridad contra accidentes, higiene contra contaminantes, ergonomía adapta el puesto.'
    ] }
  },
  {
    id: 'fuego', grupo: 'ut35', tag: 'UT4 y UT5 · Emergencias', t: 'Señales, fuego y emergencias', sub: 'Colores, clases de fuego, extintores y equipos de emergencia',
    enun: ['La señalización complementa las demás medidas, no las sustituye. Aquí repasas los colores, cómo se apaga cada clase de fuego y quién actúa en cada tipo de emergencia.'],
    steps: [
      {
        t: 'Colores de las señales', task: 'Elige el color de cada significado.',
        how: '<b>Rojo</b>: prohibición, comportamientos peligrosos y material contra incendios. <b>Amarillo</b>: advertencia. <b>Azul</b>: obligación, por ejemplo usar un EPI. <b>Verde</b>: salvamento o auxilio (puertas, salidas, material y puestos de socorro).',
        hint: 'El extintor está señalado en rojo; la salida de emergencia, en verde.',
        tokens: [['Color', ['Rojo', 'Amarillo', 'Azul', 'Verde']]],
        slots: [
          { id: 'a', group: 'Color', txt: 'Prohibido fumar', expect: 'Rojo', why: 'Prohibición.' },
          { id: 'b', group: 'Color', txt: 'Dónde está el extintor', expect: 'Rojo', why: 'El material contra incendios también va en rojo.',
            bad: { 'Verde': 'Verde es salvamento y socorro. El material contra incendios va en rojo.' } },
          { id: 'c', group: 'Color', txt: 'Atención: riesgo eléctrico', expect: 'Amarillo', why: 'Advertencia.' },
          { id: 'd', group: 'Color', txt: 'Uso obligatorio del casco', expect: 'Azul', why: 'Obligación.' },
          { id: 'e', group: 'Color', txt: 'Salida de emergencia', expect: 'Verde', why: 'Salvamento o auxilio.' }
        ]
      },
      {
        t: 'Clases de fuego', task: 'Elige la clase de cada fuego y el mejor agente extintor.',
        how: '<b>A</b>: sólidos; agua pulverizada (excelente). <b>B</b>: líquidos; polvo BC (excelente), nunca agua a chorro. <b>C</b>: gases; polvo BC o ABC y cerrar la válvula siempre que se pueda. <b>D</b>: metales; polvos químicos especiales. El polvo <b>ABC</b> es polivalente: vale para A, B y C.',
        hint: 'A de los sólidos, B de los líquidos, C de los gases y D de los metales.',
        tokens: [['Clase', ['A', 'B', 'C', 'D']], ['Agente', ['Agua pulverizada', 'Polvo BC', 'Agua a chorro', 'Polvos especiales', 'Polvo ABC']]],
        slots: [
          { id: 'a', group: 'Clase', txt: 'Madera, plástico o tela', expect: 'A', why: 'Sólidos.' },
          { id: 'b', group: 'Clase', txt: 'Gasolina, pinturas o disolventes', expect: 'B', why: 'Líquidos y sólidos que se licuan.' },
          { id: 'c', group: 'Clase', txt: 'Butano o propano', expect: 'C', why: 'Gases. Además, cierra la válvula siempre que se pueda.' },
          { id: 'd', group: 'Clase', txt: 'Magnesio o aluminio en polvo', expect: 'D', why: 'Metales.' },
          { id: 'e', group: 'Agente', txt: 'El mejor para un fuego de clase A', expect: 'Agua pulverizada', why: 'Es excelente para sólidos.' },
          { id: 'f', group: 'Agente', txt: 'El mejor para un fuego de gasolina', expect: 'Polvo BC', why: 'Es excelente para la clase B.',
            bad: { 'Agua a chorro': 'Los fuegos de líquidos no se apagan con agua a chorro.' } },
          { id: 'g', group: 'Agente', txt: 'Para un fuego de metales', expect: 'Polvos especiales', why: 'Polvos químicos especiales.' },
          { id: 'h', group: 'Agente', txt: 'Uno solo que valga para A, B y C', expect: 'Polvo ABC', why: 'Es el polivalente.' }
        ]
      },
      {
        t: 'Triángulo y tetraedro', task: 'Completa los elementos del fuego.', lang: 'text', prose: true,
        how: 'El <b>triángulo del fuego</b> tiene 3 elementos; si quitas uno, el fuego se apaga. El <b>tetraedro</b> añade un cuarto.',
        hint: 'El comburente es el oxígeno.',
        code: 'Triángulo: ⟦a⟧ + ⟦b⟧ + ⟦c⟧\nTetraedro: los tres + ⟦d⟧',
        holes: {
          a: { ok: ['Combustible'], que: 'un elemento del triángulo', set: 't' },
          b: { ok: ['Comburente (oxígeno)'], que: 'un elemento del triángulo', set: 't' },
          c: { ok: ['Calor'], que: 'un elemento del triángulo', set: 't' },
          d: { ok: ['Reacción en cadena'], que: 'lo que añade el tetraedro', why: 'Es el cuarto elemento.' }
        },
        extra: [['Agua', 'Es un agente extintor, no un elemento del fuego.']],
        recap: ['Triángulo: combustible, comburente (oxígeno) y calor. Tetraedro: además, la reacción en cadena.']
      },
      {
        t: 'Emergencias', task: 'Elige el tipo de emergencia o el equipo de cada caso.',
        how: '<b>Conato</b>: se controla fácil con el personal y los medios del centro. <b>Parcial</b>: hacen falta los equipos de intervención formados. <b>General</b>: peligro grave, ayuda externa y quizá evacuación. Equipos: el <b>jefe de emergencias</b> coordina y habla con los servicios externos; <b>primera intervención</b> usa los extintores de su zona; <b>alarma y evacuación</b> da la alarma y evacúa su zona.',
        hint: 'Si tú solo lo apagas con el extintor de la zona, es un conato.',
        tokens: [['Tipo', ['Conato de emergencia', 'Emergencia parcial', 'Emergencia general']], ['Equipo', ['Jefe de emergencias', 'Jefe de intervención', 'Alarma y evacuación', 'Primeros auxilios', 'Primera intervención', 'Segunda intervención']]],
        slots: [
          { id: 'a', group: 'Tipo', txt: 'Arde una papelera y la apagas con el extintor de la zona.', expect: 'Conato de emergencia', why: 'Se controla fácil y rápido con los medios del centro.' },
          { id: 'b', group: 'Tipo', txt: 'Un fuego controlable que necesita a los equipos de intervención con formación especial.', expect: 'Emergencia parcial', why: 'Es controlable, pero no basta con cualquiera.' },
          { id: 'c', group: 'Tipo', txt: 'Peligro grave: hace falta ayuda externa y puede que evacuar.', expect: 'Emergencia general', why: 'Medios propios y ayuda externa.' },
          { id: 'd', group: 'Equipo', txt: 'Coordina todos los equipos y habla con los servicios externos.', expect: 'Jefe de emergencias', why: 'También da la alarma.' },
          { id: 'e', group: 'Equipo', txt: 'Controla la emergencia con los extintores de su zona.', expect: 'Primera intervención', why: 'Usa los medios de su zona.',
            bad: { 'Segunda intervención': 'La segunda ayuda cuando la primera no puede, con medios de zonas de al lado.' } },
          { id: 'f', group: 'Equipo', txt: 'Da la alarma en su zona y dirige la evacuación.', expect: 'Alarma y evacuación', why: 'Es su función.' },
          { id: 'g', group: 'Equipo', txt: 'Atiende a los heridos.', expect: 'Primeros auxilios', why: 'Es su función.' }
        ]
      }
    ],
    final: { repaso: [
      'Rojo prohibición y contra incendios; amarillo advertencia; azul obligación; verde salvamento.',
      'A sólidos (agua pulverizada), B líquidos (polvo BC, nunca agua a chorro), C gases (cerrar la válvula), D metales (polvos especiales). ABC polivalente.',
      'Triángulo: combustible, comburente y calor; tetraedro: más la reacción en cadena.',
      'Conato, parcial y general. Primera intervención usa los extintores de su zona.'
    ] }
  },
  {
    id: 'auxilios', grupo: 'ut35', tag: 'UT5 · Primeros auxilios', t: 'Primeros auxilios', sub: 'El protocolo PAS, quemaduras, fracturas y el botiquín',
    enun: ['Los primeros auxilios son las pautas mínimas para preservar la vida, aliviar el sufrimiento y evitar secuelas. Explicar el protocolo PAS es una pregunta de escribir muy probable.'],
    steps: [
      {
        t: 'El protocolo PAS', task: 'Ordena lo que haces ante un accidente.', lang: 'text', prose: true,
        how: '<b>P · Proteger</b>: tú primero, con calma, buscando los riesgos y asegurando la zona y al herido. <b>A · Avisar</b>: al 112, diciendo qué ha pasado, dónde y cuántos heridos hay. <b>S · Socorrer</b>, solo si sabes: valoración primaria (consciencia y respiración); si no respira, RCP y desfibrilador; después, valoración secundaria.',
        hint: 'Si tú te haces daño, ya hay dos heridos.',
        code: 'P · Proteger\n1. ⟦a⟧\nA · Avisar\n2. ⟦b⟧\nS · Socorrer (solo si sabes)\n3. ⟦c⟧\n4. ⟦d⟧\n5. ⟦e⟧',
        holes: {
          a: { ok: ['Protegerte tú y asegurar la zona'], que: 'el paso 1' },
          b: { ok: ['Llamar al 112'], que: 'el paso 2' },
          c: { ok: ['Comprobar consciencia y respiración'], que: 'el paso 3', bad: { 'Si no respira, RCP y desfibrilador': 'Primero hay que saber si respira: la valoración primaria va antes que la RCP.' } },
          d: { ok: ['Si no respira, RCP y desfibrilador'], que: 'el paso 4' },
          e: { ok: ['Buscar fracturas, quemaduras y hemorragias'], que: 'el paso 5', bad: { 'Comprobar consciencia y respiración': 'Consciencia y respiración es la valoración primaria, que va antes. La secundaria busca fracturas, quemaduras y hemorragias.' } }
        },
        recap: ['Proteger → avisar al 112 → valoración primaria (consciencia y respiración) → RCP y DESA si no respira → valoración secundaria (fracturas, quemaduras y hemorragias).']
      },
      {
        t: 'Quemaduras y fracturas', task: 'Elige el tipo de cada caso.',
        how: 'Quemaduras según la profundidad: <b>1.er grado</b>, solo la epidermis (enrojecimiento y dolor, sin ampollas); <b>2.º grado</b>, epidermis y dermis (ampollas y mucho dolor); <b>3.er grado</b>, todas las capas (piel negra o blanquecina; no duele porque destruye los nervios). Fractura <b>cerrada</b>: la piel está entera. <b>Abierta</b>: el hueso rompe la piel.',
        hint: 'La de 3.er grado no duele.',
        tokens: [['Quemadura', ['1.er grado', '2.º grado', '3.er grado']], ['Fractura', ['Cerrada', 'Abierta']]],
        slots: [
          { id: 'a', group: 'Quemadura', txt: 'Piel roja y dolor, sin ampollas, como una quemadura del sol.', expect: '1.er grado', why: 'Solo afecta a la epidermis.' },
          { id: 'b', group: 'Quemadura', txt: 'Ampollas y mucho dolor.', expect: '2.º grado', why: 'Afecta a la epidermis y a la dermis.' },
          { id: 'c', group: 'Quemadura', txt: 'Piel negra o blanquecina, y no duele.', expect: '3.er grado', why: 'Afecta a todas las capas y destruye los nervios.',
            bad: { '1.er grado': 'Que no duela no la hace leve: es la más grave, porque destruye los nervios.' } },
          { id: 'd', group: 'Fractura', txt: 'Dolor, hinchazón y deformidad, pero no se ve el hueso.', expect: 'Cerrada', why: 'La piel está entera.' },
          { id: 'e', group: 'Fractura', txt: 'El hueso ha roto la piel y está sangrando.', expect: 'Abierta', why: 'Hay herida y riesgo de infección: se tapa con gasa estéril.' }
        ]
      },
      {
        t: 'Qué hacer y qué no', task: 'Separa lo que se hace de lo que no se hace.', layout: 'dos',
        how: '<b>Quemadura</b>: enfriar con agua unos minutos y cubrir con gasa estéril; no romper las ampollas, no quitar la ropa pegada y no echar pomadas. <b>Fractura</b>: no mover al herido ni recolocar el hueso; inmovilizar la zona tal como está y llamar al 112. El <b>botiquín</b> es obligatorio y no debe contener medicamentos.',
        hint: 'Hay cinco que no se hacen.',
        items: [
          ['Enfriar la quemadura con agua unos minutos', 'Es lo primero con una quemadura.'],
          ['Cubrir la quemadura con gasa estéril', 'Así se protege de infecciones.'],
          ['Inmovilizar la fractura tal como está', 'Sin mover ni recolocar nada.'],
          ['Tapar una fractura abierta con gasa estéril', 'Hay herida y riesgo de infección.'],
          ['Romper las ampollas', 'No se rompen.'],
          ['Quitar la ropa pegada a la quemadura', 'No se quita.'],
          ['Echar pomada en la quemadura', 'No se echan pomadas.'],
          ['Recolocar el hueso', 'Nunca: se inmoviliza tal como está.'],
          ['Tener medicamentos en el botiquín', 'El botiquín no debe contener medicamentos.']
        ],
        zones: [
          { id: 'si', label: 'Se hace', cls: 'si', expect: ['Enfriar la quemadura con agua unos minutos', 'Cubrir la quemadura con gasa estéril', 'Inmovilizar la fractura tal como está', 'Tapar una fractura abierta con gasa estéril'] },
          { id: 'no', label: 'No se hace', cls: 'no', expect: ['Romper las ampollas', 'Quitar la ropa pegada a la quemadura', 'Echar pomada en la quemadura', 'Recolocar el hueso', 'Tener medicamentos en el botiquín'] }
        ],
        recap: ['Quemadura: agua y gasa estéril; ni ampollas, ni ropa pegada, ni pomadas.', 'Fractura: inmovilizar tal como está y llamar al 112. Botiquín sin medicamentos.']
      }
    ],
    final: { repaso: [
      'PAS: Proteger, Avisar (112) y Socorrer, en ese orden.',
      'Valoración primaria: consciencia y respiración. Si no respira, RCP y DESA. Secundaria: fracturas, quemaduras y hemorragias.',
      'Quemaduras de 1.er, 2.º y 3.er grado; la de 3.er grado no duele.',
      'El botiquín no lleva medicamentos.'
    ] }
  }
  ]
};
