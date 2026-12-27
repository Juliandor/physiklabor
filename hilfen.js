// Gemeinsame Helfer: Zahlenformat, Farben, Zeichnen, Integration.
const VERSUCHE = [];
const RAD = Math.PI / 180, TAU = 2 * Math.PI;
const klemm = (v, a, b) => Math.min(b, Math.max(a, v));

// ---------- Zahlen ----------
const NF = {};
const nf = (v, d) => (NF[d] ??= new Intl.NumberFormat('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d })).format(v);
const HOCH = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
function z(v, d) {
  if (typeof v === 'string') return v;
  if (v == null || Number.isNaN(v)) return '–';
  if (!isFinite(v)) return '∞';
  const a = Math.abs(v);
  if (d == null && a < 1e-9 && a < Number.EPSILON) return '0';
  if (d == null) {
    if (a && (a >= 1e6 || a < 1e-3)) {
      const e = Math.floor(Math.log10(a));
      return nf(v / 10 ** e, 2).replace('-', '−') + '·10' + String(e).replace(/./g, c => HOCH[c]);
    }
    d = a >= 100 ? 0 : a >= 10 ? 1 : a >= 1 ? 2 : 3;
  }
  let r = nf(v, d);
  if (/^-[0,.]+$/.test(r)) r = r.slice(1);
  return r.replace('-', '−');
}

// ---------- Farben ----------
const rgb = h => h.length < 7 ? [1, 2, 3].map(i => parseInt(h[i] + h[i], 16)) : [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hex = c => '#' + c.map(v => Math.round(klemm(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const misch = (a, b, t) => hex(rgb(a).map((v, i) => v + (rgb(b)[i] - v) * t));

// Näherung der sichtbaren Farbe einer Wellenlänge (nach D. Bruton); null außerhalb 380–780 nm
function lichtfarbe(l) {
  let r = 0, g = 0, b = 0;
  if (l < 380 || l > 780) return null;
  if (l < 440) { r = (440 - l) / 60; b = 1; }
  else if (l < 490) { g = (l - 440) / 50; b = 1; }
  else if (l < 510) { g = 1; b = (510 - l) / 20; }
  else if (l < 580) { r = (l - 510) / 70; g = 1; }
  else if (l < 645) { r = 1; g = (645 - l) / 65; }
  else r = 1;
  const f = l < 420 ? .3 + .7 * (l - 380) / 40 : l > 700 ? .3 + .7 * (780 - l) / 80 : 1;
  return [r, g, b].map(v => 255 * (v * f) ** .8);
}

// ---------- Integration ----------
function rk4(y, f, h) {
  const n = y.length, add = (a, k, s) => { const o = new Array(n); for (let i = 0; i < n; i++) o[i] = a[i] + k[i] * s; return o; };
  const a = f(y), b = f(add(y, a, h / 2)), c = f(add(y, b, h / 2)), d = f(add(y, c, h)), o = new Array(n);
  for (let i = 0; i < n; i++) o[i] = y[i] + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i]);
  return o;
}
// teilt dt in Schritte von höchstens h
function teil(dt, h, fn) { const n = Math.max(1, Math.ceil(dt / h)); for (let i = 0; i < n; i++) if (fn(dt / n) === false) return; }

// ---------- Achsen ----------
function schritt(spanne, n) {
  const r = spanne / n, p = 10 ** Math.floor(Math.log10(r)), m = r / p;
  return (m > 5 ? 10 : m > 2 ? 5 : m > 1 ? 2 : 1) * p;
}
const stellen = st => Math.max(0, -Math.floor(Math.log10(st) + 1e-9));

// ---------- Zeichenhilfe ----------
const SANS = 'Archivo, "Helvetica Neue", Arial, sans-serif', SERIF = 'KaTeX_Main, "Times New Roman", serif', KURSIV = 'KaTeX_Math, "Times New Roman", serif';
// Strichstärken wie in technischen Zeichnungen: fein bei Linien, unverändert bei Flächen
const feinw = w => w <= 4 ? .4 + .7 * w : w < 8 ? 3.2 + (w - 4) * 1.2 : w;
class Stift {
  constructor(ctx) { this.c = ctx; }
  // feld = [Breite, Höhe]: feste Zeichenfläche, die passend skaliert wird
  neu(w, h, T, feld) {
    const c = this.c; Object.assign(this, T, { w, h, k: 1, ox: 0, oy: 0 }); c.clearRect(0, 0, w, h); c.lineCap = c.lineJoin = 'round';
    if (feld) { this.k = Math.min(w / feld[0], h / feld[1]); this.ox = (w - feld[0] * this.k) / 2; this.oy = (h - feld[1] * this.k) / 2; [this.w, this.h] = feld; c.save(); c.translate(this.ox, this.oy); c.scale(this.k, this.k); this.offen = 1; }
  }
  fertig() { if (this.offen) { this.c.restore(); this.offen = 0; } }
  strich(o) {
    const c = this.c, w = feinw(o.w ?? 2) * (this.dunkel ? .86 : 1), f = o.c ?? this.ink; c.strokeStyle = this.dunkel && f === this.ink && w > 4.6 ? this.balken : f; c.setLineDash(o.dash ?? []);
    // farbige Linien leuchten auf dunklem Grund
    if (this.leucht?.has(f) && !o.dash && w > 1.1) { c.lineWidth = w + Math.min(7, w * 2.4); c.globalAlpha = (o.a ?? 1) * .17; c.stroke(); }
    c.lineWidth = w; c.globalAlpha = o.a ?? 1; c.stroke(); c.globalAlpha = 1; c.setLineDash([]);
  }
  // Verlauf für eine beleuchtete Kugel, Licht von links oben
  kugel(x, y, r, f) { const v = this.c.createRadialGradient(x - r * .38, y - r * .42, r * .06, x, y, r * 1.04); v.addColorStop(0, misch(f, '#ffffff', .72)); v.addColorStop(.34, f); v.addColorStop(1, misch(f, this.tief, .62)); return v; }
  // schwarze Körper erscheinen als Stahl
  stoff(o, gross) { return o.f === this.ink && gross && o.fa == null ? { ...o, f: this.stahl ?? o.f } : o; }
  // Boden: helle Fläche mit Kante und Schraffur
  grund(x, y, w, h) {
    const c = this.c; if (this.dunkel) {
      const v = c.createLinearGradient(0, y, 0, y + h); v.addColorStop(0, '#12333c'); v.addColorStop(1, this.bg); c.save(); c.beginPath(); c.rect(x, y, w, h); c.fillStyle = v; c.fill(); c.clip(); c.lineWidth = .8; c.strokeStyle = this.netz; const m = x + w / 2;
      for (let q = -14; q <= 14; q++) { c.globalAlpha = .5; c.beginPath(); c.moveTo(m + q * w / 17, y); c.lineTo(m + q * w / 17 * (1 + h / 62), y + h); c.stroke(); } for (let q = 5, d = 5; q < h; d *= 1.32, q += d) { c.globalAlpha = .5; c.beginPath(); c.moveTo(x, y + q); c.lineTo(x + w, y + q); c.stroke(); } c.globalAlpha = 1; c.restore(); this.linie(x, y, x + w, y, { w: 2, c: '#cfeeea' }); return;
    } c.save(); c.beginPath(); c.rect(x, y, w, h); this.flaeche(this.erde); c.clip(); for (let q = x - h; q < x + w; q += 9) this.linie(q, y + h, q + h, y, { w: .5, c: this.grau }); c.restore(); this.linie(x, y, x + w, y, { w: 2.2 }); }
  flaeche(f, a = 1) { const c = this.c; c.fillStyle = f; c.globalAlpha = a; c.fill(); c.globalAlpha = 1; }
  linie(x1, y1, x2, y2, o = {}) { const c = this.c; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); this.strich(o); }
  pfad(p, o = {}) {
    if (p.length < 2) return; const c = this.c; c.beginPath(); let neu = true;
    for (const q of p) { if (!q || !isFinite(q[1])) { neu = true; continue; } neu ? c.moveTo(q[0], q[1]) : c.lineTo(q[0], q[1]); neu = false; }
    if (o.zu) c.closePath(); if (o.f) this.flaeche(o.f, o.fa); if (o.w !== 0) this.strich(o);
  }
  // Flache Scheibe; größere Körper bekommen wie auf gedruckten Tafeln eine schwarze Kontur
  kreis(x, y, r, o = {}) { const c = this.c; o = this.stoff(o, r > 5); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU);
    if (this.dunkel && o.f && o.fa == null && r > 2.4 && !o.eben && o.f !== this.bg && o.f !== this.hi && o.f[0] === '#') {
      if (r < 11 && this.leucht.has(o.f)) { c.beginPath(); c.arc(x, y, r * 1.9, 0, TAU); this.flaeche(o.f, .2); c.beginPath(); c.arc(x, y, r, 0, TAU); } this.flaeche(this.kugel(x, y, r, o.f)); if (o.w && o.c && o.c !== this.ink) this.strich(o); return;
    }
    if (o.f) this.flaeche(o.f, o.fa); if (o.w) this.strich(o); else if (o.f && r >= 5.5 && o.fa == null && o.w == null && o.f !== this.bg) this.strich({ w: 1.2 }); }
  bogen(x, y, r, a, b, o = {}) { const c = this.c; c.beginPath(); c.arc(x, y, r, Math.min(a, b), Math.max(a, b)); this.strich(o); }
  kasten(x, y, w, h, o = {}) { const c = this.c; if (o.f === this.ink && o.fa == null && w >= this.w - 1) return h > 14 ? this.grund(x, y, w, h) : this.linie(x, y, x + w, y, { w: 2.2 }); o = this.stoff(o, 1); c.beginPath(); o.r ? c.roundRect(x, y, w, h, o.r) : c.rect(x, y, w, h); if (o.f) this.flaeche(this.dunkel && o.fa == null && o.f[0] === '#' && o.f !== this.bg && h > 5 && w > 5 ? this.koerper(x, y, w, h, o.f) : o.f, o.fa); if (o.w) this.strich(o); }
  koerper(x, y, w, h, f) { const v = this.c.createLinearGradient(x, y, x + Math.min(w, h) * .3, y + h); v.addColorStop(0, misch(f, '#ffffff', .2)); v.addColorStop(.45, f); v.addColorStop(1, misch(f, this.tief, .42)); return v; }
  text(t, x, y, o = {}) {
    if (this.stumm) return; t = String(t);
    const c = this.c; c.font = `${o.it ? 'italic ' : ''}${o.b >= 600 ? 600 : 400} ${Math.max(o.s ?? 14, 12 / this.k)}px ${o.serif ? (o.it ? KURSIV : SERIF) : SANS}`; if (o.serif) c.font = c.font.replace('600', '400');
    c.textAlign = o.al ?? 'center'; c.textBaseline = o.bl ?? 'middle';
    if (o.rand ?? (this.offen && x >= 0 && x <= this.w)) { const b = c.measureText(t).width; const l = o.al === 'left' ? 0 : o.al === 'right' ? b : b / 2; if (b < this.w - 16) x = klemm(x, l + 8, this.w - (b - l) - 8); if (this.offen && y > 0 && y < this.h) y = klemm(y, 9 / this.k, this.h - 8 / this.k); }
    if (o.halo !== false) { c.lineWidth = 4; c.strokeStyle = o.halo ?? this.bg; c.strokeText(t, x, y); }
    c.fillStyle = o.c ?? this.ink; c.fillText(t, x, y);
  }
  pfeil(x, y, dx, dy, o = {}) {
    const l = Math.hypot(dx, dy); if (l < 3) return; const u = dx / l, v = dy / l, k = Math.min(o.k ?? 11, l * .7), c = this.c;
    this.linie(x, y, x + dx - u * k * .8, y + dy - v * k * .8, { w: o.w ?? 3, c: o.c, a: o.a, dash: o.dash });
    c.beginPath(); c.moveTo(x + dx, y + dy);
    const L = Math.min(k * 1.2, l * .8), b = k * .38; c.lineTo(x + dx - u * L - v * b, y + dy - v * L + u * b); c.lineTo(x + dx - u * L * .74, y + dy - v * L * .74); c.lineTo(x + dx - u * L + v * b, y + dy - v * L - u * b);
    c.closePath(); this.flaeche(o.c ?? this.ink, o.a);
    if (o.l && l > 14) this.formel(o.l, x + dx + u * 17, y + dy + v * 15, o.halo);
  }
  // Formelzeichen mit Index, z. B. "F_G"
  formel(t, x, y, halo) {
    if (this.stumm) return; const [a, b] = t.split('_'), c = this.c; const g = Math.max(19, 13 / this.k), kl = Math.max(13.5, 10.5 / this.k); c.font = `italic 400 ${g}px ${KURSIV}`; const wa = c.measureText(a).width; c.font = `400 ${kl}px ${SERIF}`; const wb = b ? c.measureText(b).width + 1 : 0;
    const l = klemm(x - (wa + wb) / 2, 6, this.w - wa - wb - 6); y = klemm(y, 12, this.h - 10);
    if (b) this.text(b, l + wa + 1, y + 6, { s: kl, serif: 1, al: 'left', rand: 0, halo }); this.text(a, l, y, { s: g, rand: 0, serif: 1, it: 1, al: 'left', halo: b ? false : halo });
  }
  // Ladungen oder Punkte, die auf einem Linienzug wandern; ph in Bildpunkten
  perlen(p, ph, D, o = {}) {
    let l = 0; for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i]; if (!a || !b) continue; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let q = (((ph - l) % D) + D) % D; q < L; q += D) { const x = a[0] + (b[0] - a[0]) * q / L, y = a[1] + (b[1] - a[1]) * q / L; this.kreis(x, y, o.r ?? 5, { f: o.f ?? this.blau }); if (o.t) this.text(o.t, x, y, { halo: false, c: this.auf, s: 11, b: 700 }); } l += L; }
  }
  // Stabmagnet, Nordpol zeigt in Richtung a
  magnet(x, y, w, h, a = 0) {
    const c = this.c; c.save(); c.translate(x, y); c.rotate(a); this.kasten(0, -h / 2, w / 2, h, { f: this.rot }); this.kasten(-w / 2, -h / 2, w / 2, h, { f: this.gruen });
    for (const [t, q] of [['N', 1], ['S', -1]]) { c.save(); c.translate(q * (w / 2 - Math.min(h, w / 2) * .5), 0); c.rotate(-a); this.text(t, 0, 0, { halo: false, rand: 0, c: this.auf, b: 700, s: Math.min(20, h * .7) }); c.restore(); } c.restore();
  }
  nadel(x, y, a, l) { const u = Math.cos(a) * l, v = Math.sin(a) * l; this.linie(x, y, x - u, y - v, { w: Math.max(2, l * .22), c: this.gruen }); this.linie(x, y, x + u, y + v, { w: Math.max(2, l * .22), c: this.rot }); }
  feder(x1, y1, x2, y2, n = 12, b = 10, o = {}) {
    const L = Math.hypot(x2 - x1, y2 - y1) || 1, u = (x2 - x1) / L, v = (y2 - y1) / L, e = Math.min(10, L * .1), p = [[x1, y1], [x1 + u * e, y1 + v * e]];
    // Schraubenfeder in leichter Schrägansicht
    const N = Math.min(n * 14, 260), q0 = L - 2 * e, t = Math.min(b * .38, q0 / n * .7); for (let i = 0; i <= N; i++) { const w = i / N * n * TAU, q = e + (q0 - t) * i / N + t * (1 - Math.cos(w)) / 2, k = -b * Math.sin(w); p.push([x1 + u * q - v * k, y1 + v * q + u * k]); } p.push([x2 - u * e, y2 - v * e], [x2, y2]); this.pfad(p, { w: 2, ...o });
  }
  lampe(x, y, r, hell = 0) { hell = klemm(hell, 0, 1); if (hell > .01) { const c = this.c, R = r * 2.9, v = c.createRadialGradient(x, y, r * .5, x, y, R); v.addColorStop(0, this.schein); v.addColorStop(.35, misch(this.schein, this.bg, .45)); v.addColorStop(1, this.bg); c.save(); if (this.dunkel) c.globalCompositeOperation = 'lighter'; c.beginPath(); c.arc(x, y, R, 0, TAU); this.flaeche(v, .15 + .6 * hell); c.restore(); } this.kreis(x, y, r, { f: hell > .01 ? misch(this.bg, this.schein, .15 + .85 * hell) : this.bg, w: 2.2, c: this.ink, eben: 1 }); const q = r * .7; this.linie(x - q, y - q, x + q, y + q, { w: 2 }); this.linie(x + q, y - q, x - q, y + q, { w: 2 }); }
  messer(x, y, t, wert, o = {}) { this.kreis(x, y, 17, { f: this.bg, w: 2.5 }); this.text(t, x, y + 1, { b: 700, s: 16, halo: false }); if (wert) this.text(wert, x + (o.dx ?? 0), y + (o.dy ?? 30), { s: 15, b: 700, al: o.al }); }
  bauteil(x, y, w, h, t, o = {}) { this.kasten(x - w / 2, y - h / 2, w, h, { f: o.f ?? this.bg, w: 2.5 }); if (t) this.text(t, x + (o.dx ?? 0), y + (o.dy ?? 0), { s: 14, b: 600, halo: o.dx || o.dy ? undefined : false, al: o.al }); }
  // Batterie in senkrechtem Draht, Pluspol oben
  batterie(x, y, t) { this.kasten(x - 8, y - 7, 16, 14, { f: this.bg }); this.linie(x - 22, y - 7, x + 22, y - 7, { w: 3, c: this.rot }); this.linie(x - 11, y + 7, x + 11, y + 7, { w: 7, c: this.blau }); if (t) this.text(t, x - 30, y, { al: 'right', b: 700, s: 15 }); }
  // Wellenzug eines Photons mit Pfeilspitze
  photon(x, y, a, L, lam, o = {}) { const u = Math.cos(a), v = Math.sin(a), p = []; for (let i = 0; i <= 60; i++) { const q = (i / 60 - .5) * L, k = (o.A ?? 7) * Math.sin(q * TAU / lam + (o.ph ?? 0)) * Math.cos(q / L * Math.PI); p.push([x + u * q - v * k, y + v * q + u * k]); } this.pfad(p, { w: o.w ?? 2.5, c: o.c ?? this.ink }); if (o.spitze !== 0) this.pfeil(x + u * L * .5, y + v * L * .5, u * 11, v * 11, { w: 2, k: 10, c: o.c }); }
  // Achsenkreuz; liefert Umrechnung auf Bildpunkte. o.zx, o.zy: Achse mit Teilstrichen und Zahlen, sonst mit Pfeil
  achsen(x, y, w, h, xr, yr, xl, yl, o = {}) {
    const X = v => x + (v - xr[0]) / (xr[1] - xr[0]) * w, Y = v => y + h - (v - yr[0]) / (yr[1] - yr[0]) * h, n = klemm(0, Math.min(...yr), Math.max(...yr)), x0 = X(klemm(0, ...xr)), y0 = Y(n), e = 1 / Math.min(1, this.k * 1.05), m = this.ink, um = yr[1] < yr[0];
    if (o.zx) this.linie(x, y0, x + w, y0, { w: 1.4, c: m }); else this.pfeil(x, y0, w + 7, 0, { w: 1.4, k: 9, c: m }); if (o.zy) this.linie(x0, y, x0, y + h, { w: 1.4, c: m }); else if (!um) this.pfeil(x0, y + h, 0, -h - 7, { w: 1.4, k: 9, c: m }); else this.pfeil(x0, y, 0, h + 7, { w: 1.4, k: 9, c: m });
    if (o.zx && !this.stumm) { const st = schritt(xr[1] - xr[0], Math.max(2, w / 58 / e)), d = stellen(st); for (let v = Math.ceil(xr[0] / st - 1e-9) * st; v <= xr[1] + st * 1e-6; v += st) { this.linie(X(v), y0, X(v), y0 - 5, { w: 1.2, c: m }); if (Math.abs(v) > st * .01 || Math.abs(x0 - x) < 1) this.text(z(v, d), X(v), y0 + 12 * e, { s: 13, c: this.matt }); } }
    if (o.zy && !this.stumm) { const a = Math.min(...yr), b = Math.max(...yr), st = schritt(b - a, Math.max(2, h / 48 / e)), d = stellen(st); for (let v = Math.ceil(a / st - 1e-9) * st; v <= b + st * 1e-6; v += st) { this.linie(x0, Y(v), x0 + 5, Y(v), { w: 1.2, c: m }); if (Math.abs(v) > st * .01 || Math.abs(y0 - y - h) < 1) this.text(z(v, d), x0 - 6, Y(v), { al: 'right', s: 13, c: this.matt }); } }
    if (xl) this.text(xl, x + w, y0 + (o.zx ? 29 : 14) * e, { al: 'right', s: 14 }); if (yl) this.text(yl, o.zy ? x0 : x0 + 9, y - (o.zy ? 13 : 3), { al: o.zy && x > 40 ? 'center' : 'left', s: 14 }); return [X, Y];
  }
  // Atomkern aus Protonen (rot) und Neutronen (grau)
  kern(x, y, Z, N, r = 7) { if (this.k * r < 2.2) r = Math.max(r, 2.2); const A = Z + N, l = []; for (let i = 0; i < A; i++) { const q = r * .95 * Math.sqrt(i + (A < 5 ? .6 : .2)), a = i * 2.39996; l.push([q * Math.cos(a), q * Math.sin(a), Math.floor((i + 1) * Z / A) > Math.floor(i * Z / A)]); } for (const [a, b, p] of l.reverse()) this.kreis(x + a, y + b, r, { f: p ? this.rot : this.grau, w: 1, c: this.ink }); }
  griff(x, y, r = 10) { this.kreis(x, y, r, { f: this.hi, w: 2.5, c: this.kante }); this.kreis(x, y, 2.5, { f: this.kante }); }
  // Erdkugel mit Gradnetz, Drehachse senkrecht
  globus(x, y, R, f = this.wasser) { const c = this.c; this.kreis(x, y, R, { f, eben: 1 }); for (const q of [.34, .7]) { c.beginPath(); c.ellipse(x, y, R * q, R, 0, 0, TAU); this.strich({ w: .8, c: this.matt, a: .7 }); } this.linie(x, y - R, x, y + R, { w: .8, c: this.matt, a: .7 }); for (const b of [-60, -30, 0, 30, 60]) { const u = R * Math.cos(b * RAD), v = R * Math.sin(b * RAD); this.linie(x - u, y + v, x + u, y + v, { w: .8, c: this.matt, a: .7 }); } this.kreis(x, y, R, { w: 2 }); }
  // Lineal als Boden: Band mit Teilung in Einheiten
  boden(y, x0, S, einheit, von, bis) {
    this.grund(0, y, this.w, this.h - y);
    const st = schritt((bis - von), Math.max(3, this.w / 90)), d = stellen(st);
    for (let v = Math.ceil(von / st) * st; v <= bis + 1e-9; v += st) {
      const x = x0 + v * S; if (x < 4 || x > this.w - 4) continue;
      this.linie(x, y, x, y + 7, { w: 1.6 });
      if (x > 16 && x < this.w - 30) this.text(z(v, d) + (Math.abs(v) < 1e-9 ? ' ' + einheit : ''), x, y + 20, { halo: this.erde, s: 14 });
    }
  }
}

