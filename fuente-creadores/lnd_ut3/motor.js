// ---------- XPath y XSLT en el navegador ----------
// Los navegadores nuevos ya no traen XSLTProcessor, así que las hojas se ejecutan con este motor, que cubre
// lo que se da en UT3 (template, apply-templates, for-each, sort, value-of, if, choose, variable, text,
// attribute, element, copy-of, call-template, number). Las expresiones las evalúa el XPath del navegador
// (document.evaluate), que sigue en todos.
const XSL = 'http://www.w3.org/1999/XSL/Transform';
class ErrorHoja extends Error {}
const limpiaComillas = s => String(s).replace(/[‘’]/g, "'").replace(/[“”]/g, '"');

// Errores del analizador XML, en castellano y con la línea
function mensajeXML(pe) {
  const t = (pe.querySelector('div') || pe).textContent.trim();
  const m = t.match(/line (\d+) at column (\d+):\s*(.*)/i) || t.match(/Line Number (\d+), Column (\d+):?\s*([\s\S]*)/i);
  const det = m ? m[3].split('\n')[0].trim() : t.split('\n')[0];
  const sitio = m ? 'línea ' + m[1] + ': ' : '';
  const reglas = [
    [/Unexpected closing tag: (\S+) != (\S+)/i, (x, a, b) => 'falta cerrar <' + b + '> antes de </' + a + '>.'],
    [/'<' is not allowed in attributes/i, () => 'hay un < dentro de un atributo: en la hoja se escribe &lt;.'],
    [/Qualified name is invalid/i, () => 'hay un < que no abre ninguna etiqueta (si es una comparación, escríbelo como &lt;).'],
    [/prefix is unbound/i, () => 'falta declarar el prefijo xsl (xmlns:xsl="' + XSL + '").'],
    [/Unexpected end of stream/i, () => 'el archivo se acaba con alguna etiqueta sin cerrar.'],
    [/Attribute '(\S+)' is redefined/i, (x, a) => 'el atributo ' + a + ' está repetido en la misma etiqueta.'],
    [/Unexpected entity: (\S+)/i, (x, e) => 'la entidad &' + e + '; no existe en XML (solo &lt; &gt; &amp; &quot; &apos;).'],
    [/Invalid processing instruction: <\?xml/i, () => 'la declaración <?xml …?> tiene que ser lo primero del archivo.'],
    [/Unexpected token inside opening tag: (\S+)/i, (x, a) => 'algo no cuadra dentro de una etiqueta, justo antes de «' + a + '» (¿comillas dobles dentro de otras dobles, o falta un espacio?).'],
    [/Unexpected token: </i, () => 'hay algo después del cierre del elemento raíz.'],
    [/Unexpected token: (.+)/i, (x, a) => 'no se esperaba «' + a + '» (¿faltan las comillas de un atributo?).'],
    [/Opening and ending tag mismatch: (\S+) line \d+ and (\S+)/i, (x, a, b) => 'la etiqueta <' + a + '> se cierra con </' + b + '>.'],
    [/mismatched tag/i, () => 'una etiqueta se cierra con otro nombre.'],
    [/Unescaped '<' not allowed in attributes values/i, () => 'hay un < dentro de un atributo: en la hoja se escribe &lt;.'],
    [/StartTag: invalid element name/i, () => 'hay un < que no abre ninguna etiqueta (si es una comparación, escríbelo como &lt;).'],
    [/AttValue: " or ' expected|attributes construct error/i, () => 'faltan o sobran comillas en un atributo.'],
    [/Specification mandates value for attribute (\S+)/i, (x, a) => 'al atributo ' + a + ' le falta el valor entre comillas.'],
    [/Premature end of data in tag (\S+)/i, (x, a) => 'la etiqueta <' + a + '> no se cierra.'],
    [/EndTag: '<\/' not found|no root element|Document is empty/i, () => 'el documento está vacío o le falta el cierre de alguna etiqueta.'],
    [/Extra content at the end of the document|junk after document element/i, () => 'hay algo después del cierre del elemento raíz.'],
    [/Namespace prefix (\S+) on (\S+) is not defined|prefix not bound/i, (x, p) => 'falta declarar el prefijo ' + (p || 'xsl') + ' (xmlns:xsl="' + XSL + '").'],
    [/Attribute (\S+) redefined|duplicate attribute/i, () => 'un atributo está repetido en la misma etiqueta.'],
    [/XML declaration allowed only at the start/i, () => 'la declaración <?xml …?> tiene que ser lo primero del archivo.'],
    [/Entity '(\S+)' not defined|undefined entity/i, (x, e) => 'la entidad &' + (e || '') + '; no existe (solo &lt; &gt; &amp; &quot; &apos;).']
  ];
  for (const [re, f] of reglas) { const r = det.match(re); if (r) return sitio + f(...r); }
  return sitio + det;
}
function leerXML(texto, que) {
  const doc = new DOMParser().parseFromString(limpiaComillas(texto).replace(/^\s+/, ''), 'application/xml');
  const pe = doc.getElementsByTagName('parsererror')[0];
  if (pe) throw new ErrorHoja(que + ' (' + mensajeXML(pe) + ')');
  return doc;
}

// Funciones que el XPath del navegador no conoce porque son de XSLT
const SOLO_XSLT = ['key', 'format-number', 'generate-id', 'document', 'system-property', 'element-available', 'function-available', 'unparsed-entity-uri'];
const R = { ANY: 0, NUM: 1, STR: 2, BOOL: 3, NODOS: 7 };

// Ruta absoluta de un nodo (para pasar variables con nodos al XPath del navegador)
function rutaDe(n) {
  if (n.nodeType === 9) return '/';
  if (n.nodeType === 2) return rutaDe(n.ownerElement) + '/@' + n.name;
  let i = 1, paso;
  if (n.nodeType === 1) { for (let s = n.previousSibling; s; s = s.previousSibling) if (s.nodeType === 1 && s.nodeName === n.nodeName) i++; paso = n.nodeName; }
  else if (n.nodeType === 3 || n.nodeType === 4) { for (let s = n.previousSibling; s; s = s.previousSibling) if (s.nodeType === 3 || s.nodeType === 4) i++; paso = 'text()'; }
  else if (n.nodeType === 8) { for (let s = n.previousSibling; s; s = s.previousSibling) if (s.nodeType === 8) i++; paso = 'comment()'; }
  else { for (let s = n.previousSibling; s; s = s.previousSibling) if (s.nodeType === 7) i++; paso = 'processing-instruction()'; }
  const p = n.parentNode;
  return (p.nodeType === 9 ? '' : rutaDe(p)) + '/' + paso + '[' + i + ']';
}
const literal = s => !s.includes("'") ? "'" + s + "'" : !s.includes('"') ? '"' + s + '"' : 'concat(' + s.split("'").map(x => "'" + x + "'").join(', "\'", ') + ')';
function comoXPath(v) {
  if (Array.isArray(v)) return v.length ? '(' + v.map(rutaDe).join(' | ') + ')' : '/..';
  if (typeof v === 'number') return isNaN(v) ? "number('x')" : v < 0 ? '(' + v + ')' : String(v);
  if (typeof v === 'boolean') return v ? 'true()' : 'false()';
  return literal(String(v));
}

// position(), last() y current() del XSLT, y las variables, se cambian por su valor antes de evaluar.
// position() y last() solo fuera de los corchetes: dentro, son los del propio predicado.
function preparar(expr, c) {
  const s = limpiaComillas(expr);
  let out = '', i = 0, nivel = 0;
  const nombreAntes = () => /[\w.\-:@$]/.test(out.slice(-1));
  while (i < s.length) {
    const ch = s[i];
    if (ch === '"' || ch === "'") { const j = s.indexOf(ch, i + 1); if (j < 0) { out += s.slice(i); break; } out += s.slice(i, j + 1); i = j + 1; continue; }
    if (ch === '[') nivel++; else if (ch === ']') nivel--;
    const resto = s.slice(i);
    let m;
    if (ch === '$' && (m = resto.match(/^\$([\p{L}_][\p{L}\p{N}_.\-]*)/u))) {
      if (!c.vars.has(m[1])) throw new ErrorHoja('La variable $' + m[1] + ' no está definida.');
      out += comoXPath(c.vars.get(m[1])); i += m[0].length; continue;
    }
    if (!nombreAntes()) {
      if ((m = resto.match(/^current\s*\(\s*\)/))) { out += comoXPath([c.nodo]); i += m[0].length; continue; }
      if (nivel === 0 && (m = resto.match(/^position\s*\(\s*\)/))) { out += c.pos; i += m[0].length; continue; }
      if (nivel === 0 && (m = resto.match(/^last\s*\(\s*\)/))) { out += c.tam; i += m[0].length; continue; }
    }
    out += ch; i++;
  }
  return out;
}
function avisoFuncion(expr) {
  const f = SOLO_XSLT.find(n => new RegExp('(^|[^\\w.-])' + n + '\\s*\\(').test(expr));
  return f ? 'La función ' + f + '() es de XSLT y este corrector no la ejecuta: quítala para probar.' : 'La expresión XPath «' + expr + '» no es válida (revisa corchetes, comillas y paréntesis).';
}
// Evalúa en el XML. tipo: R.ANY devuelve número, texto, booleano o array de nodos.
function xp(expr, c, tipo) {
  const e = preparar(expr, c);
  let r;
  try { r = c.doc.evaluate(e, c.nodo, null, tipo === R.NODOS ? R.ANY : tipo, null); }
  catch (err) { throw new ErrorHoja(avisoFuncion(expr)); }
  if (tipo === R.NUM) return r.numberValue;
  if (tipo === R.STR) return r.stringValue;
  if (tipo === R.BOOL) return r.booleanValue;
  if (r.resultType === 1) { if (tipo === R.NODOS) throw new ErrorHoja('«' + expr + '» devuelve un número y aquí hacen falta nodos.'); return r.numberValue; }
  if (r.resultType === 2) { if (tipo === R.NODOS) throw new ErrorHoja('«' + expr + '» devuelve un texto y aquí hacen falta nodos.'); return r.stringValue; }
  if (r.resultType === 3) { if (tipo === R.NODOS) throw new ErrorHoja('«' + expr + '» devuelve verdadero o falso y aquí hacen falta nodos.'); return r.booleanValue; }
  const snap = c.doc.evaluate(e, c.nodo, null, R.NODOS, null), nodos = [];
  for (let k = 0; k < snap.snapshotLength; k++) nodos.push(snap.snapshotItem(k));
  return nodos;
}

function transformar(xmlTexto, xslTexto) {
  const doc = typeof xmlTexto === 'string' ? leerXML(xmlTexto, 'El XML no está bien formado') : xmlTexto;
  const hoja = leerXML(xslTexto, 'La hoja no está bien formada');
  const raiz = hoja.documentElement;
  if (raiz.namespaceURI !== XSL || !/^(stylesheet|transform)$/.test(raiz.localName))
    throw new ErrorHoja('El elemento raíz de la hoja tiene que ser <xsl:stylesheet> con xmlns:xsl="' + XSL + '".');
  const out = document.implementation.createHTMLDocument('');
  const frag = out.createDocumentFragment();
  const esXsl = (n, nom) => n.nodeType === 1 && n.namespaceURI === XSL && (!nom || n.localName === nom);
  const plantillas = [], nombradas = {}, globales = new Map();
  let pasos = 0, prof = 0;
  const vigilar = () => { if (++pasos > 200000) throw new ErrorHoja('La hoja no termina nunca (revisa los apply-templates y las plantillas que se llaman a sí mismas).'); };
  const attr = (h, a) => { const v = h.getAttribute(a); if (v === null) throw new ErrorHoja('A <xsl:' + h.localName + '> le falta el atributo ' + a + '.'); return v; };

  // Prioridad por defecto de un patrón: nombre = 0; *, node(), text() = -0.5; con ruta o corchetes = 0.5
  const prioridad = p => /^@?[\p{L}_][\p{L}\p{N}_.\-]*$/u.test(p) ? 0 : /^(@?\*|node\(\)|text\(\)|comment\(\))$/.test(p) ? -0.5 : 0.5;
  const partir = m => { const t = []; let d = 0, q = '', a = ''; for (const ch of m) { if (q) { if (ch === q) q = ''; } else if (ch === '"' || ch === "'") q = ch; else if (ch === '[' || ch === '(') d++; else if (ch === ']' || ch === ')') d--; else if (ch === '|' && !d) { t.push(a.trim()); a = ''; continue; } a += ch; } t.push(a.trim()); return t; };
  const cRaiz = { doc, nodo: doc, pos: 1, tam: 1, vars: globales };
  const cache = new Map();
  const casan = p => {   // nodos del XML que casan con un patrón
    if (!cache.has(p)) {
      let lista;
      if (p === '/') lista = [doc];
      else {
        try { lista = xp(p.startsWith('/') ? p : '//' + p, cRaiz, R.NODOS); }
        catch (e) { throw new ErrorHoja('El match="' + p + '" no es un patrón válido.'); }
      }
      cache.set(p, new Set(lista));
    }
    return cache.get(p);
  };

  let orden = 0;
  for (const el of raiz.children) {
    if (!esXsl(el)) continue;
    switch (el.localName) {
      case 'template': {
        const m = el.getAttribute('match'), n = el.getAttribute('name');
        if (m !== null) plantillas.push({ el, modo: el.getAttribute('mode') || '', orden: orden++, alts: partir(m).map(p => ({ p, prio: el.hasAttribute('priority') ? +el.getAttribute('priority') : prioridad(p) })) });
        if (n) nombradas[n] = el;
        if (m === null && !n) throw new ErrorHoja('Un <xsl:template> necesita match (o name).');
        break;
      }
      case 'variable': case 'param': globales.set(attr(el, 'name'), valorDe(el, cRaiz)); break;
      case 'output': case 'strip-space': case 'preserve-space': break;
      default: throw new ErrorHoja('Este corrector no ejecuta <xsl:' + el.localName + '> fuera de las plantillas.');
    }
  }

  function buscar(n, modo) {
    let mejor = null;
    for (const t of plantillas) {
      if (t.modo !== modo) continue;
      for (const a of t.alts) if (casan(a.p).has(n) && (!mejor || a.prio > mejor.prio || (a.prio === mejor.prio && t.orden > mejor.t.orden))) mejor = { t, prio: a.prio };
    }
    return mejor && mejor.t;
  }
  const hijos = n => [...n.childNodes].filter(x => x.nodeType === 1 || x.nodeType === 3 || x.nodeType === 4);
  const texto = (salida, s) => { if (s !== '') salida.appendChild(out.createTextNode(s)); };
  const avt = (s, c) => s.replace(/\{\{|\}\}|\{([^}]*)\}/g, (m, e) => m === '{{' ? '{' : m === '}}' ? '}' : xp(e, c, R.STR));

  function ordenar(nodos, sorts, c) {
    if (!sorts.length) return nodos;
    const claves = sorts.map(s => ({ sel: s.getAttribute('select') || '.', num: avt(s.getAttribute('data-type') || 'text', c) === 'number', desc: avt(s.getAttribute('order') || 'ascending', c) === 'descending' }));
    const filas = nodos.map((n, i) => ({ n, i, k: claves.map(k => { const v = xp(k.sel, { ...c, nodo: n, pos: i + 1, tam: nodos.length }, R.STR); return k.num ? (v.trim() === '' ? NaN : Number(v)) : v; }) }));
    const cmp = (a, b, num) => num ? (isNaN(a) ? (isNaN(b) ? 0 : -1) : isNaN(b) ? 1 : a - b) : a.localeCompare(b, 'es');
    filas.sort((a, b) => { for (let j = 0; j < claves.length; j++) { const r = cmp(a.k[j], b.k[j], claves[j].num) * (claves[j].desc ? -1 : 1); if (r) return r; } return a.i - b.i; });
    return filas.map(f => f.n);
  }
  // xsl:sort solo puede ir al principio del for-each o del apply-templates
  function separarSorts(h) {
    const sorts = [], resto = [];
    for (const x of h.childNodes) {
      if (esXsl(x, 'sort')) { if (resto.some(r => (r.nodeType === 1 && !esXsl(r, 'with-param')) || (r.nodeType !== 1 && r.nodeValue.trim()))) throw new ErrorHoja('<xsl:sort> tiene que ir justo después de abrir el <xsl:' + h.localName + '>, antes de cualquier otra cosa.'); sorts.push(x); }
      else resto.push(x);
    }
    return { sorts, resto };
  }
  function parametros(h, c) {
    const p = new Map();
    for (const w of h.children) if (esXsl(w, 'with-param')) p.set(attr(w, 'name'), valorDe(w, c));
    return p;
  }
  function aplicar(nodos, modo, c, salida, sorts, params) {
    if (++prof > 300) throw new ErrorHoja('Las plantillas se llaman unas a otras sin fin (revisa los apply-templates).');
    const lista = ordenar(nodos, sorts, c);
    lista.forEach((n, i) => {
      vigilar();
      const cn = { doc, nodo: n, pos: i + 1, tam: lista.length, vars: globales, params };
      const t = buscar(n, modo);
      if (t) ejecutar(t.el.childNodes, cn, salida);
      else if (n.nodeType === 9 || n.nodeType === 1) aplicar(hijos(n), modo, cn, salida, [], null);   // regla por defecto
      else texto(salida, n.nodeValue);
    });
    prof--;
  }
  function valorDe(h, c) {
    const sel = h.getAttribute('select');
    if (sel !== null) return xp(sel, c, R.ANY);
    if (!h.childNodes.length) return '';
    const f = out.createDocumentFragment(); ejecutar(h.childNodes, c, f); return f.textContent;
  }

  function ejecutar(lista, c, salida) {
    for (const h of lista) {
      vigilar();
      if (h.nodeType === 4 || (h.nodeType === 3 && h.nodeValue.trim())) { texto(salida, h.nodeValue); continue; }
      if (h.nodeType !== 1) continue;
      if (!esXsl(h)) {   // etiqueta normal: se copia
        const el = out.createElement(h.localName);
        for (const a of h.attributes) if (!a.name.startsWith('xmlns') && a.namespaceURI !== XSL) el.setAttribute(a.name, avt(a.value, c));
        salida.appendChild(el);
        ejecutar(h.childNodes, c, el);
        continue;
      }
      switch (h.localName) {
        case 'value-of': texto(salida, xp(attr(h, 'select'), c, R.STR)); break;
        case 'text': texto(salida, h.textContent); break;
        case 'for-each': {
          const { sorts, resto } = separarSorts(h);
          const nodos = ordenar(xp(attr(h, 'select'), c, R.NODOS), sorts, c);
          nodos.forEach((n, i) => ejecutar(resto, { ...c, nodo: n, pos: i + 1, tam: nodos.length }, salida));
          break;
        }
        case 'apply-templates': {
          const sel = h.getAttribute('select');
          const { sorts } = separarSorts(h);
          aplicar(sel !== null ? xp(sel, c, R.NODOS) : hijos(c.nodo), h.getAttribute('mode') || '', c, salida, sorts, parametros(h, c));
          break;
        }
        case 'call-template': {
          const t = nombradas[attr(h, 'name')];
          if (!t) throw new ErrorHoja('No hay ninguna plantilla con name="' + h.getAttribute('name') + '".');
          if (++prof > 300) throw new ErrorHoja('Las plantillas se llaman unas a otras sin fin.');
          ejecutar(t.childNodes, { ...c, vars: globales, params: parametros(h, c) }, salida);
          prof--;
          break;
        }
        case 'if': if (xp(attr(h, 'test'), c, R.BOOL)) ejecutar(h.childNodes, c, salida); break;
        case 'choose': {
          for (const w of h.children) {
            if (esXsl(w, 'when')) { if (xp(attr(w, 'test'), c, R.BOOL)) { ejecutar(w.childNodes, c, salida); break; } }
            else if (esXsl(w, 'otherwise')) { ejecutar(w.childNodes, c, salida); break; }
            else throw new ErrorHoja('Dentro de <xsl:choose> solo puede haber <xsl:when> y <xsl:otherwise>.');
          }
          break;
        }
        case 'variable': case 'param': {
          const nom = attr(h, 'name');
          const v = h.localName === 'param' && c.params && c.params.has(nom) ? c.params.get(nom) : valorDe(h, c);
          c = { ...c, vars: new Map(c.vars).set(nom, v) };   // vale para lo que viene detrás
          break;
        }
        case 'attribute': {
          if (salida.nodeType !== 1) throw new ErrorHoja('<xsl:attribute> tiene que ir dentro de una etiqueta (por ejemplo, justo después de abrir <td>).');
          const f = out.createDocumentFragment(); ejecutar(h.childNodes, c, f);
          salida.setAttribute(avt(attr(h, 'name'), c), f.textContent);
          break;
        }
        case 'element': { const el = out.createElement(avt(attr(h, 'name'), c)); salida.appendChild(el); ejecutar(h.childNodes, c, el); break; }
        case 'copy-of': {
          const v = xp(attr(h, 'select'), c, R.ANY);
          if (!Array.isArray(v)) { texto(salida, typeof v === 'number' ? String(v) : String(v)); break; }
          for (const n of v) {
            if (n.nodeType === 2) { if (salida.nodeType === 1) salida.setAttribute(n.name, n.value); }
            else if (n.nodeType === 9) for (const x of n.childNodes) { if (x.nodeType === 1) salida.appendChild(copiar(x)); }
            else if (n.nodeType === 1) salida.appendChild(copiar(n));
            else if (n.nodeType === 3 || n.nodeType === 4) texto(salida, n.nodeValue);
          }
          break;
        }
        case 'copy': {
          const n = c.nodo;
          if (n.nodeType === 1) { const el = out.createElement(n.localName); salida.appendChild(el); ejecutar(h.childNodes, c, el); }
          else if (n.nodeType === 2) { if (salida.nodeType === 1) salida.setAttribute(n.name, n.value); }
          else if (n.nodeType === 3 || n.nodeType === 4) texto(salida, n.nodeValue);
          else ejecutar(h.childNodes, c, salida);
          break;
        }
        case 'number': {
          const v = h.getAttribute('value');
          let num;
          if (v !== null) num = Math.round(xp(v, c, R.NUM));
          else { num = 1; for (let s = c.nodo.previousSibling; s; s = s.previousSibling) if (s.nodeType === 1 && s.nodeName === c.nodo.nodeName) num++; }
          texto(salida, String(num));
          break;
        }
        case 'comment': case 'message': case 'processing-instruction': break;
        case 'sort': throw new ErrorHoja('<xsl:sort> tiene que ir justo después de abrir el <xsl:for-each>, antes del <tr>.');
        case 'when': case 'otherwise': throw new ErrorHoja('<xsl:' + h.localName + '> tiene que ir dentro de un <xsl:choose>.');
        case 'template': throw new ErrorHoja('Una <xsl:template> no puede ir dentro de otra: ciérrala antes de abrir la siguiente.');
        default: throw new ErrorHoja('Este corrector no ejecuta <xsl:' + h.localName + '>.');
      }
    }
  }
  function copiar(n) {
    const el = out.createElement(n.localName);
    for (const a of n.attributes) el.setAttribute(a.name, a.value);
    for (const x of n.childNodes) { if (x.nodeType === 1) el.appendChild(copiar(x)); else if (x.nodeType === 3 || x.nodeType === 4) el.appendChild(out.createTextNode(x.nodeValue)); }
    return el;
  }

  aplicar([doc], '', cRaiz, frag, [], null);
  const caja = out.createElement('div');
  caja.appendChild(frag);
  caja.normalize();
  return caja;
}

