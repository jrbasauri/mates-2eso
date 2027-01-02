/* UD6 Mt · respuestas 'sols' (número de soluciones y sus valores) y 'ecu' (escribir la ecuación). Corrige; la casilla la pinta motor.js. */
(function () { 'use strict'; /* Máximo común divisor positivo */ function mcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { const t = a % b; a = b; b = t; } return a || 1; } /* Normaliza una fracción [num, den] con den > 0 */ function norm(n, d) { if (!Number.isFinite(n) || !Number.isFinite(d) || d === 0) return null; if (n === 0) return [0, 1]; if (d < 0) { n = -n; d = -d; } const g = mcd(n, d); return [n / g, d / g]; } function iguales(a, b) { return a[0] === b[0] && a[1] === b[1]; } /* Convierte entero, fracción a/b o decimal con coma/punto a fracción exacta */ function leerNum(t) { if (t === null || t === undefined) return null; const s = String(t).replace(/\u2212/g, '-').trim(); if (!s) return null; let m = s.match(/^([+-]?)\s*(\d+)\s*\/\s*([+-]?)\s*(\d+)$/); if (m) { const n = Number(m[2]) * (m[1] === '-' ? -1 : 1); const d = Number(m[4]) * (m[3] === '-' ? -1 : 1); if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d)) return null; return norm(n, d); } m = s.match(/^([+-]?)\s*(\d+(?:[.,]\d+)?|[.,]\d+)$/); if (!m) return null; const p = m[2].replace(',', '.').split('.'); const ent = p[0] || '0'; const dec = (p[1] || '').replace(/0+$/, ''); const n = Number(ent + dec); const d = Math.pow(10, dec.length); if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d)) return null; return norm(m[1] === '-' ? -n : n, d); } /* Evalúa una expresión algebraica en x con seguridad */ function evalX(A, expr, x) { try { const v = A.val(expr, { x }); if (!Array.isArray(v) || v.length !== 2) return null; return norm(v[0], v[1]); } catch (e) { return null; } } /* Corrige el número de soluciones y sus valores exactos sin importar el orden */ function sols(resp, sol) { if (!resp || resp.n === null || resp.n === undefined) { return { st: 'fmt', m: 'Di primero cuántas soluciones hay.' }; } const n = resp.n; if (n !== 0 && n !== 1 && n !== 2) { return { st: 'fmt', m: 'Di primero cuántas soluciones hay.' }; } const listaSol = Array.isArray(sol) ? sol : []; const esp = listaSol.map(leerNum).filter(Boolean); const rawV = Array.isArray(resp.v) ? resp.v : []; const vals = []; for (let i = 0; i < n; i++) { const v = leerNum(rawV[i]); if (!v) { return { st: 'fmt', m: 'Escribe un número entero, una fracción o un decimal.' }; } vals.push(v); } if (n === 2 && iguales(vals[0], vals[1])) { return { st: 'fmt', m: 'Has escrito dos veces el mismo número.' }; } if (n === 0) { return esp.length === 0 ? { st: 'ok', m: '' } : { st: 'mal', m: 'Sí tiene solución.' }; } if (esp.length === 0) { return { st: 'mal', m: 'Sustituye: ningún número la cumple.' }; } const aciertos = vals.filter(function (v) { return esp.some(function (s) { return iguales(v, s); }); }).length; if (n === esp.length && aciertos === esp.length) { return { st: 'ok', m: '' }; } if (n === 1 && esp.length === 2 && aciertos === 1) { return { st: 'casi', m: 'Esa vale, pero falta otra.' }; } if (n === 2 && esp.length === 2) { if (aciertos === 1) { return { st: 'casi', m: 'Una está bien. Revisa la otra.' }; } const op0 = [-esp[0][0], esp[0][1]]; const op1 = [-esp[1][0], esp[1][1]]; if (aciertos === 0 && ((iguales(vals[0], op0) && iguales(vals[1], op1)) || (iguales(vals[0], op1) && iguales(vals[1], op0)))) { return { st: 'mal', m: 'Los números son esos, pero con el signo cambiado.' }; } } return { st: 'mal', m: 'Sustituye tu respuesta en la ecuación y compruébalo.' }; } /* Corrige si (izq-der) de resp es k*(izq-der) de sol con k distinto de 0 */ function ecu1(resp, sol, A) { if (typeof resp !== 'string') { return { st: 'fmt', m: 'Escribe una ecuación con un solo signo =.' }; } const pR = resp.split('='); if (pR.length !== 2) { return { st: 'fmt', m: 'Escribe una ecuación con un solo signo =.' }; } const rIzq = pR[0].trim(); const rDer = pR[1].trim(); if (!rIzq || !rDer || A.parse(rIzq) === null || A.parse(rDer) === null) { return { st: 'fmt', m: 'No entiendo esa ecuación. Revisa los paréntesis.' }; } const mal = { st: 'mal', m: 'Pruébala: pon en la x el número que cumple el enunciado.' }; if (typeof sol !== 'string') return mal; const pS = sol.split('='); if (pS.length !== 2) return mal; const sIzq = pS[0].trim(); const sDer = pS[1].trim(); const suelta = (a, b) => /^x$/i.test(a) && !/x/i.test(b); if (suelta(rIzq, rDer) || suelta(rDer, rIzq)) { return { st: 'mal', m: 'Esa es la solución. Escribe la ecuación del enunciado.' }; } const dR = '(' + rIzq + ')-(' + rDer + ')'; const dS = '(' + sIzq + ')-(' + sDer + ')'; const puntos = [0, 1, -1, 2, -2, 3, -3, 5, 7, 11, 13]; for (let i = 0; i < puntos.length; i++) { const vs = evalX(A, dS, puntos[i]); if (!vs || vs[0] === 0) continue; const vr = evalX(A, dR, puntos[i]); if (!vr) continue; if (vr[0] === 0) return mal; const k = norm(vr[0] * vs[1], vr[1] * vs[0]); if (!k || k[0] === 0) return mal; const kTxt = k[1] === 1 ? String(k[0]) : k[0] + '/' + k[1]; const objetivo = (k[0] === 1 && k[1] === 1) ? dS : '(' + kTxt + ')*(' + dS + ')'; return A.eq(dR, objetivo) ? { st: 'ok', m: '' } : mal; } return mal; } /* sol: una ecuación o una lista (vale cualquiera de ellas) */ function ecu(resp, sol, A) { const L = [].concat(sol); let r = null; for (const s of L) { const z = ecu1(resp, s, A); if (z.st === 'ok') return z; r = r || z; } return r; } window.U6R = { sols, ecu }; })();