const normal = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(TAU * Math.random());
const sanft = (a, b, t) => { const q = klemm((t - a) / (b - a), 0, 1); return q * q * (3 - 2 * q); };
// Höhenlinien einer Funktion f(x, y) im Rechteck, als Strecken (Marching Squares)
function kontur(f, x0, y0, w, h, nx, N) {
  const ny = Math.max(2, Math.round(nx * h / w)), v = [], S = [], X = i => x0 + w * i / nx, Y = j => y0 + h * j / ny; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) v.push(f(X(i), Y(j)));
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = v[j * (nx + 1) + i], b = v[j * (nx + 1) + i + 1], c = v[(j + 1) * (nx + 1) + i + 1], d = v[(j + 1) * (nx + 1) + i], mi = Math.min(a, b, c, d), ma = Math.max(a, b, c, d);
    for (const n of N) { if (n < mi || n > ma) continue; const p = []; if (a < n !== b < n) p.push([X(i + (n - a) / (b - a)), Y(j)]); if (b < n !== c < n) p.push([X(i + 1), Y(j + (n - b) / (c - b))]); if (c < n !== d < n) p.push([X(i + (n - d) / (c - d)), Y(j + 1)]); if (d < n !== a < n) p.push([X(i), Y(j + (n - a) / (d - a))]); for (let k = 0; k + 1 < p.length; k += 2) S.push([p[k], p[k + 1], n]); } }
  return S;
}

