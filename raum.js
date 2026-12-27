// Räumliche Ansicht: kleiner WebGL-Zeichner für Flächen, Kugeln, Rohre, Pfeile und leuchtende Linien.
// Koordinaten: x nach rechts, y nach hinten, z nach oben. Eine einzige verborgene Leinwand rechnet für alle Bilder.
const GL3 = (() => {
  let c, gl, prog, puffer, index = {}, kaputt = false;
  const VS = `#version 300 es
in vec3 p;in vec3 n;in vec4 f;in vec2 u;uniform mat4 M;uniform float art;uniform float px;out vec3 N;out vec4 F;out vec2 U;out vec3 W;
void main(){N=n;F=f;U=u;W=p;if(art>2.5){gl_Position=vec4(p.xy,p.z,1.);gl_Position=vec4(p.xy*n.x,p.z*n.x,n.x);}else gl_Position=M*vec4(p,1.);if(art>.5&&art<2.5)gl_PointSize=max(1.5,px*n.x/gl_Position.w);}`;
  const FS = `#version 300 es
precision highp float;in vec3 N;in vec4 F;in vec2 U;in vec3 W;uniform float art;uniform vec3 auge;uniform vec3 blick;uniform vec3 licht;uniform vec3 rx;uniform vec3 ry;uniform float umgeb;uniform vec4 netz;out vec4 o;
vec3 hell(vec3 c,vec3 n,vec3 v){float d=max(0.,dot(n,licht)),s=pow(max(0.,dot(n,normalize(licht+v))),36.),r=pow(1.-max(0.,dot(n,v)),3.);return c*(umgeb+(1.02-umgeb)*d)+vec3(.95,.98,1.)*s*.28*min(1.,d*4.)+c*r*.35*(umgeb+.2);}
void main(){
 if(art>2.5){float e=1.-abs(U.x);float a=U.y>.5?e*e:smoothstep(0.,.55,e);o=vec4(F.rgb,F.a*a);return;}
 if(art>.5){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;if(art>1.5){float a=1.-sqrt(r);o=vec4(F.rgb,F.a*a*a);return;}float h=sqrt(1.-r);vec3 n=normalize(rx*q.x-ry*q.y-blick*h);o=vec4(mix(hell(F.rgb,n,-blick),F.rgb*(.62+.5*h)+vec3(.22)*pow(h,6.),clamp(-U.x,0.,1.)),F.a);return;}
 vec3 v=normalize(auge-W),n=normalize(N);bool hinten=dot(n,v)<0.;if(hinten)n=-n;vec3 c=hell(F.rgb,n,v);if(hinten&&netz.x>0.)c*=.34;if(U.x<0.)c=mix(c,F.rgb*(.66+.4*max(0.,dot(n,v))),clamp(-U.x,0.,1.));
 if(netz.x>0.){vec2 q=U*netz.xy,w=fwidth(q),d=abs(fract(q-.5)-.5)/max(w,vec2(1e-5));float l=max(1.-smoothstep(.2,1.25,d.x),1.-smoothstep(.2,1.25,d.y));l*=1.-smoothstep(.22,.55,max(w.x,w.y));c=mix(c,hinten?vec3(.45,.8,.78):vec3(1.),l*(hinten?.5:netz.z));}
 o=vec4(c,F.a);}`;
  function start() {
    if (gl || kaputt) return !!gl; try {
      c = document.createElement('canvas'); c.width = 1280; c.height = 800; gl = c.getContext('webgl2', { alpha: false, antialias: true, premultipliedAlpha: false }); if (!gl) throw 0;
      const sh = (t, q) => { const s = gl.createShader(t); gl.shaderSource(s, q); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s)); return s; };
      const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); ['p', 'n', 'f', 'u'].forEach((k, i) => gl.bindAttribLocation(p, i, k)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      prog = { p, u: Object.fromEntries(['M', 'art', 'px', 'auge', 'blick', 'licht', 'rx', 'ry', 'umgeb', 'netz'].map(k => [k, gl.getUniformLocation(p, k)])) }; puffer = gl.createBuffer(); index = {};
      gl.bindBuffer(gl.ARRAY_BUFFER, puffer); for (const [i, n, o] of [[0, 3, 0], [1, 3, 12], [2, 4, 24], [3, 2, 40]]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 48, o); }
      gl.useProgram(p); gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND);
      c.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; kaputt = true; dispatchEvent(new Event('raumweg')); }, { once: true }); c.addEventListener('webglcontextrestored', () => { kaputt = false; dispatchEvent(new Event('raumda')); }, { once: true });
      return true;
    } catch (e) { if (e) console.warn('Räumliche Ansicht nicht möglich:', e.message ?? e); gl = null; kaputt = true; return false; }
  }
  // Dreiecksnetz für nx × ny Felder, einmal je Größe
  function gitter(nx, ny) { const k = nx + 'x' + ny; if (index[k]) return index[k]; const a = new Uint32Array(nx * ny * 6); let q = 0; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const o = j * (nx + 1) + i; a[q++] = o; a[q++] = o + 1; a[q++] = o + nx + 2; a[q++] = o; a[q++] = o + nx + 2; a[q++] = o + nx + 1; } const b = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, a, gl.STATIC_DRAW); return index[k] = { b, n: a.length }; }
  return { da: () => start(), bild: () => c, gl: () => gl, u: () => prog.u, puffer: () => puffer, gitter };
})();

