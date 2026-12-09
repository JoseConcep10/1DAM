/* TutorSSF · Sistemas informáticos, UT2. Datos para comun/tutor.js (formato explicado al principio de ese archivo).
   Fuente: resumen de la UT2 (T1 licencias, T2 software según el entorno, T3 documentación y herramientas) y sus ejercicios de desarrollo. */
window.TUTOR = {
  store: 'tutorssf.v1', temaKey: 'tutorssf.tema',
  eyebrow: 'Sistemas informáticos · UT2',
  intro: 'Son los temas del examen de la UT2, partidos en pasos cortos: licencias, tipos de software, correo, transferencia de ficheros, Markdown y documentación. Arrastra cada ficha a su sitio (o tócala y luego toca el sitio), pulsa «Comprobar» y te explico lo que esté mal para que lo corrijas y sigas.',
  grupos: [
    ['lic', 'Licencias y tipos de software', 'Software libre y copyleft, licencias de software, modalidades comerciales, Creative Commons y en qué entorno se usa cada programa.'],
    ['doc', 'Documentación y herramientas', 'Qué documento hace falta en cada caso, Markdown, el correo profesional, FTP y SFTP, búsquedas y ofimática.']
  ],
  ejercicios: [
  /* ====================== LICENCIAS ====================== */
  {
    id: 'libre', grupo: 'lic', tag: 'T1 · Licencias', t: 'Software libre y licencias', sub: 'Las 4 libertades, copyleft y qué licencia elegir',
    enun: ['Cuando «compras» un programa no compras el programa: compras una **licencia**, que fija qué puedes hacer con él (usar, copiar, modificar y distribuir). Aquí repasas el software libre y las licencias de software más conocidas.'],
    steps: [
      {
        t: 'Las 4 libertades', task: 'Elige a qué libertad corresponde cada frase.',
        how: 'El software libre (FSF) respeta cuatro libertades, numeradas desde la <b>0</b>. La 1 y la 3 necesitan el <b>código fuente</b>. Libre no significa gratis: puede ser de pago.',
        hint: 'Se empieza a contar en 0: la primera es usarlo.',
        tokens: [['Libertad', ['Libertad 0', 'Libertad 1', 'Libertad 2', 'Libertad 3']]],
        slots: [
          { id: 'a', group: 'Libertad', txt: 'Ejecutar el programa con cualquier propósito, también comercial.', expect: 'Libertad 0', why: 'Es la primera: usarlo para lo que quieras.' },
          { id: 'b', group: 'Libertad', txt: 'Estudiarlo y modificarlo. Hace falta el código fuente.', expect: 'Libertad 1', why: 'Para estudiar cómo funciona necesitas el código fuente.' },
          { id: 'c', group: 'Libertad', txt: 'Redistribuir copias.', expect: 'Libertad 2', why: 'Puedes pasar copias a otras personas.' },
          { id: 'd', group: 'Libertad', txt: 'Mejorarlo y publicar las mejoras. Hace falta el código fuente.', expect: 'Libertad 3', why: 'Para publicar tus mejoras también necesitas el código fuente.',
            bad: { 'Libertad 1': 'La 1 es estudiar y modificar para ti. Publicar las mejoras para los demás es la 3.' } }
        ]
      },
      {
        t: 'Verdadero o falso', task: 'Separa las frases ciertas de las falsas.', layout: 'dos',
        how: '<b>Copyleft</b> es usar los derechos de autor para obligar a que las versiones derivadas sigan siendo libres. No es dominio público ni significa «no comercial»: la GPL y CC BY-SA permiten vender. <b>Open source</b> se centra en el desarrollo colaborativo y la calidad; el software libre, en la ética y la libertad del usuario.',
        hint: 'Hay cuatro falsas. Fíjate en las que mezclan gratis con libre.',
        items: [
          ['Libre no es lo mismo que gratis: puede ser de pago', 'Libre habla de libertades, no de precio.'],
          ['La libertad 1 y la 3 necesitan el código fuente', 'Estudiar y publicar mejoras sin el código no es posible.'],
          ['Copyleft obliga a que los derivados sigan siendo libres', 'Es su definición.'],
          ['La GPL permite vender el programa', 'Copyleft no significa «no comercial».'],
          ['Open source se centra en el desarrollo colaborativo y la calidad', 'El software libre se centra en la ética y la libertad del usuario.'],
          ['Copyleft es lo mismo que dominio público', 'En dominio público no hay derechos patrimoniales; el copyleft usa los derechos de autor.'],
          ['Copyleft significa que no se puede vender', 'La GPL y CC BY-SA permiten vender.'],
          ['Freeware es lo mismo que software libre', 'Freeware habla del precio: es gratis, pero normalmente propietario.'],
          ['Si un programa es gratis, puedes modificarlo', 'Gratis no quiere decir que se pueda modificar. Chrome es gratis y no se puede estudiar ni modificar.']
        ],
        zones: [
          { id: 'v', label: 'Verdadero', cls: 'si', expect: ['Libre no es lo mismo que gratis: puede ser de pago', 'La libertad 1 y la 3 necesitan el código fuente', 'Copyleft obliga a que los derivados sigan siendo libres', 'La GPL permite vender el programa', 'Open source se centra en el desarrollo colaborativo y la calidad'] },
          { id: 'f', label: 'Falso', cls: 'no', expect: ['Copyleft es lo mismo que dominio público', 'Copyleft significa que no se puede vender', 'Freeware es lo mismo que software libre', 'Si un programa es gratis, puedes modificarlo'] }
        ],
        recap: ['Libre ≠ gratis. Copyleft: los derivados siguen libres, y se puede vender.', 'Freeware: gratis, pero normalmente propietario.']
      },
      {
        t: 'Cada licencia', task: 'Elige la licencia que describe cada frase.',
        how: '<b>Copyleft</b>: GPL (fuerte), LGPL (débil, para librerías) y MPL (por archivo). <b>Permisivas</b>: MIT, BSD y Apache 2.0; con ellas puedes cerrar el código.',
        hint: 'Copyleft fuerte, débil o por archivo; o permisiva y con qué condición.',
        tokens: [['Licencia', ['GPL', 'LGPL', 'MPL', 'MIT', 'BSD', 'Apache 2.0']]],
        slots: [
          { id: 'a', group: 'Licencia', txt: 'Copyleft fuerte: si distribuyes una versión modificada, publicas todo el derivado con la misma licencia y su código. Linux la usa (v2).', expect: 'GPL', why: 'Con la GPL no puedes hacer software cerrado.' },
          { id: 'b', group: 'Licencia', txt: 'Copyleft débil, para librerías: se puede enlazar desde software cerrado y solo publicas los cambios de la librería.', expect: 'LGPL', why: 'La L viene de librería: enlazarla no obliga a abrir tu programa.',
            bad: { 'GPL': 'Con la GPL todo el derivado tiene que ser libre. La que deja enlazar desde software cerrado es la LGPL.' } },
          { id: 'c', group: 'Licencia', txt: 'Copyleft por archivo: solo publicas los archivos modificados. La usan Firefox y LibreOffice.', expect: 'MPL', why: 'El límite del copyleft está en cada archivo.' },
          { id: 'd', group: 'Licencia', txt: 'Permisiva: puedes cerrar el código; solo conservas el aviso de copyright y la licencia.', expect: ['MIT', 'BSD'], why: 'Es la MIT. La BSD funciona igual.' },
          { id: 'e', group: 'Licencia', txt: 'Como la MIT, pero la versión de 3 cláusulas prohíbe usar el nombre de los autores para promocionar.', expect: 'BSD', why: 'Esa cláusula es la que la distingue de la MIT.' },
          { id: 'f', group: 'Licencia', txt: 'Permisiva: conservas el archivo NOTICE, indicas los cambios y da licencia de patentes.', expect: 'Apache 2.0', why: 'NOTICE y patentes son lo propio de Apache 2.0.' }
        ]
      },
      {
        t: '¿Qué licencia eliges?', task: 'Lee cada caso y elige la licencia.',
        how: 'Si quieres que puedan cerrar el código: <b>permisiva</b>. Si quieres que los derivados sigan libres: <b>GPL</b>. Para una librería que se pueda enlazar desde programas comerciales: <b>LGPL</b>. Para textos, fotos o documentación: <b>Creative Commons</b>, que no es para código.',
        hint: 'Una de las cosas no es código.',
        tokens: [['Licencia', ['MIT', 'GPL', 'LGPL', 'Creative Commons']]],
        slots: [
          { id: 'a', group: 'Licencia', txt: 'Quieres que cualquiera use tu librería, incluso en programas cerrados, y que solo te citen.', expect: 'MIT', why: 'Una permisiva: MIT (o BSD o Apache).',
            bad: { 'LGPL': 'Con la LGPL los cambios de la librería tienen que seguir libres. Si solo pides que te citen, es una permisiva: MIT.' } },
          { id: 'b', group: 'Licencia', txt: 'Quieres que todo el que distribuya una versión modificada publique también su código.', expect: 'GPL', why: 'Es el copyleft fuerte.' },
          { id: 'c', group: 'Licencia', txt: 'Una librería que se pueda enlazar desde programas comerciales, pero cuyos cambios sigan libres.', expect: 'LGPL', why: 'Copyleft débil, pensado para librerías.' },
          { id: 'd', group: 'Licencia', txt: 'Los apuntes y el manual de tu proyecto.', expect: 'Creative Commons', why: 'Por ejemplo CC BY-SA. No es una licencia de software.',
            bad: { 'GPL': 'La GPL es para software. Para apuntes y manuales se usa Creative Commons.', 'MIT': 'La MIT es para software. Para apuntes y manuales se usa Creative Commons.' } }
        ]
      }
    ],
    final: { repaso: [
      'Libertad 0 usar, 1 estudiar y modificar, 2 redistribuir, 3 mejorar y publicar. La 1 y la 3 necesitan el código fuente.',
      'GPL copyleft fuerte; LGPL débil (librerías); MPL por archivo; MIT, BSD y Apache permisivas.',
      'BSD de 3 cláusulas: no usar el nombre de los autores. Apache: NOTICE y patentes.',
      'Para contenidos, Creative Commons.'
    ] }
  },
  {
    id: 'modalidades', grupo: 'lic', tag: 'T1 y T2 · Tipos', t: 'Modalidades y tipos de software', sub: 'Propietario, freeware, OEM, suscripción… y on-premise o SaaS',
    enun: ['Preguntas de clasificar: el tipo de licencia por su ejemplo, la modalidad comercial, el propósito del programa y si se instala en la empresa o se usa desde el navegador.'],
    steps: [
      {
        t: 'Tipo de licencia', task: 'Elige el tipo de cada ejemplo.',
        how: '<b>Propietario</b>: la EULA prohíbe copiar, modificar o descompilar. <b>Freeware</b>: gratis, pero normalmente propietario. <b>Shareware</b>: lo pruebas gratis un tiempo o con funciones limitadas y luego pagas. <b>Dominio público</b>: sin derechos patrimoniales. <b>Software libre</b>: respeta las 4 libertades.',
        hint: 'Gratis y libre no son lo mismo.',
        tokens: [['Tipo', ['Propietario', 'Freeware', 'Shareware', 'Dominio público', 'Software libre']]],
        slots: [
          { id: 'a', group: 'Tipo', txt: 'Windows o Photoshop.', expect: 'Propietario', why: 'La licencia de usuario final (EULA) restringe lo que puedes hacer.' },
          { id: 'b', group: 'Tipo', txt: 'Google Chrome: gratis, pero no lo puedes estudiar ni modificar.', expect: 'Freeware', why: 'Freeware habla del precio, no de la licencia.',
            bad: { 'Software libre': 'Gratis no es lo mismo que libre. Chrome es freeware: gratis, pero propietario.', 'Propietario': 'Es verdad que su licencia es propietaria, pero la pista es que es gratis. Ese tipo se llama freeware.' } },
          { id: 'c', group: 'Tipo', txt: 'WinRAR: lo pruebas gratis un tiempo y luego se paga.', expect: 'Shareware', why: 'Prueba gratis y después pago.' },
          { id: 'd', group: 'Tipo', txt: 'CC0 o Unlicense.', expect: 'Dominio público', why: 'El autor renuncia a sus derechos patrimoniales.' },
          { id: 'e', group: 'Tipo', txt: 'Linux o Firefox.', expect: 'Software libre', why: 'Respetan las 4 libertades (y son también open source).' }
        ]
      },
      {
        t: 'Modalidad comercial', task: 'Elige la modalidad de cada licencia.',
        how: '<b>OEM</b>: preinstalada y ligada al equipo. <b>Retail</b>: se compra aparte y se puede trasladar. <b>Por volumen</b>: muchas instalaciones gestionadas a la vez. <b>Suscripción</b>: pago mensual o anual; si dejas de pagar, deja de funcionar. <b>Perpetua</b>: pago único. <b>Educativa</b>: barata o gratis para alumnado y profesorado.',
        hint: 'OEM y Retail se diferencian en si puedes pasarla a otro equipo.',
        tokens: [['Modalidad', ['OEM', 'Retail', 'Por volumen', 'Suscripción', 'Perpetua', 'Educativa']]],
        slots: [
          { id: 'a', group: 'Modalidad', txt: 'El Windows que viene en un portátil nuevo.', expect: 'OEM', why: 'Va ligado a ese equipo y no se pasa a otro.' },
          { id: 'b', group: 'Modalidad', txt: 'Una licencia individual de Windows que compras aparte y pasas a otro equipo desinstalándola del anterior.', expect: 'Retail', why: 'Se compra aparte y se puede trasladar.',
            bad: { 'OEM': 'La OEM va ligada al equipo y no se pasa a otro. La que se traslada es la Retail.' } },
          { id: 'c', group: 'Modalidad', txt: 'Las licencias de un centro educativo, gestionadas de forma centralizada.', expect: 'Por volumen', why: 'Muchas instalaciones con una gestión central.' },
          { id: 'd', group: 'Modalidad', txt: 'Microsoft 365 o Adobe CC.', expect: 'Suscripción', why: 'Pagas cada mes o cada año, con actualizaciones; si dejas de pagar, deja de funcionar.' },
          { id: 'e', group: 'Modalidad', txt: 'Office LTSC 2024.', expect: 'Perpetua', why: 'Pagas una vez y usas esa versión siempre.' },
          { id: 'f', group: 'Modalidad', txt: 'JetBrains para estudiantes.', expect: 'Educativa', why: 'Gratis o barata para estudiar. Conviene leer si permite uso comercial.' }
        ]
      },
      {
        t: 'Según su propósito', task: 'Clasifica cada programa.', layout: 'dos',
        how: '<b>De sistema</b>: gestiona el hardware. <b>De aplicación</b>: tareas del usuario. <b>De programación</b>: crear programas. <b>Utilidades</b>: mantenimiento y apoyo.',
        hint: 'Un antivirus no es para el usuario en sí: mantiene el equipo.',
        items: [
          ['Sistema operativo', 'Gestiona el hardware.'],
          ['Firmware (UEFI o BIOS)', 'Es software de sistema.'],
          ['Drivers', 'Hacen funcionar el hardware: son de sistema.'],
          ['Navegador', 'Una tarea del usuario.'],
          ['Ofimática', 'Una tarea del usuario.'],
          ['VLC o GIMP', 'Multimedia: tareas del usuario.'],
          ['VS Code o IntelliJ', 'Son IDE: para crear programas.'],
          ['Compiladores', 'Para crear programas.'],
          ['Git', 'Herramienta de programación.'],
          ['Compresores', 'Utilidad de apoyo.'],
          ['Antivirus', 'Utilidad de mantenimiento.'],
          ['Cortafuegos', 'Utilidad de apoyo.'],
          ['Monitor del sistema', 'Utilidad de mantenimiento.']
        ],
        zones: [
          { id: 'sis', label: 'De sistema', expect: ['Sistema operativo', 'Firmware (UEFI o BIOS)', 'Drivers'] },
          { id: 'app', label: 'De aplicación', expect: ['Navegador', 'Ofimática', 'VLC o GIMP'] },
          { id: 'pro', label: 'De programación', expect: ['VS Code o IntelliJ', 'Compiladores', 'Git'] },
          { id: 'uti', label: 'Utilidades', expect: ['Compresores', 'Antivirus', 'Cortafuegos', 'Monitor del sistema'] }
        ],
        recap: ['Sistema: SO, firmware y drivers. Aplicación: navegador, ofimática, multimedia. Programación: IDE, compiladores, Git. Utilidades: compresores, antivirus, cortafuegos, monitor.']
      },
      {
        t: 'On-premise o SaaS', task: 'Pon cada rasgo en su modelo.', layout: 'dos',
        how: '<b>On-premise</b> es como comprar una casa: el programa está instalado en los equipos de la empresa y lo mantiene su propio departamento de informática. <b>SaaS</b> es como alojarse en un hotel: está en los servidores del proveedor, se usa desde el navegador o una app y lo mantiene el proveedor.',
        hint: '¿Dónde está instalado y quién lo mantiene?',
        items: [
          ['Instalado en los equipos de la empresa', 'Es on-premise.'],
          ['Lo mantiene su departamento de informática', 'En on-premise lo mantiene la propia empresa.'],
          ['Licencia perpetua más mantenimiento', 'Es lo normal en on-premise.'],
          ['LibreOffice instalado', 'Es el ejemplo de on-premise.'],
          ['Como comprar una casa', 'Es tuyo y lo mantienes tú.'],
          ['En los servidores del proveedor', 'Es SaaS.'],
          ['Se usa desde el navegador o una app', 'Es SaaS.'],
          ['Suscripción, o gratis con límites', 'Es lo normal en SaaS.'],
          ['Google Docs o Gmail', 'Son los ejemplos de SaaS.'],
          ['Como alojarse en un hotel', 'Usas el servicio y lo mantiene otro.']
        ],
        zones: [
          { id: 'on', label: 'On-premise', expect: ['Instalado en los equipos de la empresa', 'Lo mantiene su departamento de informática', 'Licencia perpetua más mantenimiento', 'LibreOffice instalado', 'Como comprar una casa'] },
          { id: 'saas', label: 'SaaS', expect: ['En los servidores del proveedor', 'Se usa desde el navegador o una app', 'Suscripción, o gratis con límites', 'Google Docs o Gmail', 'Como alojarse en un hotel'] }
        ],
        recap: ['On-premise: en la empresa, lo mantiene la empresa, licencia perpetua. SaaS: en el proveedor, desde el navegador, por suscripción.']
      }
    ],
    final: { repaso: [
      'Freeware es gratis pero normalmente propietario. Shareware: prueba y luego pago.',
      'OEM ligada al equipo; Retail trasladable; suscripción deja de funcionar si no pagas; perpetua, pago único.',
      'Sistema, aplicación, programación y utilidades.',
      'On-premise: comprar una casa. SaaS: alojarse en un hotel.'
    ] }
  },
  {
    id: 'cc', grupo: 'lic', tag: 'T1 · Licencias', t: 'Creative Commons', sub: 'Qué significa cada sigla y qué licencia elegir',
    enun: ['Creative Commons es para **contenidos** (textos, fotos, vídeos, documentación), no para código. Cada licencia junta varias condiciones.'],
    steps: [
      {
        t: 'Cada sigla', task: 'Elige la sigla de cada condición.',
        how: '<b>BY</b>: reconocimiento, está en todas salvo CC0. <b>SA</b>: compartir igual (el copyleft de CC). <b>NC</b>: no comercial. <b>ND</b>: sin derivadas. <b>CC0</b>: el autor renuncia a todo.',
        hint: 'NC = non commercial; ND = no derivatives; SA = share alike.',
        tokens: [['Sigla', ['BY', 'SA', 'NC', 'ND', 'CC0']]],
        slots: [
          { id: 'a', group: 'Sigla', txt: 'Citar al autor, enlazar la licencia y decir si cambiaste algo.', expect: 'BY', why: 'Reconocimiento. Está en todas las licencias salvo CC0.' },
          { id: 'b', group: 'Sigla', txt: 'Lo que hagas a partir de la obra lleva la misma licencia.', expect: 'SA', why: 'Compartir igual: es el copyleft de Creative Commons (Wikipedia usa CC BY-SA).' },
          { id: 'c', group: 'Sigla', txt: 'No se puede usar para ganar dinero.', expect: 'NC', why: 'No comercial. Por eso una licencia NC no es libre.' },
          { id: 'd', group: 'Sigla', txt: 'Se usa tal cual, sin modificar.', expect: 'ND', why: 'Sin obras derivadas.',
            bad: { 'SA': 'SA deja modificar, con la misma licencia. Si no se puede modificar nada, es ND.' } },
          { id: 'e', group: 'Sigla', txt: 'El autor renuncia a todo: dominio público.', expect: 'CC0', why: 'No pide ni siquiera reconocimiento.' }
        ]
      },
      {
        t: '¿Qué licencia pones?', task: 'Lee cada caso y elige la licencia.',
        how: 'Junta las condiciones que pide el caso: ¿hay que citar?, ¿se puede vender?, ¿se puede modificar?, ¿lo modificado tiene que seguir igual de libre?',
        hint: 'Si no se puede retocar, lleva ND. Si tiene que seguir con las mismas condiciones, lleva SA.',
        tokens: [['Licencia', ['CC0', 'CC BY', 'CC BY-SA', 'CC BY-NC-SA', 'CC BY-NC-ND']]],
        slots: [
          { id: 'a', group: 'Licencia', txt: 'Apuntes que otros puedan mejorar, siempre que sigan libres.', expect: 'CC BY-SA', why: 'SA obliga a que las mejoras lleven la misma licencia.' },
          { id: 'b', group: 'Licencia', txt: 'Fotos para blogs, pero no para anuncios ni para retocarlas.', expect: 'CC BY-NC-ND', why: 'NC quita los anuncios (uso comercial) y ND los retoques.',
            bad: { 'CC BY-NC-SA': 'SA deja retocar las fotos. Para prohibir los retoques hace falta ND.' } },
          { id: 'c', group: 'Licencia', txt: 'Un icono sin ninguna condición.', expect: 'CC0', why: 'Dominio público: ni siquiera hay que citar.' },
          { id: 'd', group: 'Licencia', txt: 'Dibujos que se pueden adaptar para educación, sin venderlos y con las mismas condiciones.', expect: 'CC BY-NC-SA', why: 'Adaptar sí (sin ND), vender no (NC) y mismas condiciones (SA).' },
          { id: 'e', group: 'Licencia', txt: 'La licencia de Wikipedia.', expect: 'CC BY-SA', why: 'Wikipedia usa CC BY-SA.' }
        ]
      },
      {
        t: 'De más libre a más restrictiva', task: 'Ordena las licencias.', lang: 'text',
        how: 'Cada condición quita libertad. ND (no tocar) quita más que NC (no vender), y la más cerrada es todos los derechos reservados (©).',
        hint: 'Empieza por la que no pide nada y acaba en ©.',
        code: '1. ⟦o1⟧\n2. ⟦o2⟧\n3. ⟦o3⟧\n4. ⟦o4⟧\n5. ⟦o5⟧\n6. ⟦o6⟧\n7. ⟦o7⟧\n8. ⟦o8⟧',
        holes: {
          o1: { ok: ['CC0'], que: 'la 1.ª (la más libre)' },
          o2: { ok: ['BY'], que: 'la 2.ª' },
          o3: { ok: ['BY-SA'], que: 'la 3.ª' },
          o4: { ok: ['BY-NC'], que: 'la 4.ª' },
          o5: { ok: ['BY-NC-SA'], que: 'la 5.ª' },
          o6: { ok: ['BY-ND'], que: 'la 6.ª', bad: { 'BY-NC-SA': 'BY-NC-SA deja modificar. BY-ND no deja tocar nada, así que es más restrictiva.' } },
          o7: { ok: ['BY-NC-ND'], que: 'la 7.ª' },
          o8: { ok: ['©'], que: 'la 8.ª (la más restrictiva)' }
        },
        recap: ['CC0 → BY → BY-SA → BY-NC → BY-NC-SA → BY-ND → BY-NC-ND → ©.', 'La más restrictiva de Creative Commons es **BY-NC-ND**.']
      }
    ],
    final: { repaso: [
      'BY reconocimiento, SA compartir igual, NC no comercial, ND sin derivadas, CC0 dominio público.',
      'Apuntes que sigan libres: BY-SA. Fotos sin anuncios ni retoques: BY-NC-ND. Icono sin condiciones: CC0.',
      'Una licencia NC no es libre.'
    ] }
  },
  /* ====================== DOCUMENTACIÓN Y HERRAMIENTAS ====================== */
  {
    id: 'documentacion', grupo: 'doc', tag: 'T3 · Documentación', t: 'Documentación técnica', sub: 'Interna o externa, qué documento hace falta y qué lleva un manual de usuario',
    enun: ['Documentar sirve para no perder el conocimiento cuando alguien se va, para que los nuevos aprendan solos y para que las tareas se hagan siempre igual de bien. En el examen puede caer una pregunta de desarrollo: qué lleva un manual de usuario.'],
    steps: [
      {
        t: 'Interna o externa', task: 'Clasifica cada documento.', layout: 'dos',
        how: 'La <b>interna</b> es para el equipo de desarrollo y sistemas. La <b>externa</b>, para usuarios y administradores.',
        hint: '¿Lo lee quien programa o quien usa y administra el programa?',
        items: [
          ['Arquitectura del sistema', 'Diseño, diagramas y tecnologías: para el equipo.'],
          ['Requisitos e historias de usuario', 'Para el equipo que lo desarrolla.'],
          ['Documentación de API', 'Endpoints, autenticación y códigos de error: para desarrolladores.'],
          ['Comentarios de código (Javadoc)', 'Solo los lee quien programa.'],
          ['Diagramas E/R y diccionario de datos', 'La base de datos por dentro: interna.'],
          ['Notas de versión (changelog)', 'Están en la lista de documentación interna.'],
          ['Guía de instalación', 'Para quien pone en marcha el programa.'],
          ['Manual de usuario', 'Cómo usar la interfaz, con lenguaje claro.'],
          ['Guía de resolución de problemas', 'El troubleshooting es para usuarios.'],
          ['Manual de administración', 'Copias, seguridad y monitorización: para administradores.'],
          ['Preguntas frecuentes (FAQ)', 'Para usuarios.']
        ],
        zones: [
          { id: 'int', label: 'Interna', desc: 'Equipo de desarrollo y sistemas', expect: ['Arquitectura del sistema', 'Requisitos e historias de usuario', 'Documentación de API', 'Comentarios de código (Javadoc)', 'Diagramas E/R y diccionario de datos', 'Notas de versión (changelog)'] },
          { id: 'ext', label: 'Externa', desc: 'Usuarios y administradores', expect: ['Guía de instalación', 'Manual de usuario', 'Guía de resolución de problemas', 'Manual de administración', 'Preguntas frecuentes (FAQ)'] }
        ],
        recap: ['Interna: arquitectura, requisitos, API, comentarios, base de datos y changelog.', 'Externa: instalación, manual de usuario, resolución de problemas, administración y FAQ.']
      },
      {
        t: '¿Qué documento hace falta?', task: 'Elige el documento para cada necesidad.',
        how: '<b>Manual de usuario</b>: capturas, pasos y advertencias. <b>Guía de instalación</b>: requisitos, comandos y errores. <b>Informe técnico</b>: portada, índice, desarrollo y conclusiones. <b>Documentación de API</b>: endpoints, JSON y códigos de error. <b>Diagramas</b>: flujo, UML y casos de uso.',
        hint: 'Fíjate en a quién va dirigido y qué contiene.',
        tokens: [['Documento', ['Manual de usuario', 'Guía de instalación', 'Informe técnico', 'Documentación de API', 'Diagramas']]],
        slots: [
          { id: 'a', group: 'Documento', txt: 'Explicar a alguien cómo usar un programa, con capturas, pasos y advertencias.', expect: 'Manual de usuario', why: 'Es el documento para usar el programa.' },
          { id: 'b', group: 'Documento', txt: 'Poner en marcha un sistema: requisitos, comandos y errores.', expect: 'Guía de instalación', why: 'Se suele escribir en Markdown (README.md) o en una wiki.' },
          { id: 'c', group: 'Documento', txt: 'La memoria final de un proyecto, con portada, índice, desarrollo y conclusiones.', expect: 'Informe técnico', why: 'Sirve para comunicar formalmente un análisis.' },
          { id: 'd', group: 'Documento', txt: 'Que otros desarrolladores usen tu servicio: endpoints, JSON y códigos de error.', expect: 'Documentación de API', why: 'Es documentación interna para desarrolladores.' },
          { id: 'e', group: 'Documento', txt: 'Ver la arquitectura o un proceso: flujo, UML, casos de uso.', expect: 'Diagramas', why: 'Se hacen con draw.io o LibreOffice Draw.' }
        ]
      },
      {
        t: 'El manual de usuario', task: 'Separa lo que lleva un manual de usuario de lo que no.', layout: 'dos',
        how: 'El manual de usuario es <b>documentación externa</b>: explica a alguien sin conocimientos técnicos cómo usar el programa, con lenguaje claro, pasos, capturas y advertencias. Los detalles internos, como el código o la arquitectura, van en la documentación interna.',
        hint: 'Piensa en una persona que solo quiere usar el programa.',
        items: [
          ['Portada: nombre, versión, autor y fecha', 'Como cualquier documento formal.'],
          ['Índice automático con páginas', 'Se genera con los estilos de título.'],
          ['Introducción: qué es y a quién va dirigido', 'Sitúa al lector.'],
          ['Requisitos e instalación o acceso', 'Cómo se abre o se entra.'],
          ['Descripción de la interfaz con sus partes señaladas', 'Para que el usuario se oriente.'],
          ['Funciones paso a paso, con capturas numeradas', 'Una función por apartado, con «Figura 3: …».'],
          ['Advertencias y buenas prácticas', 'Lo que no hay que hacer.'],
          ['El código del programa', 'Es un detalle interno: va en la documentación interna.'],
          ['La arquitectura del sistema', 'Es documentación interna, para el equipo.'],
          ['Los endpoints de la API', 'Son para desarrolladores, no para usuarios.']
        ],
        zones: [
          { id: 'si', label: 'Lo lleva', cls: 'si', expect: ['Portada: nombre, versión, autor y fecha', 'Índice automático con páginas', 'Introducción: qué es y a quién va dirigido', 'Requisitos e instalación o acceso', 'Descripción de la interfaz con sus partes señaladas', 'Funciones paso a paso, con capturas numeradas', 'Advertencias y buenas prácticas'] },
          { id: 'no', label: 'No lo lleva', cls: 'no', expect: ['El código del programa', 'La arquitectura del sistema', 'Los endpoints de la API'] }
        ],
        recap: ['Portada, índice, introducción, requisitos e instalación, interfaz, funciones paso a paso con capturas y advertencias.', 'Nada de código ni arquitectura: eso es documentación interna.']
      },
      {
        t: 'Historia de usuario', task: 'Completa la historia de usuario y las 3 C.', lang: 'text', prose: true,
        how: 'Plantilla: <b>Como</b> [tipo de usuario], <b>quiero</b> [acción], <b>para</b> [beneficio]. Las <b>3 C</b>: Card (tarjeta breve en Jira o Trello), Conversation (se trabaja entre todos, no es un contrato) y Confirmation (los criterios de aceptación).',
        hint: 'El «para» es el beneficio que saca el usuario.',
        code: 'Como ⟦a⟧,\nquiero ⟦b⟧,\npara ⟦c⟧.\n\nCard: ⟦d⟧\nConversation: ⟦e⟧\nConfirmation: ⟦f⟧',
        holes: {
          a: { ok: ['cliente de la tienda online'], que: 'el tipo de usuario' },
          b: { ok: ['guardar productos en una lista de favoritos'], que: 'la acción' },
          c: { ok: ['comprarlos más tarde sin buscarlos otra vez'], que: 'el beneficio', bad: { 'guardar productos en una lista de favoritos': 'Eso es lo que quiere hacer (la acción). El «para» es el beneficio: comprarlos más tarde sin buscarlos.' } },
          d: { ok: ['una tarjeta breve en Jira o Trello'], que: 'Card' },
          e: { ok: ['se habla entre todos, no es un contrato'], que: 'Conversation' },
          f: { ok: ['los criterios de aceptación'], que: 'Confirmation' }
        },
        recap: ['Como cliente de la tienda online, quiero guardar productos en una lista de favoritos, para comprarlos más tarde sin buscarlos otra vez.', 'Card, Conversation y Confirmation (los criterios de aceptación).']
      }
    ],
    final: { repaso: [
      'Interna: para el equipo (arquitectura, requisitos, API, comentarios, base de datos, changelog). Externa: para usuarios y administradores.',
      'Informe técnico: portada, índice, desarrollo y conclusiones.',
      'El manual de usuario no lleva código ni arquitectura.',
      'Historia de usuario: Como…, quiero…, para… Y las 3 C.'
    ] }
  },
  {
    id: 'markdown', grupo: 'doc', tag: 'T3 · Markdown', t: 'Markdown', sub: 'Títulos, negrita, listas, imágenes, código y tablas',
    enun: ['Markdown es un lenguaje de marcado ligero: texto plano con símbolos que se convierte a HTML o PDF. Es el estándar de los README.md y las wikis. En el examen te pueden pedir escribir un README pequeño.'],
    steps: [
      {
        t: 'Un README', task: 'Pon el símbolo que falta en cada hueco.', lang: 'text',
        how: '<code>#</code> título, <code>##</code> sección, <code>###</code> apartado, siempre <b>con espacio</b> detrás. <code>**negrita**</code>, <code>*cursiva*</code>. Listas con <code>-</code> o con <code>1.</code> Un enlace es <code>[texto](url)</code> y una imagen lleva una <code>!</code> delante. El código en línea va entre acentos graves.',
        hint: 'La negrita lleva dos asteriscos a cada lado y la cursiva, uno.',
        code: '⟦h1⟧ Calculadora Fibonacci\nPrograma en ⟦b1⟧Java⟦b2⟧ que calcula los ⟦c1⟧n⟦c2⟧ primeros términos de la serie.\n\n⟦h2⟧ Instalación\n⟦li⟧ Descarga el proyecto desde [GitHub](https://github.com/usuario/fibonacci).\n2. Compílalo con ⟦k1⟧javac Fibonacci.java⟦k2⟧.\n\n⟦im⟧[Captura del programa](img/captura.png)',
        holes: {
          h1: { ok: ['#'], que: 'el título principal', why: 'Un # y un espacio: título de nivel 1.', bad: { '##': 'Con ## es una sección. El título principal lleva una sola #.' } },
          b1: { ok: ['**'], que: 'la negrita', set: 'b', why: 'Dos asteriscos a cada lado.' },
          b2: { ok: ['**'], que: 'la negrita', set: 'b' },
          c1: { ok: ['*'], que: 'la cursiva', set: 'c', why: 'Un asterisco a cada lado.' },
          c2: { ok: ['*'], que: 'la cursiva', set: 'c' },
          h2: { ok: ['##'], que: 'el título de sección', why: 'Dos almohadillas: nivel 2.' },
          li: { ok: ['1.'], que: 'el primer paso de la lista', why: 'Es una lista numerada: el siguiente paso es el 2.', bad: { '-': 'Con - haces una lista sin números, y el paso siguiente es el 2.' } },
          k1: { ok: ['`'], que: 'el código en línea', set: 'k', why: 'Un acento grave a cada lado.' },
          k2: { ok: ['`'], que: 'el código en línea', set: 'k' },
          im: { ok: ['!'], que: 'lo que convierte el enlace en imagen', why: 'Sin la ! sería un enlace, no una imagen.' }
        },
        extra: [['-', 'Con - haces una lista sin números.'], ['###', 'Es un apartado de nivel 3.']],
        recap: ['# título, ## sección, **negrita**, *cursiva*, 1. paso, `código` y ! delante del enlace para la imagen.', 'La imagen va en una carpeta img/ junto al .md, con ruta relativa.']
      },
      {
        t: 'Tablas y entrega', task: 'Elige la respuesta de cada caso.',
        how: 'En la fila separadora de una tabla, los dos puntos marcan la alineación: <code>:-:</code> centra, <code>:--</code> a la izquierda y <code>--:</code> a la derecha. Las imágenes van en una carpeta <code>img/</code> junto al .md; si entregas solo el .md, no se ven, así que se comprime la carpeta entera. En VS Code, la vista previa es <b>Ctrl + Shift + V</b>.',
        hint: 'Los dos puntos marcan el lado hacia el que se alinea.',
        tokens: [['Separador', [':-:', ':--', '--:']], ['Respuesta', ['Ctrl + Shift + V', 'Comprimir la carpeta entera', 'Mandar solo el .md', 'Ctrl + P']]],
        slots: [
          { id: 'a', group: 'Separador', txt: 'Columna centrada', expect: ':-:', why: 'Dos puntos a los dos lados: centrado.' },
          { id: 'b', group: 'Separador', txt: 'Columna a la izquierda', expect: ':--', why: 'Los dos puntos a la izquierda.' },
          { id: 'c', group: 'Separador', txt: 'Columna a la derecha', expect: '--:', why: 'Los dos puntos a la derecha.' },
          { id: 'd', group: 'Respuesta', txt: 'Ver la vista previa del Markdown en VS Code.', expect: 'Ctrl + Shift + V', why: 'También Ctrl + K y luego V para verla al lado.' },
          { id: 'e', group: 'Respuesta', txt: 'Entregar un .md que tiene imágenes en img/.', expect: 'Comprimir la carpeta entera', why: 'Si mandas solo el .md, las imágenes no se ven.',
            bad: { 'Mandar solo el .md': 'Las imágenes están en la carpeta img/: sin ella no se ven.' } }
        ]
      }
    ],
    final: { repaso: [
      '# Título · ## Sección · ### Apartado, con espacio.',
      '**negrita**, *cursiva*, - lista, 1. paso, [texto](url), ![alt](img/foto.png) y `código`.',
      'Tabla: :-: centra, :-- izquierda, --: derecha.',
      'Para entregar, comprime la carpeta entera.'
    ] }
  },
  {
    id: 'correo', grupo: 'doc', tag: 'T3 · Correo', t: 'El correo profesional', sub: 'Partes del correo, Para, CC y CCO, y los protocolos',
    enun: ['Escribir un correo profesional es una pregunta de desarrollo típica. Este es el ejemplo resuelto: un correo a un cliente sobre una incidencia, con copia a tu responsable.'],
    dado: ['El correo:', 'text', 'Para: cliente@empresa.com\nCC: responsable@miempresa.com\nAsunto: Incidencia en el acceso a la tienda online – 01/12\n\nEstimada Sra. García:\n\nLe escribo para informarle de que esta mañana, entre las 9:00 y las 10:30, la tienda online no ha permitido iniciar sesión a los clientes.\n- Causa: un fallo en el servidor de autenticación, ya corregido.\n- Impacto: no se han perdido pedidos ni datos.\n- Propuesta: hemos añadido una alerta para detectarlo antes.\n\nLe adjunto el informe técnico de la incidencia (informe_incidencia.pdf).\n\n¿Podría confirmarnos antes del viernes si ha notado algún otro problema?\n\nAtentamente,\nNombre Apellidos\nTécnico de soporte · 1.º DAM\nCIFP César Manrique · soporte@miempresa.com'],
    steps: [
      {
        t: 'Las partes, en orden', task: 'Mira el correo del enunciado y ordena sus partes.', lang: 'text', prose: true,
        how: '1. <b>Asunto</b> claro, breve y concreto. 2. <b>Saludo</b> según la formalidad. 3. <b>Cuerpo</b>: el motivo al principio y los detalles en párrafos cortos o viñetas (qué pasa, qué impacto tiene, qué propones). 4. <b>Mención del adjunto</b> (en el resumen va dentro del cuerpo, pero aquí la separamos). 5. <b>Llamada a la acción</b>: qué esperas que haga. 6. <b>Despedida</b>. 7. <b>Firma</b> completa.',
        hint: 'La llamada a la acción es la pregunta que le haces al cliente.',
        code: '1. ⟦p1⟧ → Incidencia en el acceso a la tienda online – 01/12\n2. ⟦p2⟧ → Estimada Sra. García:\n3. ⟦p3⟧ → Le escribo para informarle… Causa, impacto y propuesta.\n4. ⟦p4⟧ → Le adjunto el informe técnico de la incidencia.\n5. ⟦p5⟧ → ¿Podría confirmarnos antes del viernes…?\n6. ⟦p6⟧ → Atentamente,\n7. ⟦p7⟧ → Nombre, cargo, centro y contacto',
        holes: {
          p1: { ok: ['Asunto'], que: 'la parte 1' },
          p2: { ok: ['Saludo'], que: 'la parte 2' },
          p3: { ok: ['Cuerpo'], que: 'la parte 3' },
          p4: { ok: ['Mención del adjunto'], que: 'la parte 4' },
          p5: { ok: ['Llamada a la acción'], que: 'la parte 5', bad: { 'Despedida': 'La despedida es «Atentamente». La pregunta que pide algo al cliente es la llamada a la acción.' } },
          p6: { ok: ['Despedida'], que: 'la parte 6' },
          p7: { ok: ['Firma'], que: 'la parte 7' }
        },
        recap: ['Asunto, saludo, cuerpo (qué pasa, impacto, propuesta), adjunto, llamada a la acción, despedida y firma.', 'El cliente va en Para y el responsable en CC.']
      },
      {
        t: 'Para, CC, CCO y responder', task: 'Elige el campo o la acción de cada caso.',
        how: '<b>Para</b>: de quien esperas respuesta o acción. <b>CC</b>: quien debe estar informado. <b>CCO</b>: envíos a muchos que no se conocen; nadie ve esas direcciones, que son datos personales. <b>Responder</b>: solo le interesa a quien escribió. <b>Responder a todos</b>: solo si todos necesitan tu respuesta. <b>Reenviar</b>: revisa antes si es confidencial.',
        hint: 'Las direcciones de otras personas son datos personales.',
        tokens: [['Campo', ['Para', 'CC', 'CCO']], ['Acción', ['Responder', 'Responder a todos', 'No reenviar sin permiso']]],
        slots: [
          { id: 'a', group: 'Campo', txt: 'El cliente al que informas de la incidencia.', expect: 'Para', why: 'Es de quien esperas respuesta.' },
          { id: 'b', group: 'Campo', txt: 'Tu responsable, que tiene que estar al tanto.', expect: 'CC', why: 'CC es para quien debe estar informado.' },
          { id: 'c', group: 'Campo', txt: 'Un aviso de corte de servicio a 35 clientes de empresas distintas.', expect: 'CCO', why: 'No se conocen: CCO protege sus direcciones.',
            bad: { 'Para': 'Todos verían las direcciones de los demás, y son datos personales. Van en CCO.', 'CC': 'En CC todos ven todas las direcciones. Van en CCO.' } },
          { id: 'd', group: 'Acción', txt: 'Tu responsable pregunta a 8 personas quién cubre la guardia y tú puedes.', expect: 'Responder', why: 'Solo le interesa a él.',
            bad: { 'Responder a todos': 'Las otras 7 personas no necesitan tu respuesta.' } },
          { id: 'e', group: 'Acción', txt: 'Un cliente os pregunta a ti y a tres compañeros, y todos necesitan la respuesta.', expect: 'Responder a todos', why: 'Aquí sí todos necesitan saberlo.' },
          { id: 'f', group: 'Acción', txt: 'Te piden reenviar un presupuesto confidencial a otro departamento.', expect: 'No reenviar sin permiso', why: 'Antes de reenviar se revisa si es confidencial.' }
        ]
      },
      {
        t: 'Protocolos de correo', task: 'Elige el protocolo o el dato de cada frase.',
        how: '<b>SMTP</b> envía (S de salida). <b>IMAP</b> recibe y sincroniza: el correo queda en el servidor y todos tus dispositivos ven lo mismo; es el recomendado. <b>POP3</b> descarga a un dispositivo y no sincroniza. Gmail: imap.gmail.com, 993; smtp.gmail.com, 465. Thunderbird guarda un token OAuth2, no tu contraseña.',
        hint: 'IMAP: «en todos mis dispositivos».',
        tokens: [['Protocolo', ['SMTP', 'IMAP', 'POP3']], ['Dato', ['imap.gmail.com, 993', 'smtp.gmail.com, 465', 'Un token OAuth2', 'Tu contraseña']]],
        slots: [
          { id: 'a', group: 'Protocolo', txt: 'Enviar correo, del cliente al servidor y entre servidores.', expect: 'SMTP', why: 'SMTP es el de salida.' },
          { id: 'b', group: 'Protocolo', txt: 'Recibir sincronizando: todos tus dispositivos ven lo mismo.', expect: 'IMAP', why: 'El correo se queda en el servidor. Es el recomendado.',
            bad: { 'POP3': 'POP3 descarga a un solo dispositivo y no sincroniza.' } },
          { id: 'c', group: 'Protocolo', txt: 'Recibir descargando a un dispositivo; por defecto lo borra del servidor.', expect: 'POP3', why: 'POP3 descarga y no sincroniza.' },
          { id: 'd', group: 'Dato', txt: 'Servidor y puerto del IMAP de Gmail.', expect: 'imap.gmail.com, 993', why: 'Con SSL/TLS.' },
          { id: 'e', group: 'Dato', txt: 'Servidor y puerto del SMTP de Gmail.', expect: 'smtp.gmail.com, 465', why: 'Con SSL/TLS.' },
          { id: 'f', group: 'Dato', txt: 'Lo que guarda Thunderbird al configurar Gmail.', expect: 'Un token OAuth2', why: 'Se abre la ventana de Google y Thunderbird guarda un token de acceso.',
            bad: { 'Tu contraseña': 'Thunderbird no guarda tu contraseña: guarda un token de acceso (OAuth2).' } }
        ]
      }
    ],
    final: { repaso: [
      'Asunto, saludo, cuerpo, adjunto, llamada a la acción, despedida y firma.',
      'Para: quien tiene que actuar. CC: quien debe estar informado. CCO: muchos que no se conocen.',
      'SMTP envía; IMAP recibe y sincroniza (993); POP3 descarga.',
      'Nunca enviar contraseñas por correo.'
    ] }
  },
  {
    id: 'sftp', grupo: 'doc', tag: 'T3 · Ficheros', t: 'FTP, SFTP y sus errores', sub: 'Protocolos, puertos y qué hacer con cada mensaje de error',
    enun: ['Para subir tu web a un servidor te dan usuario, contraseña, una IP y un puerto. Aquí repasas los protocolos y, sobre todo, qué significa cada error y qué compruebas.'],
    steps: [
      {
        t: 'Protocolos y puertos', task: 'Elige el protocolo o el puerto.',
        how: '<b>FTP</b>: sin cifrar, puerto 21; solo para pruebas o datos públicos. <b>FTPS</b>: FTP con cifrado TLS, 21 o 990. <b>SFTP</b>: todo cifrado mediante SSH, puerto 22; el estándar en empresas.',
        hint: 'SFTP usa el mismo puerto que SSH.',
        tokens: [['Protocolo', ['FTP', 'FTPS', 'SFTP']], ['Puerto', ['21', '21 / 990', '22']]],
        slots: [
          { id: 'a', group: 'Protocolo', txt: 'Usuario, contraseña y archivos viajan en texto plano.', expect: 'FTP', why: 'FTP no cifra nada.' },
          { id: 'b', group: 'Protocolo', txt: 'FTP con cifrado TLS.', expect: 'FTPS', why: 'La S del final es de seguro, con TLS.' },
          { id: 'c', group: 'Protocolo', txt: 'Todo cifrado mediante SSH. Es el estándar en empresas.', expect: 'SFTP', why: 'Va sobre SSH.',
            bad: { 'FTPS': 'FTPS cifra con TLS. El que va sobre SSH es SFTP.' } },
          { id: 'd', group: 'Puerto', txt: 'Puerto de FTP', expect: '21', why: 'FTP usa el 21.' },
          { id: 'e', group: 'Puerto', txt: 'Puerto de SFTP', expect: '22', why: 'El de SSH.' },
          { id: 'f', group: 'Puerto', txt: 'Puertos de FTPS', expect: '21 / 990', why: 'Puede usar el 21 o el 990.' }
        ]
      },
      {
        t: 'Qué significa el error', task: 'Elige qué significa cada mensaje.',
        how: 'Cada mensaje dice en qué fase falla la conexión: encontrar el servidor, que conteste, que acepte en ese puerto, que te deje entrar y que te deje escribir.',
        hint: '«Refused» es que te rechaza: el servidor existe.',
        tokens: [['Significa', ['No encuentra el servidor', 'El servidor no contesta', 'No acepta en ese puerto', 'Credenciales incorrectas', 'Sin permiso o ruta mala', 'La huella no coincide']]],
        slots: [
          { id: 'a', group: 'Significa', txt: '`Could not resolve hostname`', expect: 'No encuentra el servidor', why: 'No encuentra ningún servidor con ese nombre.' },
          { id: 'b', group: 'Significa', txt: '`Connection timed out`', expect: 'El servidor no contesta', why: 'Espera y no llega respuesta.' },
          { id: 'c', group: 'Significa', txt: '`Connection refused`', expect: 'No acepta en ese puerto', why: 'El servidor existe, pero no acepta conexiones en ese puerto.',
            bad: { 'No encuentra el servidor': 'Si te rechaza es que lo ha encontrado. Existe, pero no acepta en ese puerto.' } },
          { id: 'd', group: 'Significa', txt: '`530 Login incorrect`', expect: 'Credenciales incorrectas', why: 'Usuario o contraseña mal.' },
          { id: 'e', group: 'Significa', txt: '`550 Permission denied` al subir', expect: 'Sin permiso o ruta mala', why: 'No tienes permiso para escribir ahí o la ruta no existe.' },
          { id: 'f', group: 'Significa', txt: '`REMOTE HOST IDENTIFICATION HAS CHANGED!`', expect: 'La huella no coincide', why: 'La huella del servidor no es la que se guardó la otra vez.' }
        ]
      },
      {
        t: 'Qué compruebas', task: 'Elige qué compruebas con cada error.',
        how: 'Nombre que no se encuentra: cómo está escrito y la conexión. Sin respuesta: la dirección y si un cortafuegos bloquea el puerto. Rechazada: protocolo y puerto (FTP 21, SFTP 22). 530: usuario y contraseña. 550: permiso de escritura y ruta. Huella cambiada: <b>no continúes</b>, puede ser una suplantación.',
        hint: 'Con la huella cambiada no se toca nada: se avisa al administrador.',
        tokens: [['Compruebas', ['Nombre y conexión', 'Dirección y cortafuegos', 'Protocolo y puerto', 'Usuario y contraseña', 'Permiso y ruta', 'No continuar']]],
        slots: [
          { id: 'a', group: 'Compruebas', txt: '`Could not resolve hostname`', expect: 'Nombre y conexión', why: 'Revisa cómo está escrito el nombre y tu conexión.' },
          { id: 'b', group: 'Compruebas', txt: '`Connection timed out`', expect: 'Dirección y cortafuegos', why: 'La dirección, o un cortafuegos o una red que bloquea el puerto.' },
          { id: 'c', group: 'Compruebas', txt: '`Connection refused`', expect: 'Protocolo y puerto', why: 'Mira que usas el protocolo y el puerto buenos: FTP 21, SFTP 22.' },
          { id: 'd', group: 'Compruebas', txt: '`530 Login incorrect`', expect: 'Usuario y contraseña', why: 'Son las credenciales.' },
          { id: 'e', group: 'Compruebas', txt: '`550 Permission denied` al subir', expect: 'Permiso y ruta', why: 'Permiso de escritura y que la carpeta exista.' },
          { id: 'f', group: 'Compruebas', txt: '`REMOTE HOST IDENTIFICATION HAS CHANGED!`', expect: 'No continuar', why: 'Puede ser una suplantación: se verifica con el administrador.',
            bad: { 'Usuario y contraseña': 'Si escribes tu contraseña en un servidor suplantado, se la das al atacante. No continúes y verifica con el administrador.' } }
        ]
      },
      {
        t: 'Orden para diagnosticar', task: 'Si no sabes qué falla, ¿en qué orden lo revisas?', lang: 'text', prose: true,
        how: 'Se va en el orden en que se conecta: primero encontrar el servidor, luego el puerto, luego entrar y luego escribir. La red o el cortafuegos, al final.',
        hint: 'Truco: Nombre, Puerto, Clave, Permisos, Red.',
        code: '1. ⟦d1⟧\n2. ⟦d2⟧\n3. ⟦d3⟧\n4. ⟦d4⟧\n5. ⟦d5⟧',
        holes: {
          d1: { ok: ['Nombre del servidor'], que: 'el paso 1' },
          d2: { ok: ['Protocolo y puerto'], que: 'el paso 2' },
          d3: { ok: ['Usuario y contraseña'], que: 'el paso 3' },
          d4: { ok: ['Permisos'], que: 'el paso 4' },
          d5: { ok: ['Red o cortafuegos'], que: 'el paso 5' }
        },
        recap: ['Nombre del servidor → protocolo y puerto → usuario y contraseña → permisos → red o cortafuegos.']
      }
    ],
    final: { repaso: [
      'FTP 21 sin cifrar; FTPS con TLS (21/990); SFTP con SSH (22).',
      'Refused: existe pero no acepta en ese puerto. 530: credenciales. 550: permiso o ruta.',
      'Huella cambiada: no continuar.',
      'Orden: nombre, puerto, clave, permisos y red.'
    ] }
  },
  {
    id: 'herramientas', grupo: 'doc', tag: 'T3 · Herramientas', t: 'Búsquedas y ofimática', sub: 'Operadores de búsqueda, gráficos y permisos de Drive',
    enun: ['Tres cosas de herramientas de propósito general: buscar documentación técnica con operadores, elegir el gráfico adecuado y compartir en Drive con el rol justo.'],
    steps: [
      {
        t: 'Operadores de búsqueda', task: 'Elige el operador para cada búsqueda.',
        how: '<code>"texto exacto"</code>: frase literal. <code>site:</code> solo un sitio o dominio. <code>filetype:</code> solo un tipo de archivo. <code>-palabra</code> excluye esa palabra. <code>OR</code>: una u otra.',
        hint: 'Para un mensaje de error copiado tal cual, comillas.',
        tokens: [['Operador', ['"texto exacto"', 'site:', 'filetype:', '-palabra', 'OR']]],
        slots: [
          { id: 'a', group: 'Operador', txt: 'Buscar la frase literal de un error.', expect: '"texto exacto"', why: 'Las comillas buscan la frase tal cual.' },
          { id: 'b', group: 'Operador', txt: 'Buscar solo en la ayuda oficial de LibreOffice.', expect: 'site:', why: 'site:help.libreoffice.org limita a ese sitio.' },
          { id: 'c', group: 'Operador', txt: 'Buscar solo documentos PDF.', expect: 'filetype:', why: 'filetype:pdf limita el tipo de archivo.',
            bad: { 'site:': 'site: limita el sitio web. Para el tipo de archivo es filetype:.' } },
          { id: 'd', group: 'Operador', txt: 'Quitar los resultados que hablan de Android.', expect: '-palabra', why: '-android excluye esa palabra.' },
          { id: 'e', group: 'Operador', txt: 'Thunderbird con Gmail o con Outlook.', expect: 'OR', why: 'thunderbird gmail OR outlook.' }
        ]
      },
      {
        t: 'Gráficos y Drive', task: 'Elige el gráfico o el rol de cada caso.',
        how: 'Gráficos: <b>línea</b> para la evolución en el tiempo, <b>barras</b> para comparar categorías, <b>circular</b> para porcentajes y <b>dispersión</b> para la relación entre dos valores. En Drive: <b>Lector</b> solo ve, <b>Comentarista</b> ve y comenta, <b>Editor</b> cambia.',
        hint: 'Da el rol mínimo que haga falta.',
        tokens: [['Gráfico', ['Línea', 'Barras', 'Circular', 'Dispersión']], ['Rol', ['Lector', 'Comentarista', 'Editor']]],
        slots: [
          { id: 'a', group: 'Gráfico', txt: 'Cómo han cambiado las ventas mes a mes.', expect: 'Línea', why: 'Evolución en el tiempo.' },
          { id: 'b', group: 'Gráfico', txt: 'Comparar cuántas incidencias tiene cada departamento.', expect: 'Barras', why: 'Comparar categorías.' },
          { id: 'c', group: 'Gráfico', txt: 'Qué porcentaje del presupuesto va a cada partida.', expect: 'Circular', why: 'Porcentajes de un total.' },
          { id: 'd', group: 'Gráfico', txt: 'Si hay relación entre horas de estudio y nota.', expect: 'Dispersión', why: 'Relación entre dos valores.' },
          { id: 'e', group: 'Rol', txt: 'Compartes un documento por enlace para que lo lean, sin tocarlo.', expect: 'Lector', why: '«Cualquier persona con el enlace» y rol Lector.',
            bad: { 'Comentarista': 'Comentarista también deja comentar. Si solo tienen que leer, basta Lector.', 'Editor': 'Editor podría cambiar el documento. Si solo tienen que leer, basta Lector.' } },
          { id: 'f', group: 'Rol', txt: 'Quieres que tu profesora lo vea y te deje comentarios.', expect: 'Comentarista', why: 'Ve y comenta, pero no cambia el texto.',
            bad: { 'Editor': 'Con Editor podría cambiar el texto. Para ver y comentar basta Comentarista.', 'Lector': 'Lector solo ve. Para que además comente hace falta Comentarista.' } }
        ]
      }
    ],
    final: { repaso: [
      '"frase exacta", site:, filetype:, -palabra y OR.',
      'Línea: tiempo. Barras: categorías. Circular: porcentajes. Dispersión: relación entre dos valores.',
      'Drive: Lector, Comentarista y Editor.'
    ] }
  }
  ]
};