// Forma comparable de una salida: etiquetas, atributos ordenados y texto sin espacios de más.
function canon(caja) {
  const p = [];
  (function rec(n) {
    for (const h of n.childNodes) {
      if (h.nodeType === 3) { const t = h.nodeValue.replace(/\s+/g, ' ').trim(); if (t) p.push(t); }
      else if (h.nodeType === 1) { p.push('<' + h.localName + [...h.attributes].map(a => ' ' + a.name + '="' + a.value + '"').sort().join('') + '>'); rec(h); p.push('</' + h.localName + '>'); }
    }
  })(caja);
  return p.join('\u0001');
}
// Lo que se mira de una página con tabla: la cabecera, las filas y los párrafos.
const llano = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim().replace(/[.:;,]+$/, '');
function analizar(caja) {
  const tabla = caja.querySelector('table');
  const filas = tabla ? [...tabla.querySelectorAll('tr')].map(tr => ({ th: [...tr.children].some(x => x.localName === 'th'), celdas: [...tr.children].filter(x => /^t[dh]$/.test(x.localName)).map(x => llano(x.textContent)) })).filter(f => f.celdas.length) : [];
  return { tabla: !!tabla, filas, parrafos: [...caja.querySelectorAll('p')].map(x => llano(x.textContent)) };
}
// Página completa para verla en un iframe aislado (sin scripts).
const PAGINA_CSS = '<style>body{font:14px/1.45 system-ui,sans-serif;margin:12px;color:#1f1f1f;background:#fff}table{border-collapse:collapse;margin:6px 0}td,th{border:1px solid #9a9a9a;padding:4px 9px;text-align:left}th{background:#f1f1f1}h1{font-size:20px;margin:0 0 8px}p{margin:6px 0}</style>';
const pagina = caja => '<!DOCTYPE html><html><head><meta charset="utf-8">' + PAGINA_CSS + '</head><body>' + caja.innerHTML + '</body></html>';