// Farbverläufe der Flächen, von der tiefsten zur höchsten Stelle
const VERLAUF = Object.fromEntries(Object.entries({
  flut: ['#0b3a4c', '#1b6f7c', '#46aaa8', '#93d9cf', '#def5ee', '#fdf6ff'],
  welle: ['#143a8c', '#1d5c9e', '#1f8792', '#5cc0b6', '#c9efe5', '#fff8fd'],
  ladung: ['#cfe6ff', '#5aa6f5', '#235f9f', '#154a55', '#a04a3c', '#ff8168', '#ffe6da'],
  glut: ['#2a1036', '#7a1f4a', '#d04a3a', '#ff9a4d', '#ffe0a0', '#fffaf0'],
}).map(([k, f]) => { const a = new Float32Array(768), F = f.map(rgb); for (let i = 0; i < 256; i++) { const q = i / 255 * (F.length - 1), j = Math.min(F.length - 2, Math.floor(q)), t = q - j; for (let m = 0; m < 3; m++) a[3 * i + m] = (F[j][m] + (F[j + 1][m] - F[j][m]) * t) / 255; } return [k, a]; }));
const FARBE3 = {}, f3 = c => FARBE3[c] ??= rgb(c).map(v => v / 255), einheit3 = ([a, b, c]) => { const l = Math.hypot(a, b, c) || 1; return [a / l, b / l, c / l]; }, kreuz3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], plus3 = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];

// Speicher für Eckpunkte mit je 12 Zahlen: Ort, Richtung, Farbe mit Deckkraft, Netzlage. Er wird für jedes Bild wiederverwendet
class Ecken {
  constructor() { this.d = new Float32Array(12 * 4096); this.length = 0; }
  push(a, b, c, e, f, g, h, i, j, k, l, m) { let n = this.length, d = this.d; if (n + 12 > d.length) { this.d = new Float32Array(d.length * 2); this.d.set(d); d = this.d; } d[n] = a; d[n + 1] = b; d[n + 2] = c; d[n + 3] = e; d[n + 4] = f; d[n + 5] = g; d[n + 6] = h; d[n + 7] = i; d[n + 8] = j; d[n + 9] = k; d[n + 10] = l; d[n + 11] = m; this.length = n + 12; }
  leer() { this.length = 0; return this; }
  zahlen() { return this.d.subarray(0, this.length); }
}
const ECKEN = Array.from({ length: 6 }, () => new Ecken());