// Wellenfeld aus Real- und Imaginärteil als farbiges Bild; eigene Hilfsleinwand
const feldbild = (() => { let c, x, d; return (g, re, im, ph, nx, ny, X, Y, w, h, stark = 1) => { if (!c) { c = document.createElement('canvas'); x = c.getContext('2d'); } if (c.width !== nx || c.height !== ny || !d) { c.width = nx; c.height = ny; d = x.createImageData(nx, ny); } const a = rgb(g.lo), m = rgb(g.wm), t = rgb(g.top), C = Math.cos(ph), S = Math.sin(ph), D = d.data; for (let i = 0; i < nx * ny; i++) { const v = klemm((re[i] * C + im[i] * S) * stark, -1, 1), z = v < 0 ? a : t, q = Math.abs(v); D[4 * i] = m[0] + (z[0] - m[0]) * q; D[4 * i + 1] = m[1] + (z[1] - m[1]) * q; D[4 * i + 2] = m[2] + (z[2] - m[2]) * q; D[4 * i + 3] = 255; } x.putImageData(d, 0, 0); g.c.imageSmoothingEnabled = true; g.c.drawImage(c, X, Y, w, h); }; })();

// ---------- Kurzschreibweise für Regler, Schalter, Auswahl ----------
const R_ = (k, n, s, u, a, b, st, d, x) => ({ k, n, s, u, a, b, st, d, ...x });
const S_ = (k, n, d, x) => ({ k, n, tg: 1, d, live: 1, ...x });
const W_ = (k, n, op, d, x) => ({ k, n, op, d, ...x });
// Formelsatz
const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const wz = a => `<span class="wz">√<span>${a}</span></span>`;
// Animation mit Standardwerten anmelden; gezeichnet wird auf 640 × 400
const V_ = v => VERSUCHE.push({ feld: [640, 400], live: 1, p: [], tips: [], gr: [], f: [], init() {}, step(s, P, dt) { s.t += dt; }, out: () => [], ...v });