/* UD6 Mt · respuestas 'par' (x e y), 'casillas' (varios números) y 'sis' (dos ecuaciones). Solo corrigen; las casillas las pinta motor.js. */
(function () {
'use strict';
const R = window.U6R;
/* Número escrito (entero, decimal con coma o fracción) → [num, den] o null */
function num(t) {
  const m = String(t == null ? '' : t).replace(/[−–]/g, '-').replace(/\s/g, '').match(/^([+-]?)(\d+(?:[.,]\d+)?|[.,]\d+)(?:\/(\d+))?$/);
  if (!m) return null;
  const p = m[2].split(/[.,]/), dec = p[1] || '', n = Number(p[0] + dec) * (m[1] === '-' ? -1 : 1), d = Math.pow(10, dec.length) * (m[3] === undefined ? 1 : Number(m[3]));
  return d && Number.isSafeInteger(n) && Number.isSafeInteger(d) ? [n, d] : null;
}
const igual = (a, b) => !!a && !!b && a[0] * b[1] === b[0] * a[1];
const NOVALE = 'Escribe un número entero, un decimal con coma o una fracción (3/4).';

/* resp «x;y» · ex = {sol:['3','2'], rot?:['camisetas','gorras'], errs?:[{v:['2','3'], m}], noeq?} */
R.par = function (resp, ex) {
  const t = String(resp).split(';');
  if (t.length < 2 || !t[0].trim() || !t[1].trim()) return { st: 'fmt', m: 'Falta la otra letra: la solución son dos números.' };
  const v = t.map(num), s = ex.sol.map(num);
  if (!v[0] || !v[1]) return { st: 'fmt', m: NOVALE };
  const bx = igual(v[0], s[0]), by = igual(v[1], s[1]), rot = ex.rot;
  if (bx && by) return { st: 'ok', m: '' };
  if (igual(v[0], s[1]) && igual(v[1], s[0])) return { st: 'mal', cod: 'parcambia', m: rot ? 'Has cambiado un número por el otro.' : 'Has cambiado x por y.' };
  const errs = ex.errs || [];
  for (let i = 0; i < errs.length; i++) if (igual(v[0], num(errs[i].v[0])) && igual(v[1], num(errs[i].v[1]))) return { st: 'mal', cod: 'u_' + i, m: errs[i].m };
  if (bx) return { st: 'mal', cod: 'parx', m: rot ? '«' + rot[0] + '» está bien. Revisa «' + rot[1] + '».' : 'La x está bien. Revisa la y.' };
  if (by) return { st: 'mal', cod: 'pary', m: rot ? '«' + rot[1] + '» está bien. Revisa «' + rot[0] + '».' : 'La y está bien. Revisa la x.' };
  return { st: 'mal', cod: 'parmal', m: ex.noeq || 'Sustituye tus dos números en las dos ecuaciones.' };
};

/* resp «a;b;c» · ex = {cas:[{rot, v}]}. marcas: una por casilla */
R.casillas = function (resp, ex) {
  const t = String(resp).split(';');
  if (ex.cas.some((c, i) => !String(t[i] || '').trim())) return { st: 'fmt', m: 'Faltan casillas por rellenar.' };
  if (t.some(x => !num(x))) return { st: 'fmt', m: NOVALE };
  const marcas = ex.cas.map((c, i) => igual(num(t[i]), num(c.v)));
  return marcas.every(Boolean) ? { st: 'ok', m: '', marcas } : { st: 'mal', cod: 'casmal', m: 'Revisa las casillas marcadas con ✗.', marcas };
};

/* ax + by = c de una ecuación escrita, o null si no se entiende, y false si no es lineal */
function ecuacion(t, A) {
  const p = String(t).split('=');
  if (p.length !== 2 || !p[0].trim() || !p[1].trim() || A.parse(p[0]) === null || A.parse(p[1]) === null) return null;
  const P = A.parse('(' + p[0] + ')-(' + p[1] + ')');
  if (P === null) return null;
  if ([...P.keys()].some(k => k !== '' && k !== 'x^1' && k !== 'y^1')) return false;
  const c = k => P.get(k) || [0n, 1n], a = c('x^1'), b = c('y^1'), k = c(''), d = a[1] * b[1] * k[1];
  return [a[0] * b[1] * k[1], b[0] * a[1] * k[1], -k[0] * a[1] * b[1]].map(z => d < 0n ? -z : z);
}
/* la misma ecuación, multiplicada por un número distinto de 0 */
const misma = (p, q) => p[0] * q[1] === p[1] * q[0] && p[0] * q[2] === p[2] * q[0] && p[1] * q[2] === p[2] * q[1] && (p[0] || p[1]) !== 0n && (q[0] || q[1]) !== 0n;
const mismas = (u, v) => (misma(u[0], v[0]) && misma(u[1], v[1])) || (misma(u[0], v[1]) && misma(u[1], v[0]));

/* resp «ec1;ec2» · ex = {sol:['2x + 3y = 12', 'x − y = 1'], xy:['3','2'], errs?:[{v:[ec, ec], m}]} */
R.sis = function (resp, ex, A) {
  const t = String(resp).split(';');
  if (t.length < 2 || !t[0].trim() || !t[1].trim()) return { st: 'fmt', m: 'Escribe las dos ecuaciones, una en cada casilla.' };
  const E = t.map(x => ecuacion(x, A));
  if (E.some(e => e === null)) return { st: 'fmt', m: 'No entiendo una de las ecuaciones. Cada una lleva un solo signo =.' };
  const S = ex.sol.map(x => ecuacion(x, A));
  const suelta = x => /^\s*[xy]\s*=\s*[-−]?\d+([.,]\d+)?\s*$/i.test(x) || /^\s*[-−]?\d+([.,]\d+)?\s*=\s*[xy]\s*$/i.test(x);
  const mal = (cod, m) => ({ st: 'mal', cod, m });
  if (E.every(Boolean) && mismas(E, S)) return { st: 'ok', m: '' };
  if (t.some(suelta)) return mal('sissol', 'Esa es la solución. Escribe lo que dice el enunciado.');
  if (E.some(e => e === false)) return mal('sismal', ex.noeq || 'En estas ecuaciones las letras van sin exponente y sin multiplicarse entre sí.');
  if (mismas(E.map(e => [e[1], e[0], e[2]]), S)) return mal('siscambia', 'Has cambiado las letras: mira qué es x.');
  if (misma(E[0], E[1])) return mal('sisigual', 'Las dos dicen lo mismo: falta un dato.');
  const errs = ex.errs || [];
  for (let i = 0; i < errs.length; i++) { const W = errs[i].v.map(x => ecuacion(x, A)); if (W.every(Boolean) && mismas(E, W)) return mal('u_' + i, errs[i].m); }
  const det = E[0][0] * E[1][1] - E[1][0] * E[0][1];
  if (det !== 0n && ex.xy) {
    const s = ex.xy.map(num), sat = e => e[0] * BigInt(s[0][0]) * BigInt(s[1][1]) + e[1] * BigInt(s[1][0]) * BigInt(s[0][1]) === e[2] * BigInt(s[0][1]) * BigInt(s[1][1]);
    if (E.every(sat)) return mal('sisdato', 'Escribe una ecuación por cada dato del enunciado.');
  }
  return mal('sismal', ex.noeq || 'Comprueba cada ecuación con una frase del enunciado.');
};
})();