class Raum {
  // g: Stift, der schon auf die Zeichenfläche eingestellt ist; k: { a, e: Drehung und Höhe der Kamera in Grad, m: Bildpunkte je Einheit, z: Blickpunkt }
  constructor(g, k) {
    Object.assign(this, { g, k, voll: ECKEN[0].leer(), glas: ECKEN[1].leer(), lin: ECKEN[2].leer(), glut: ECKEN[3].leer(), ku: ECKEN[4].leer(), gl0: ECKEN[5].leer(), fl: [], schrift: [], griffe: [], licht: einheit3([-.45, -.55, .85]), umgeb: .34 });
    const a = k.a * RAD, e = k.e * RAD, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e), D = this.D = k.d ?? 9, [zx, zy, zz] = k.z ?? [0, 0, 0], m = k.m; this.zoom = m;
    // Kameraachsen: rechts, oben, vorwärts
    this.rx = [ca, -sa, 0]; this.ry = [sa * se, ca * se, ce]; this.bl = [sa * ce, ca * ce, -se]; const tr = v => -(v[0] * zx + v[1] * zy + v[2] * zz); this.auge = [zx - this.bl[0] * D, zy - this.bl[1] * D, zz - this.bl[2] * D];
    const sx = 2 * m * D / g.w, sy = 2 * m * D / g.h, n = D * .12, f = D * 6, A = (f + n) / (f - n), B = -2 * f * n / (f - n), [r, o, b] = [this.rx, this.ry, this.bl], tx = tr(r), ty = tr(o), tb = tr(b) + D, my = (k.y ?? 0) * -2 / g.h, mx = (k.x ?? 0) * 2 / g.w;
    this.M = new Float32Array([sx * r[0] + mx * b[0], sy * o[0] + my * b[0], A * b[0], b[0], sx * r[1] + mx * b[1], sy * o[1] + my * b[1], A * b[1], b[1], sx * r[2] + mx * b[2], sy * o[2] + my * b[2], A * b[2], b[2], sx * tx + mx * tb, sy * ty + my * tb, A * tb + B, tb]);
  }
  clip(p) { const M = this.M, [x, y, z] = p; return [M[0] * x + M[4] * y + M[8] * z + M[12], M[1] * x + M[5] * y + M[9] * z + M[13], M[2] * x + M[6] * y + M[10] * z + M[14], M[3] * x + M[7] * y + M[11] * z + M[15]]; }
  ort(p) { const q = this.clip(p); return [(q[0] / q[3] + 1) / 2 * this.g.w, (1 - q[1] / q[3]) / 2 * this.g.h, q[3]]; }
  // Schnittpunkt des Sehstrahls durch den Bildpunkt x, y mit der Ebene, die durch p geht und senkrecht zur Achse i steht. Ist i eine Funktion, mit der Fläche z = i(x, y)
  strahl(x, y, i, p) { const g = this.g, k = this.k, q = this.zoom * this.D, u = (x - g.w / 2 - (k.x ?? 0)) / q, v = (g.h / 2 + (k.y ?? 0) - y) / q, d = [0, 1, 2].map(j => this.bl[j] + this.rx[j] * u + this.ry[j] * v); if (typeof i === 'function') { let a = null; for (let t = this.D * .4; t < this.D * 1.8; t += this.D * .004) { const q = plus3(this.auge, d, t), h = q[2] - i(q[0], q[1]); if (a != null && a > 0 && h <= 0) return q; a = h; } return null; } const t = (p[i] - this.auge[i]) / d[i]; return Math.abs(d[i]) > .04 && t > 0 && t < this.D * 3 ? plus3(this.auge, d, t) : null; }
  // Punkt zum Anfassen: verschiebbar in der Ebene senkrecht zur Achse i (0 = x, 1 = y, 2 = z) oder auf einer Fläche
  griff(p, i, zieh, start) { this.griffe.push({ p, i, zieh, start }); }
  ecke(z, p, n, c, a, e = 0) { z.push(p[0], p[1], p[2], n[0], n[1], n[2], c[0], c[1], c[2], a, -e, 0); } // e: Eigenleuchten 0…1
  // Fläche z = f(x, y); t(z, x, y) liefert 0…1 für den Farbverlauf
  flaeche({ x, y, nx, ny, f, h, t, v = 'flut', netz, a = 1, kraft = .36 }) {
    const W = nx + 1, d = new Float32Array(W * (ny + 1) * 12), dx = (x[1] - x[0]) / nx, dy = (y[1] - y[0]) / ny, Z = h ?? new Float32Array(W * (ny + 1)), V = VERLAUF[v]; if (!h) for (let j = 0, q = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) Z[q++] = f(x[0] + i * dx, y[0] + j * dy);
    for (let j = 0, q = 0, o = 0; j <= ny; j++) for (let i = 0; i <= nx; i++, q++, o += 12) {
      const l = i ? q - 1 : q, r = i < nx ? q + 1 : q, u = j ? q - W : q, w = j < ny ? q + W : q, gx = (Z[r] - Z[l]) / ((r - l) * dx), gy = (Z[w] - Z[u]) / ((w - u) / W * dy), n = Math.sqrt(gx * gx + gy * gy + 1), X = x[0] + i * dx, Y = y[0] + j * dy, c = 3 * Math.round(255 * klemm(t(Z[q], X, Y), 0, 1));
      d[o] = X; d[o + 1] = Y; d[o + 2] = Z[q]; d[o + 3] = -gx / n; d[o + 4] = -gy / n; d[o + 5] = 1 / n; d[o + 6] = V[c]; d[o + 7] = V[c + 1]; d[o + 8] = V[c + 2]; d[o + 9] = a; d[o + 10] = i / nx; d[o + 11] = j / ny;
    }
    this.fl.push({ d, nx, ny, netz: netz ?? [Math.round(nx / 3), Math.round(ny / 3)], kraft, a });
  }
  vieleck(p, c, a = 1, n, e) { const z = a < 1 ? this.glas : this.voll; n ??= einheit3(kreuz3(plus3(p[1], p[0], -1), plus3(p[2], p[0], -1))); if (n[0] * this.bl[0] + n[1] * this.bl[1] + n[2] * this.bl[2] > 0) n = n.map(v => -v); c = f3(c); for (let i = 1; i + 1 < p.length; i++) for (const q of [p[0], p[i], p[i + 1]]) this.ecke(z, q, n, c, a, e); }
  // Quader um die Mitte m mit den Kantenlängen k; w: Drehung um die y-Achse, wz: um die z-Achse
  quader(m, k, c, { a = 1, w = 0, wz = 0, rand } = {}) {
    const cw = Math.cos(w), sw = Math.sin(w), cz = Math.cos(wz), sz = Math.sin(wz), E = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(([x, y, z]) => { [x, z] = [x * cw + z * sw, z * cw - x * sw]; return [x * cz - y * sz, x * sz + y * cz, z]; }), P = (i, j, l) => plus3(plus3(plus3(m, E[0], i * k[0] / 2), E[1], j * k[1] / 2), E[2], l * k[2] / 2);
    for (const s of [-1, 1]) { this.vieleck([P(s, -1, -1), P(s, 1, -1), P(s, 1, 1), P(s, -1, 1)], c, a, E[0].map(v => v * s)); this.vieleck([P(-1, s, -1), P(1, s, -1), P(1, s, 1), P(-1, s, 1)], c, a, E[1].map(v => v * s)); this.vieleck([P(-1, -1, s), P(1, -1, s), P(1, 1, s), P(-1, 1, s)], c, a, E[2].map(v => v * s)); }
    if (rand) for (const s of [-1, 1]) { this.linie([P(-1, -1, s), P(1, -1, s), P(1, 1, s), P(-1, 1, s), P(-1, -1, s)], rand); for (const q of [-1, 1]) this.linie([P(s, q, -1), P(s, q, 1)], rand); }
  }
  // Kleine Kugeln werden als Punkte mit Kugelschattierung gezeichnet, große als Netz
  kugel(p, r, c, { a = 1, glanz, netz, e = glanz ? .75 : 0 } = {}) {
    if (glanz) this.glanz(p, r * (glanz === true ? 3 : glanz), c, .5); if (r < .24 && !netz) { this.ku.push(...p, 2 * r, 0, 0, ...f3(c), a, -e, 0); return; }
    const z = a < 1 ? this.glas : this.voll, U = 36, V = 20, F = f3(c), q = (i, j) => { const u = i / U * TAU, v = j / V * Math.PI, s = Math.sin(v); return [s * Math.cos(u), s * Math.sin(u), Math.cos(v)]; };
    for (let j = 0; j < V; j++) for (let i = 0; i < U; i++) { const A = q(i, j), B = q(i + 1, j), C = q(i + 1, j + 1), D = q(i, j + 1); for (const n of [A, B, C, A, C, D]) this.ecke(z, plus3(p, n, r), n, F, a, e); }
    if (netz) { const o = { w: 1, c: netz.c ?? '#d9f3ee', a: netz.a ?? .34 }, R = r * 1.004, w = netz.w ?? 0; for (let i = 0; i < 12; i++) this.linie(Array.from({ length: 33 }, (_, j) => { const v = j / 32 * Math.PI, u = w + i / 12 * TAU; return plus3(p, [Math.sin(v) * Math.cos(u), Math.sin(v) * Math.sin(u), Math.cos(v)], R); }), o); for (let j = 1; j < 6; j++) this.linie(Array.from({ length: 49 }, (_, i) => { const v = j / 6 * Math.PI, u = i / 48 * TAU; return plus3(p, [Math.sin(v) * Math.cos(u), Math.sin(v) * Math.sin(u), Math.cos(v)], R); }), o); }
  }
  punkte(l, r, c, a = 1) { const F = f3(c); for (const p of l) this.ku.push(p[0], p[1], p[2], 2 * r, 0, 0, F[0], F[1], F[2], a, 0, 0); }
  glanz(p, r, c, a = .6) { this.glut.push(...p, 2 * r, 0, 0, ...f3(c), a, 0, 0); }
  // Linie mit fester Breite in Bildpunkten; leucht: zusätzlicher Lichtsaum
  linie(P, { c = this.g.ink, w = 1.6, a = 1, dash, leucht, saum } = {}) {
    const F = f3(c), g = this.g, B = w * Math.max(.8, Math.min(1.15, 1 / g.k)) + .8, band = (A, Q, b, al, z, s) => {
      const n = this.D * .13; if (A[3] < n || Q[3] < n) return; let dx = (Q[0] / Q[3] - A[0] / A[3]) * g.w, dy = (Q[1] / Q[3] - A[1] / A[3]) * g.h; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l; const ox = -dy * b / g.w, oy = dx * b / g.h, k = s ? 0 : -.0006, e = (p, q) => { const f = Array.isArray(al) ? al[p === A ? 0 : 1] : al; z.push(p[0] / p[3] + ox * q, p[1] / p[3] + oy * q, p[2] / p[3] + k, p[3], 0, 0, F[0], F[1], F[2], f, q, s ? 1 : 0); };
      e(A, -1); e(Q, -1); e(Q, 1); e(A, -1); e(Q, 1); e(A, 1);
    };
    if (dash) { const N = []; let rest = dash[0], an = 1; for (let i = 1; i < P.length; i++) { let A = P[i - 1]; const E = P[i]; let l = Math.hypot(E[0] - A[0], E[1] - A[1], E[2] - A[2]); while (l > 1e-9) { const q = Math.min(l, rest), T = plus3(A, [(E[0] - A[0]) / l, (E[1] - A[1]) / l, (E[2] - A[2]) / l], q); if (an) N.push([A, T]); A = T; l -= q; rest -= q; if (rest < 1e-9) { an = 1 - an; rest = dash[an ? 0 : 1]; } } } for (const [A, Q] of N) band(this.clip(A), this.clip(Q), B, a, this.lin); return; }
    let v = this.clip(P[0]); for (let i = 1; i < P.length; i++) { const q = this.clip(P[i]), al = saum ? [a * saum(P[i - 1], i - 1), a * saum(P[i], i)] : a; band(v, q, B, al, this.lin); if (leucht) band(v, q, B * 5 + 4, Array.isArray(al) ? al.map(x => x * .3) : a * .3, this.gl0, 1); v = q; }
  }
  // Rohr entlang eines Linienzugs, zum Beispiel ein Draht
  rohr(P, r, c, { a = 1, n = 10, zu, e } = {}) {
    const z = a < 1 ? this.glas : this.voll, F = f3(c), N = P.length, R = []; let u = null; for (let i = 0; i < N; i++) { const t = einheit3(plus3(P[zu ? (i + 1) % N : Math.min(N - 1, i + 1)], P[zu ? (i + N - 1) % N : Math.max(0, i - 1)], -1)); if (!u) u = einheit3(kreuz3(t, Math.abs(t[2]) < .9 ? [0, 0, 1] : [1, 0, 0])); else { const s = u[0] * t[0] + u[1] * t[1] + u[2] * t[2]; u = einheit3(plus3(u, t, -s)); } const w = kreuz3(t, u); R.push(Array.from({ length: n + 1 }, (_, k) => { const b = k / n * TAU, m = [0, 1, 2].map(q => u[q] * Math.cos(b) + w[q] * Math.sin(b)); return [plus3(P[i], m, typeof r === 'function' ? r(i) : r), m]; })); }
    for (let i = 0; i < (zu ? N : N - 1); i++) { const A = R[i], B = R[(i + 1) % N]; for (let k = 0; k < n; k++) for (const [p, m] of [A[k], B[k], B[k + 1], A[k], B[k + 1], A[k + 1]]) this.ecke(z, p, m, F, a, e); }
  }
  pfeil(p, d, { c = this.g.ink, r = .035, l, a = 1, leucht } = {}) {
    const L = Math.hypot(...d); if (L < .04) return; const u = einheit3(d), k = Math.min(L * .55, r * 7), q = plus3(p, u, L - k), spitze = plus3(p, d); if (L > k * 1.02) this.rohr([p, q], r, c, { a, n: 8, e: .7 }); this.rohr([q, plus3(p, u, L - k * .02)], i => i ? .001 : r * 2.7, c, { a, n: 14, e: .7 });
    this.vieleck(Array.from({ length: 14 }, (_, i) => { const s = Math.abs(u[2]) < .9 ? einheit3(kreuz3(u, [0, 0, 1])) : [1, 0, 0], t = kreuz3(u, s), b = i / 14 * TAU; return plus3(plus3(q, s, Math.cos(b) * r * 2.7), t, Math.sin(b) * r * 2.7); }), c, a, u.map(v => -v), .4); if (leucht) this.glanz(spitze, r * 7, c, .35); if (l) this.formel(l, plus3(spitze, u, .2));
  }
  scheibe(m, n, r, c, a = 1, rand) { n = einheit3(n); const s = einheit3(kreuz3(n, Math.abs(n[2]) < .9 ? [0, 0, 1] : [1, 0, 0])), t = kreuz3(n, s), P = Array.from({ length: 48 }, (_, i) => plus3(plus3(m, s, r * Math.cos(i / 48 * TAU)), t, r * Math.sin(i / 48 * TAU))); this.vieleck(P, c, a, n); if (rand) this.linie([...P, P[0]], rand); }
  kreis(m, n, r, o, N = 96) { n = einheit3(n); const s = einheit3(kreuz3(n, Math.abs(n[2]) < .9 ? [0, 0, 1] : [1, 0, 0])), t = kreuz3(n, s); this.linie(Array.from({ length: N + 1 }, (_, i) => plus3(plus3(m, s, r * Math.cos(i / N * TAU)), t, r * Math.sin(i / N * TAU))), o); }
  // Gitterboden, der nach außen verschwindet
  boden(z = 0, R = 4, st = .5, { c = '#3f9c98', a = .55, x = 0, y = 0 } = {}) { const n = Math.round(R / st), s = q => { const d = Math.hypot(q[0] - x, q[1] - y) / R; return Math.max(0, 1 - d * d); }; for (let i = -n; i <= n; i++) for (const w of [0, 1]) this.linie(Array.from({ length: 17 }, (_, j) => { const u = -R + j / 8 * R, v = i * st; return w ? [x + v, y + u, z] : [x + u, y + v, z]; }), { c, w: .7, a: i % 4 ? a * .55 : a, saum: s }); }
  sterne(n = 170) { const g = this.g; for (let i = 0; i < n; i++) { const u = (i * .61803399) % 1 * 2 - 1, f = i * 2.39996 * 1.7, q = Math.sqrt(1 - u * u), p = plus3(this.auge, [q * Math.cos(f), q * Math.sin(f), u], this.D * 5), o = this.ort(p); if (o[2] > 0 && o[0] > 0 && o[0] < g.w && o[1] > 0 && o[1] < g.h) this.ku.push(...p, .016 * this.D * (.5 + (i * 7 % 10) / 14), 0, 0, .8, .88, 1, .35 + (i * 13 % 10) / 22, 0, 0); } }
  text(t, p, o = {}) { this.schrift.push(['text', t, p, o]); }
  formel(t, p) { this.schrift.push(['formel', t, p]); }
  // Kleines dunkles Schild wie auf einem Messgerät
  marke(t, p, dy = -20) { this.schrift.push(['marke', t, p, dy]); }
  achse(a, b, t, o = {}) { this.pfeil(a, plus3(b, a, -1), { c: o.c ?? '#e8f0ff', r: .011, a: 1 }); if (t) this.text(t, plus3(b, einheit3(plus3(b, a, -1)), .16), { s: 14, c: this.g.matt, ...o }); }
  zeige() {
    const g = this.g, gl = GL3.gl(), c = GL3.bild(), T = g.c.getTransform(), w = Math.max(1, Math.round(g.w * T.a)), h = Math.max(1, Math.round(g.h * T.d)), u = GL3.u(); if (!gl) return; if (c.width < w || c.height < h) { c.width = Math.max(c.width, w); c.height = Math.max(c.height, h); }
    gl.viewport(0, 0, w, h); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, w, h); const [r, m, b] = f3(g.bg); gl.clearColor(r, m, b, 1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.bindBuffer(gl.ARRAY_BUFFER, GL3.puffer());
    gl.uniformMatrix4fv(u.M, false, this.M); gl.uniform3fv(u.auge, this.auge); gl.uniform3fv(u.blick, this.bl); gl.uniform3fv(u.licht, this.licht); gl.uniform3fv(u.rx, this.rx); gl.uniform3fv(u.ry, this.ry); gl.uniform1f(u.umgeb, this.umgeb); gl.uniform1f(u.px, this.zoom * this.D * w / g.w); gl.uniform4f(u.netz, 0, 0, 0, 0);
    const mal = (d, art, was) => { if (!d.length) return; gl.uniform1f(u.art, art); gl.bufferData(gl.ARRAY_BUFFER, d.zahlen?.() ?? d, gl.DYNAMIC_DRAW); gl.drawArrays(was, 0, d.length / 12); }, netz = f => { const i = GL3.gitter(f.nx, f.ny); gl.uniform1f(u.art, 0); gl.uniform4f(u.netz, f.netz[0], f.netz[1], f.kraft, 0); gl.bufferData(gl.ARRAY_BUFFER, f.d, gl.DYNAMIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, i.b); gl.drawElements(gl.TRIANGLES, i.n, gl.UNSIGNED_INT, 0); gl.uniform4f(u.netz, 0, 0, 0, 0); };
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE); mal(this.voll, 0, gl.TRIANGLES); for (const f of this.fl) if (f.a >= 1) netz(f); mal(this.ku, 1, gl.POINTS); mal(this.lin, 3, gl.TRIANGLES);
    gl.depthMask(false); for (const f of this.fl) if (f.a < 1) netz(f); mal(this.sortiert(), 0, gl.TRIANGLES); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE); mal(this.gl0, 3, gl.TRIANGLES); mal(this.glut, 2, gl.POINTS); gl.depthMask(true);
    g.c.drawImage(c, 0, c.height - h, w, h, 0, 0, g.w, g.h);
    if (!g.stumm) for (const q of this.griffe) { const [x, y] = this.ort(q.p); g.kreis(x, y, 13 / Math.min(1, g.k), { w: 1.2, c: '#ffffff', a: .6 }); }
    for (const [art, t, p, o] of this.schrift) { const [x, y, q] = p.length === 3 ? this.ort(p) : [p[0] + (g.w - 640) / 2, p[1] > 200 ? p[1] + g.h - 400 : p[1], 1]; if (q <= 0) continue; if (art === 'formel') g.formel(t, x, y); else if (art === 'text') g.text(t, x + (o.dx ?? 0), y + (o.dy ?? 0), { s: 15, ...o }); else if (!g.stumm) { g.c.font = `600 ${Math.max(13, 12 / g.k)}px ${SANS}`; const b = g.c.measureText(t).width + 14, H = Math.max(21, 19 / g.k), Y = y + o; g.kasten(x - b / 2, Y - H / 2, b, H, { f: '#10182a', fa: .92, w: 1, c: '#6f86ad', r: 5 }); g.text(t, x, Y + .5, { s: 13, b: 600, halo: false }); } }
  }
  // Durchsichtige Dreiecke von hinten nach vorn
  sortiert() { const d = this.glas.zahlen(), n = d.length / 36; if (n < 2) return d; const b = this.bl, o = Array.from({ length: n }, (_, i) => { let t = 0; for (let k = 0; k < 3; k++) { const q = i * 36 + k * 12; t += d[q] * b[0] + d[q + 1] * b[1] + d[q + 2] * b[2]; } return [t, i]; }).sort((p, q) => q[0] - p[0]), e = new Float32Array(d.length); o.forEach(([, i], j) => { for (let k = 0; k < 36; k++) e[j * 36 + k] = d[i * 36 + k]; }); return e; }
}
// Eine räumliche Ansicht zeichnen: Kamera aus den Vorgaben der Szene und der Drehung durch den Leser
function raumBild(g, v, s, P, d = {}) { const k = v.raum.k, r = new Raum(g, { ...k, a: k.a + (d.a ?? 0), e: klemm(k.e + (d.e ?? 0), -12, 89.9), m: k.m * (d.zoom ?? 1) }); v.raum.bild.call(v, r, g, s, P); r.zeige(); if (!g.stumm) r.danach?.(); return r; }
const RAUM = (id, k, h, bild) => { const v = VERSUCHE.find(v => v.id === id); v.raum = { k: { a: -28, e: 26, m: 90, ...k }, h, bild }; };
