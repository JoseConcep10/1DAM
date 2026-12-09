// Preguntas de recuerdo del resumen PDF. Fuente: examen-UT2-repaso-v2.pdf
RECUERDO['PRO/ut2/0'] = [
  { p: 'Haces nextInt() y luego nextLine(), pero este devuelve "". ¿Por qué y cómo se arregla?', r: 'nextLine() se come el Enter que dejó nextInt(). Arreglo: poner un sc.nextLine(); suelto justo después del nextInt().' },
  { p: '¿Cómo lees un carácter con Scanner?', r: 'Con char c = sc.next().charAt(0); porque nextChar() no existe.' },
  { p: 'Con int a = 5, b = 3; ¿qué imprime System.out.println("Suma: " + a + b);?', r: 'Suma: 53. Sin paréntesis concatena los números como texto; para sumar hay que poner "Suma: " + (a + b).' },
  { p: '¿Qué valor da siempre (int) Math.random() * 10 y por qué?', r: 'Siempre 0, porque el cast corta antes de multiplicar. Lo correcto es (int) (Math.random() * 10).' },
  { p: '¿Cómo sacas un número aleatorio entre min y max, ambos incluidos?', r: '(int) (Math.random() * (max - min + 1)) + min. Por ejemplo, para 17..29 es * 13 + 17.' },
  { p: '¿Qué imprimen System.out.println(7 / 2); y System.out.println(7.0 / 2);?', r: '3 y 3.5. Entre int la división es entera; para una media se usa (double) suma / n.' },
  { p: '¿Cuándo se usa length y cuándo length()?', r: 'length() con paréntesis en un String y length sin paréntesis en un array. Confundirlos es un error típico.' },
  { p: '¿Por qué un String se compara con equals() y no con ==?', r: 'Porque == no sirve para comparar el texto de los String. Se usa usuario.equals("Pedro"). Los char sí se comparan con == y !=.' },
  { p: '¿Qué pasa si olvidas el break en un case de un switch?', r: 'El switch sigue ejecutando los case de abajo. Es uno de los errores que quitan puntos en papel.' },
  { p: '¿Cómo montas un bucle con centinela (por ejemplo, -1 para acabar) y calcular la media?', r: 'Lees antes del while (n != -1); dentro procesas y vuelves a leer AL FINAL. El -1 no se suma ni se cuenta. Al final if (cont > 0) para no dividir 0 entre 0.' },
  { p: '¿Qué cuenta como sobrecarga de métodos y qué no?', r: 'Mismo nombre con parámetros distintos en número, tipo u orden. Cambiar solo el tipo de retorno o el nombre de los parámetros no vale y no compila.' },
  { p: '¿Qué imprime System.out.println(\'7\' - \'0\');? ¿Por qué se resta \'0\'?', r: 'Imprime 7. El carácter \'7\' vale 55 (su código), así que se resta \'0\' para obtener la cifra 7.' }
];

// Preguntas de recuerdo del resumen PDF. Fuente: examen-UT3-repaso.pdf
RECUERDO['PRO/ut3/0'] = [
  { p: '¿Por qué la burbuja ordena el array original aunque no recojas lo que devuelve?', r: 'Porque los arrays se pasan por referencia (se copia la dirección): si el método cambia a[0], también cambia en el main.' },
  { p: 'Con int[] a = new int[5]; ¿qué pasa al hacer a[5] = 1;?', r: 'Lanza ArrayIndexOutOfBoundsException: las posiciones van de 0 a 4. Típico error: i <= a.length en vez de i < a.length.' },
  { p: '¿Con qué valores se llena por defecto un array creado con new de int, double, boolean y String?', r: 'int vale 0, double 0.0, boolean false y String null.' },
  { p: 'En una matriz m, ¿cómo obtienes filas y columnas? ¿Qué error es usar m.length en el bucle de las columnas?', r: 'Filas: m.length; columnas de la fila i: m[i].length. Con m.length en las columnas se deja una columna sin mostrar o se sale del array.' },
  { p: '¿Cómo sacas el máximo de un array y su posición?', r: 'max = a[0], pos = 0 y for desde i = 1: si a[i] > max, guardas max y pos = i. No empieces max en 0 (falla con negativos).' },
  { p: '¿Qué falla en a[j] = a[j + 1]; a[j + 1] = a[j];? ¿Cómo se arregla?', r: 'Tras la primera línea los dos valen lo mismo y se pierde a[j]. Hace falta aux: int aux = a[j]; a[j] = a[j + 1]; a[j + 1] = aux;' },
  { p: '¿Cómo rellenas un array de Fibonacci y cómo evitas salirte con n = 0 o 1?', r: 'f[i] = f[i - 1] + f[i - 2]. Los dos primeros se ponen a mano dentro del for con if (i < 2) { f[i] = i; }.' },
  { p: 'Tienes notas de 0 a 10 y quieres contar cuántas hay de cada valor. ¿Qué array usas y cómo cuentas?', r: 'Un int[11] de contadores y cuenta[(int) nota]++; el cast a int se queda con la parte entera, que es la posición.' },
  { p: '¿Cómo cuentas la frecuencia de cada letra del abecedario con un array?', r: 'int[26] contador y contador[c - \'a\']++ con el texto en minúsculas. Para mostrar la letra de la casilla i: (char) (\'a\' + i).' },
  { p: '¿Por qué hay que llamar a countTokens() antes de sacar ningún token con StringTokenizer?', r: 'Porque baja cada vez que haces nextToken(). Además, StringTokenizer no da palabras vacías con espacios repetidos y split(" ") sí.' },
  { p: '¿Cómo creas un array nuevo con los elementos de x en orden inverso?', r: 'int[] resultado = new int[x.length]; y en el for: resultado[i] = x[x.length - 1 - i];' },
  { p: '¿Qué devuelve estaOrdenado({1, 2, 0}) si dentro del for hay un else { return true; }?', r: 'Devuelve true, porque el else return true termina en la primera comparación. El return true solo va después del bucle.' }
];