// Resultado de una expresión XPath suelta (ejercicios 1 y 2)
function probarXPath(expr, xmlDoc) {
  const e = limpiaComillas(expr).trim();
  if (!e) return { error: 'Escribe una expresión.' };
  try {
    const v = xp(e, { doc: xmlDoc, nodo: xmlDoc, pos: 1, tam: 1, vars: new Map() }, R.ANY);
    if (Array.isArray(v)) return { tipo: 'nodos', nodos: v };
    return { tipo: typeof v === 'number' ? 'num' : typeof v === 'boolean' ? 'bool' : 'txt', v };
  } catch (err) { return { error: err.message }; }
}
// Dos resultados son el mismo si seleccionan los mismos nodos (nombre o nombre/text() valen igual) o el mismo valor.
function mismoResultado(a, b) {
  if (a.error || b.error) return false;
  if (a.tipo === 'nodos' || b.tipo === 'nodos') {
    if (a.tipo !== b.tipo) return false;
    const base = n => (n.nodeType === 3 || n.nodeType === 4) ? n.parentNode : n;
    const A = new Set(a.nodos.map(base)), B = new Set(b.nodos.map(base));
    return A.size === B.size && [...A].every(x => B.has(x));
  }
  if (a.tipo === 'num' && b.tipo === 'num') return Math.abs(a.v - b.v) < 1e-9 || (isNaN(a.v) && isNaN(b.v));
  return String(a.v) === String(b.v);
}
