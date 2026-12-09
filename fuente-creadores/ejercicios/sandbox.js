// Ejecuta los <script> de un creador ya montado en Node, con un DOM de mentira,
// para poder leer sus bancos (BANK, TEMAS, BANCO_ER…) sin copiarlos a mano.
const fs = require('fs'), vm = require('vm');
function falso() {
  const f = function () {};
  const p = new Proxy(f, {
    get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'then' ? undefined : k === 'length' ? 0 : k === Symbol.iterator ? function* () {} : p,
    set: () => true, apply: () => p, construct: () => p, has: () => true
  });
  return p;
}
function cargar(ruta, extra) {
  const html = fs.readFileSync(ruta, 'utf8');
  const scripts = [...html.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi)].filter(m => !/\bsrc=|type="(?!text\/javascript)/i.test(m[1] || '')).map(m => m[2]);
  const F = falso();
  const mem = {};
  const ctx = {
    console: { log() {}, warn() {}, error() {}, info() {} },
    document: F, navigator: { clipboard: F, userAgent: 'node' }, location: { search: extra || '', href: 'http://localhost/x.html' + (extra || ''), hash: '', pathname: '/x.html', origin: 'http://localhost', reload() {}, replace() {} },
    history: { replaceState() {}, pushState() {} },
    localStorage: { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; } },
    sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    matchMedia: () => ({ matches: false, addEventListener() {}, addListener() {} }),
    setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, requestAnimationFrame: () => 0, cancelAnimationFrame() {}, queueMicrotask() {},
    addEventListener() {}, removeEventListener() {}, scrollTo() {}, getComputedStyle: () => F, performance: { now: () => 0 },
    URLSearchParams, URL, TextEncoder, TextDecoder, Map, Set, WeakMap, Promise, JSON, Math, Date, RegExp, Error, Symbol, Intl, Number, String, Array, Object, Boolean,
    fetch: () => new Promise(() => {}), WebAssembly: { instantiate: () => new Promise(() => {}), Module: function () {}, Instance: function () {}, Memory: function () { return { buffer: new ArrayBuffer(16) }; }, Table: function () {}, RuntimeError: Error },
    DOMParser: function () { return { parseFromString: () => F }; }, XPathResult: {}, Node: {}, HTMLElement: function () {}, Element: function () {}, Event: function () {}, CustomEvent: function () {},
    ResizeObserver: function () { return { observe() {}, disconnect() {} }; }, MutationObserver: function () { return { observe() {}, disconnect() {} }; }, IntersectionObserver: function () { return { observe() {}, disconnect() {} }; },
    atob: s => Buffer.from(s, 'base64').toString('binary'), btoa: s => Buffer.from(s, 'binary').toString('base64'), structuredClone: o => JSON.parse(JSON.stringify(o)),
    alert() {}, confirm: () => false, prompt: () => null, open() {}, getSelection: () => F, innerWidth: 1440, innerHeight: 900, devicePixelRatio: 1, screen: { width: 1440, height: 900 }
  };
  ctx.window = ctx; ctx.self = ctx; ctx.globalThis = ctx; ctx.parent = ctx; ctx.top = ctx;
  vm.createContext(ctx);
  const errores = [];
  scripts.forEach((s, i) => { try { vm.runInContext(s, ctx, { filename: 'script' + i, timeout: 20000 }); } catch (e) { errores.push(i + ': ' + String(e && e.message || e).slice(0, 120)); } });
  const leer = expr => { try { return vm.runInContext(expr, ctx); } catch (e) { return undefined; } };
  return { ctx, errores, leer, nScripts: scripts.length };
}
module.exports = { cargar };
