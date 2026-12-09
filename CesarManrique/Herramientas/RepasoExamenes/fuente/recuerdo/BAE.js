// Preguntas de recuerdo del resumen PDF. Fuente: ResumenExamenBBDD.pdf
RECUERDO['BAE/primer/0'] = [
  { p: '¿Qué es una base de datos?', r: 'Un conjunto organizado de datos almacenados electrónicamente que permite guardarlos, consultarlos y gestionarlos de forma rápida y estructurada.' },
  { p: '¿Qué es el OpenData y cuál es su idea principal?', r: 'Información pública y libre que gobiernos, instituciones o empresas comparten gratis para que cualquiera la use. Su idea es la transparencia y la colaboración.' },
  { p: 'Pon ejemplos de datos que serían OpenData.', r: 'Los horarios de los autobuses de una ciudad, los presupuestos del ayuntamiento o las estadísticas meteorológicas.' },
  { p: '¿Qué es el BigData?', r: 'El procesamiento y análisis de conjuntos de datos tan gigantescos, complejos y cambiantes que las herramientas informáticas tradicionales no pueden gestionarlos.' },
  { p: '¿Cuáles son las 5 V del BigData?', r: 'Volumen, Velocidad, Variedad, Veracidad y Valor.' },
  { p: 'En las 5 V, ¿qué significan Velocidad y Veracidad?', r: 'Velocidad: los datos se producen y deben procesarse en tiempo real. Veracidad: hay que asegurar que la información recopilada sea real y confiable.' },
  { p: '¿Qué es una base de datos NoSQL?', r: 'Un sistema que no usa tablas, filas ni columnas fijas como las SQL; guarda la información de forma flexible: documentos JSON, pares clave-valor o grafos.' },
  { p: '¿Cuándo resulta especialmente útil una base de datos NoSQL?', r: 'Cuando los datos cambian constantemente, no tienen una estructura fija o hay que procesar volúmenes gigantescos de forma rápida y escalable.' }
];
RECUERDO['BAE/ut5/0'] = [
  { p: '¿Cómo se pone la cardinalidad de una relación entre A y B?', r: 'Con dos preguntas, una desde cada lado: «un A, ¿cuántos B como mínimo y máximo?» y al revés. Cada (mín,máx) va junto a la entidad que cuentas.' },
  { p: '¿Qué indican el mínimo y el máximo de una cardinalidad?', r: 'El mínimo dice si es obligatorio (0 opcional, 1 obligatorio). El máximo da el tipo: 1 y n es 1:N, n y n es N:M, 1 y 1 es 1:1.' },
  { p: '¿Qué es una entidad débil y cómo pasa a tablas?', r: 'La que no existe sin otra (línea de una factura). Su tabla lleva como foránea la clave de la fuerte, y esa foránea forma parte de su clave.' },
  { p: '¿Cómo se pasa una relación N:M a tablas?', r: 'Tabla nueva con las claves de las dos entidades como foráneas más los atributos de la relación. Su clave suele ser la unión de las dos foráneas.' },
  { p: 'En una relación 1:N, ¿a qué tabla viaja la clave foránea y por qué?', r: 'Al lado N, «la clave viaja al lado de los muchos». Una mascota tiene un solo dueño, así que MASCOTA lleva dni_cliente. No se crea tabla nueva.' },
  { p: '¿Qué haces con un atributo multivaluado y con uno derivado al pasar a tablas?', r: 'Multivaluado: tabla nueva con la clave de la entidad (foránea) más el valor. Derivado: no se guarda, desaparece.' },
  { p: 'Di tres errores que más puntos quitan en el diagrama E/R.', r: 'Poner como entidad algo que solo es un dato, poner la dosis o cantidad en una entidad en vez de en la relación N:M, y poner claves foráneas en el E/R.' },
  { p: '¿Qué diferencia hay entre dependencia parcial y transitiva?', r: 'Parcial: un no principal depende de una parte de una clave compuesta. Transitiva: clave → A → B, con A que no es clave.' },
  { p: '¿Cuándo está una tabla en 2FN y cuándo en 3FN?', r: '2FN: está en 1FN y ningún no principal depende de una parte de la clave. 3FN: está en 2FN y ningún no principal depende de otro no principal.' },
  { p: '¿Qué pide la FNBC y cuándo se distingue de la 3FN?', r: 'Que todo determinante sea clave candidata. Solo se distingue de la 3FN cuando una flecha apunta a una columna principal.' }
];
