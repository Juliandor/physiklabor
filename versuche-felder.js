// Optik und Elektrizität: Linse, Brechung, Spalt, E-Feld, Fadenstrahlrohr, Kondensator

// ---------- Linse ----------
const linse = P => { const f = P.art ? -P.f : P.f, q = 1 / f - 1 / P.g, b = Math.abs(q) < 1e-6 ? Infinity : 1 / q; return { f, b, B: isFinite(b) ? -P.G * b / P.g : Infinity }; };
VERSUCHE.push({
  id: 'linse', n: 'Linse und Bild', still: 1, live: 1,
  q: 'Wo entsteht das Bild, und wie groß wird es?', zieh: 'Den Gegenstand an der Spitze ziehen. Die Höhe ist gegenüber der Breite überhöht gezeichnet.',
  p: [R_('g', 'Gegenstandsweite', 'g', 'cm', 2, 60, .5, 30), R_('f', 'Brennweite', 'f', 'cm', 4, 30, .5, 12), R_('G', 'Gegenstandsgröße', 'G', 'cm', 1, 10, .5, 6), W_('art', 'Linse', [[0, 'Sammellinse'], [1, 'Zerstreuungslinse']], 0)],
  init() {}, step() {},
  draw(g, s, P) {
    const { f, b, B } = linse(P), S = g.w / 128, V = g.h * .44 / 12, X = g.w / 2, Y = g.h / 2, x = v => X + v * S, y = v => Y - v * V; s.g = [X, Y, S, V];
    g.linie(0, Y, g.w, Y, { w: 1.5 }); const c = g.c, H = g.h * .44; c.beginPath();
    if (!P.art) { c.moveTo(X, Y - H); c.quadraticCurveTo(X + 26, Y, X, Y + H); c.quadraticCurveTo(X - 26, Y, X, Y - H); }
    else { c.moveTo(X - 13, Y - H); c.lineTo(X + 13, Y - H); c.quadraticCurveTo(X - 6, Y, X + 13, Y + H); c.lineTo(X - 13, Y + H); c.quadraticCurveTo(X + 6, Y, X - 13, Y - H); }
    g.flaeche(g.hi, .8); g.strich({ w: 2.5, c: g.kante });
    for (const q of [-1, 1]) { g.kreis(x(q * P.f), Y, 5, { f: g.ink }); g.text(q * f < 0 ? 'F' : 'F′', x(q * P.f), Y + 19, { serif: 1, it: 1, s: 17 }); }
    const t = [x(-P.g), y(P.G)], strahl = (yl, m) => { g.linie(...t, X, y(yl), { w: 2 }); const xe = g.w + 5, r = v => y(yl + m * v); g.linie(X, y(yl), xe, r((xe - X) / S), { w: 2 }); if (b < 0) g.linie(X, y(yl), x(b), r(b), { w: 1.6, dash: [5, 6] }); };
    strahl(P.G, -P.G / f); strahl(0, -P.G / P.g); const yb = P.G - P.G * P.g / (P.g - f) ; if (Math.abs(P.g - f) > .3) { const yl = -P.G * f / (P.g - f); if (Math.abs(yl) < 60) strahl(yl, 0); }
    if (isFinite(b)) { const bx = x(b), by = y(B); if (Math.abs(b) < 64) { g.pfeil(bx, Y, 0, by - Y, { w: 11, k: 18, c: g.kante }); g.pfeil(bx, Y, 0, (by - Y) * .985, { w: 6, k: 14, c: g.hi }); g.text(b > 0 ? 'Bild' : 'virtuelles Bild', bx, klemm(by + (B > 0 ? -16 : 18), 14, g.h - 12), { s: 15, b: 700, rand: 1 }); } else g.text(b > 0 ? 'Das Bild liegt weiter rechts' : 'Das virtuelle Bild liegt weiter links', b > 0 ? g.w - 14 : 14, g.h - 18, { s: 15, b: 700, al: b > 0 ? 'right' : 'left' }); }
    else g.text('Die Strahlen verlassen die Linse parallel', g.w / 2, 20, { s: 17, b: 700 });
    g.linie(t[0], Y, ...t, { w: 6 }); g.griff(...t, 11); s.t0 = t;
  },
  hit: (s, P, x, y) => s.t0 && Math.hypot(x - s.t0[0], y - s.t0[1]) < 34 ? 'o' : null, drag(s, P, x, y, h, set) { const [X, Y, S, V] = s.g; set({ g: (X - x) / S, G: (Y - y) / V }); },
  out(s, P) { const { b, B } = linse(P); return [['Bildweite', 'b', b, 'cm', 1], ['Bildgröße', 'B', Math.abs(B), 'cm', 1], ['Abbildungsmaßstab', 'B/G', Math.abs(B) / P.G, '', 2], ['Das Bild ist', '', !isFinite(b) ? 'im Unendlichen' : b > 0 ? 'reell, umgekehrt' : 'virtuell, aufrecht', ''], ['Brechkraft', 'D', 100 / linse(P).f, 'dpt', 1]]; },
  gr: [{ n: 'Bildweite', u: 'cm', xn: 'Gegenstandsweite', xu: 'cm', kurve(s, P) { const p = [], f = linse(P).f; for (let g = 2; g <= 60; g += .1) { const b = 1 / (1 / f - 1 / g); p.push([g, Math.abs(b) > 100 ? NaN : b]); } const b = linse(P).b; return { x: [0, 60], y: [-100, 100], s: [{ n: 'b', p }], m: Math.abs(b) <= 100 ? [P.g, b, z(b, 1) + ' cm'] : null }; } }],
  f: [['Linsengleichung', `${fr('1', '<i>f</i>')} = ${fr('1', '<i>g</i>')} + ${fr('1', '<i>b</i>')}`], ['Abbildungsmaßstab', `${fr('<i>B</i>', '<i>G</i>')} = ${fr('<i>b</i>', '<i>g</i>')}`], ['Brechkraft', '<i>D</i> = 1 / <i>f</i>, mit <i>f</i> in Metern']],
  m: 'Dünne Linse und achsnahe Strahlen. Gezeichnet sind Parallel-, Mittelpunkt- und Brennpunktstrahl. Eine negative Bildweite heißt: Das Bild liegt auf der Seite des Gegenstands.',
  tips: [['Lupe: näher als die Brennweite', { g: 8, f: 12, G: 3 }], ['Gleich groß bei doppelter Brennweite', { g: 24, f: 12 }], ['Genau im Brennpunkt', { g: 12, f: 12 }], ['Brille gegen Kurzsichtigkeit', { art: 1, f: 20, g: 40 }]]
});

// ---------- Brechung ----------
function brechung(P, a = P.a) {
  const s = P.n1 / P.n2 * Math.sin(a * RAD); if (s > 1) return { b: null, R: 1 };
  const b = Math.asin(s), c = Math.cos(a * RAD), d = Math.cos(b), rs = (P.n1 * c - P.n2 * d) / (P.n1 * c + P.n2 * d), rp = (P.n1 * d - P.n2 * c) / (P.n1 * d + P.n2 * c); return { b: b / RAD, R: (rs * rs + rp * rp) / 2 };
}
VERSUCHE.push({
  id: 'brechung', n: 'Brechung und Totalreflexion', still: 1, live: 1, lebt: 1,
  q: 'Wie knickt Licht ab, wenn es das Material wechselt?', zieh: 'Die Lampe um den Auftreffpunkt ziehen. Je dicker der Strahl, desto mehr Licht. Die Querstriche sind Wellenfronten.',
  p: [R_('a', 'Einfallswinkel', 'α', '°', 0, 89, .5, 50), R_('n1', 'Brechzahl oben', 'n₁', '', 1, 2.5, .01, 1), R_('n2', 'Brechzahl unten', 'n₂', '', 1, 2.5, .01, 1.5)],
  init(s) { s.ph = 0; }, step(s, P, dt) { s.ph = (s.ph + dt * .7) % 1; },
  draw(g, s, P) {
    const X = g.w / 2, Y = g.h / 2, R = Math.min(g.h * .43, g.w * .43), a = P.a * RAD, { b, R: r } = brechung(P), W = 16, far = Math.hypot(g.w, g.h);
    g.kasten(0, 0, g.w, Y, { f: g.blau, fa: (P.n1 - 1) * .3 }); g.kasten(0, Y, g.w, Y, { f: g.blau, fa: (P.n2 - 1) * .3 }); g.linie(0, Y, g.w, Y, { w: 2.5 }); g.linie(X, 8, X, g.h - 8, { w: 1.5, dash: [5, 6] });
    const strahl = (dx, dy, anteil, n, aus) => { if (anteil < .004) return; const w = 2 + W * Math.sqrt(anteil), l = 34 / n; g.linie(X, Y, X + dx * far, Y + dy * far, { w: w + 3, c: g.kante }); g.linie(X, Y, X + dx * far, Y + dy * far, { w, c: g.licht });
      for (let q = (aus ? s.ph : 1 - s.ph) * l; q < far; q += l) { const x = X + dx * q, y = Y + dy * q; if (x < -20 || x > g.w + 20 || y < -20 || y > g.h + 20) break; g.linie(x - dy * w * .5, y + dx * w * .5, x + dy * w * .5, y - dx * w * .5, { w: 2, c: g.kante }); } };
    strahl(Math.sin(a), -Math.cos(a), r, P.n1, 1); if (b != null) strahl(Math.sin(b * RAD), Math.cos(b * RAD), 1 - r, P.n2, 1); strahl(-Math.sin(a), -Math.cos(a), 1, P.n1, 0);
    const q = R * .55; g.bogen(X, Y, q, -Math.PI / 2 - a, -Math.PI / 2, { w: 2 }); g.text(z(P.a, 1) + '°', X - (q + 26) * Math.sin(a / 2) - 8, Y - (q + 20) * Math.cos(a / 2), { s: 17, b: 700 });
    if (b != null) { g.bogen(X, Y, q, Math.PI / 2 - b * RAD, Math.PI / 2, { w: 2 }); g.text(z(b, 1) + '°', X - 12, Y + q, { s: 17, b: 700, al: 'right' }); } else g.text('Totalreflexion', X, Y + g.h * .25, { s: 22, b: 700 });
    const L = s.la = [X - R * Math.sin(a), Y - R * Math.cos(a)]; g.griff(...L, 15); g.text('n₁ = ' + z(P.n1, 2), g.w - 14, 20, { al: 'right', serif: 1, s: 17 }); g.text('n₂ = ' + z(P.n2, 2), g.w - 14, g.h - 18, { al: 'right', serif: 1, s: 17 }); s.g = [X, Y];
  },
  hit: (s, P, x, y) => s.la && Math.hypot(x - s.la[0], y - s.la[1]) < 40 ? 'l' : null, drag(s, P, x, y, h, set) { set({ a: klemm(Math.atan2(s.g[0] - x, s.g[1] - y) / RAD, 0, 89) }); },
  out(s, P) { const { b, R } = brechung(P), t = P.n1 > P.n2; return [['Brechungswinkel', 'β', b ?? 'kein Durchgang', b == null ? '' : '°', 1], ['Reflektiert', '', 100 * R, '%', 1], ['Durchgelassen', '', 100 * (1 - R), '%', 1], ['Totalreflexion ab', 'α_G', t ? Math.asin(P.n2 / P.n1) / RAD : 'nie', t ? '°' : '', 1], ['Brewster-Winkel', 'α_B', Math.atan(P.n2 / P.n1) / RAD, '°', 1], ['Lichtgeschwindigkeit unten', 'c₂', 299792 / P.n2, 'km/s', 0]]; },
  gr: [{ n: 'Reflektierter Anteil', u: '%', xn: 'Einfallswinkel', xu: '°', kurve(s, P) { const p = []; for (let a = 0; a <= 90; a += .25) p.push([a, 100 * brechung(P, a).R]); const r = 100 * brechung(P).R; return { x: [0, 90], y: [0, 100], s: [{ n: 'Anteil', p }], m: [P.a, r, z(r, 1) + ' %'] }; } },
    { n: 'Brechungswinkel', u: '°', xn: 'Einfallswinkel', xu: '°', kurve(s, P) { const p = []; for (let a = 0; a <= 90; a += .25) p.push([a, brechung(P, a).b ?? NaN]); const b = brechung(P).b; return { x: [0, 90], y: [0, 90], s: [{ n: 'β', p }], m: b == null ? null : [P.a, b, z(b, 1) + '°'] }; } }],
  f: [['Snellius', '<i>n</i>₁ sin <i>α</i> = <i>n</i>₂ sin <i>β</i>'], ['Grenzwinkel', 'sin <i>α</i><sub>G</sub> = <i>n</i>₂ / <i>n</i>₁'], ['Licht im Material', '<i>c</i><sub>n</sub> = <i>c</i> / <i>n</i>']],
  m: 'Die Anteile gelten für unpolarisiertes Licht ohne Absorption (Fresnel-Formeln).',
  tips: [['Aus Wasser in Luft, noch knapp hinaus', { n1: 1.33, n2: 1, a: 48 }], ['Glasfaser: Totalreflexion', { n1: 1.48, n2: 1.46, a: 82 }], ['Diamant', { n1: 1, n2: 2.42, a: 60 }], ['Streifendes Licht auf Wasser', { n1: 1, n2: 1.33, a: 85 }]]
});

// ---------- Beugung am Gitter ----------
function spaltI(P, x, nm = P.l) { // x in m auf dem Schirm
  const s = x / Math.hypot(x, P.L), be = Math.PI * P.b * 1e-6 * s / (nm * 1e-9), de = Math.PI * P.d * 1e-6 * s / (nm * 1e-9), e = Math.abs(be) < 1e-9 ? 1 : Math.sin(be) / be, n = Math.sin(de), q = Math.abs(n) < 1e-7 ? 1 : Math.sin(P.N * de) / (P.N * n); return [e * e * q * q, e * e];
}
const SCHIRM = .06;
VERSUCHE.push({
  id: 'spalt', n: 'Doppelspalt und Gitter', still: 1, live: 1,
  q: 'Welches Muster wirft Licht hinter feinen Spalten?', zieh: 'Der Messschieber lässt sich über den Schirm ziehen. Oben das Foto des Schirms, darunter die Helligkeit.',
  p: [R_('N', 'Anzahl der Spalte', 'N', '', 1, 12, 1, 2), R_('l', 'Wellenlänge', 'λ', 'nm', 380, 750, 1, 633), R_('d', 'Spaltabstand', 'd', 'μm', 20, 500, 1, 100), R_('b', 'Spaltbreite', 'b', 'μm', 2, 200, 1, 25), R_('L', 'Abstand zum Schirm', 'L', 'm', .5, 5, .05, 2), S_('w', 'Weißes Licht', 0)],
  zusatz: { x: .0127 }, init() {}, step() {},
  draw(g, s, P) {
    const w = Math.round(g.w), hb = Math.round(g.h * .4), key = [w, P.N, P.l, P.d, P.b, P.L, P.w].join(), xm = i => (i / w - .5) * 2 * SCHIRM;
    if (s.key !== key) {
      s.key = key; s.cv ??= document.createElement('canvas'); s.cv.width = w; s.cv.height = 1; const c = s.cv.getContext('2d'), im = c.createImageData(w, 1), farben = P.w ? Array.from({ length: 24 }, (_, i) => 400 + i * 13) : [P.l]; s.I = [];
      for (let i = 0; i < w; i++) { let r = [0, 0, 0], I = 0; for (const l of farben) { let q = 0; for (let k = 0; k < 6; k++) q += spaltI(P, xm(i + k / 6), l)[0] / 6; I += q / farben.length; const f = lichtfarbe(l); for (let k = 0; k < 3; k++) r[k] += (f[k] / 255) ** 2.2 * q; } s.I.push(I); const n = P.w ? [9, 9.5, 7] : [1, 1, 1]; for (let k = 0; k < 3; k++) im.data[4 * i + k] = 255 * Math.min(1, (r[k] / n[k])) ** (1 / 2.6); im.data[4 * i + 3] = 255; }
      c.putImageData(im, 0, 0);
    }
    g.kasten(0, 0, g.w, hb, { f: '#08070a' }); g.c.imageSmoothingEnabled = true; g.c.drawImage(s.cv, 0, 0, w, 1, 0, 12, g.w, hb - 24);
    const y0 = g.h - 34, H = y0 - hb - 26; g.pfad([[0, y0], ...s.I.map((v, i) => [i * g.w / w, y0 - v * H]), [g.w, y0]], { f: g.blau, fa: .22, zu: 1, w: 2.2, c: g.blau });
    if (P.N > 1 && !P.w) { const p = []; for (let i = 0; i <= w; i += 2) p.push([i, y0 - spaltI(P, xm(i))[1] * H]); g.pfad(p, { w: 2, dash: [4, 5], c: g.ink }); }
    g.boden(y0, g.w / 2, g.w / (SCHIRM * 200), 'cm', -SCHIRM * 100, SCHIRM * 100);
    const x = s.mx = klemm(g.w / 2 + P.zu.x / SCHIRM * g.w / 2, 8, g.w - 8); g.linie(x, 0, x, hb, { w: 1.5, c: '#fff', a: .8 }); g.linie(x, hb, x, y0, { w: 1.5, dash: [3, 4] }); g.griff(x, hb, 13); g.text(z(P.zu.x * 100, 2) + ' cm', x, hb + 28, { b: 700, s: 15, rand: 1 }); s.w = g.w;
  },
  hit: (s, P, x) => Math.abs(x - s.mx) < 30 ? 'x' : null, drag(s, P, x) { P.zu.x = klemm((x / s.w - .5) * 2 * SCHIRM, -SCHIRM, SCHIRM); },
  out(s, P) { const x = P.zu.x, si = x / Math.hypot(x, P.L), D = P.l * 1e-9 * P.L / (P.d * 1e-6); return [['Abstand der Maxima, etwa', 'Δx', P.N > 1 ? D * 100 : null, 'cm', 2], ['Schieber: Winkel', 'α', Math.asin(si) / RAD, '°', 3], ['Schieber: Gangunterschied', 'd·sin α', P.N > 1 ? P.d * si * 1000 / P.l : null, 'λ', 2], ['Schieber: Helligkeit', 'I/I₀', 100 * spaltI(P, x)[0], '%', 1], ['Einzelspalt dunkel ab', '', P.l * 1e-9 < P.b * 1e-6 ? 100 * P.L * Math.tan(Math.asin(P.l * 1e-3 / P.b)) : null, 'cm', 2]]; },
  gr: [{ n: 'Helligkeit nahe der Mitte', u: '%', xn: 'Ort', xu: 'cm', kurve(s, P) { const p = [], X = Math.min(SCHIRM, 3.2 * P.l * 1e-9 * P.L / (P.d * 1e-6)); for (let i = -400; i <= 400; i++) { const x = i / 400 * X; p.push([x * 100, 100 * spaltI(P, x)[0]]); } return { x: [-X * 100, X * 100], y: [0, 100], s: [{ n: 'Helligkeit', p }] }; } }],
  f: [['Hauptmaxima', '<i>d</i> · sin <i>α</i> = <i>n λ</i>'], ['Minima des Einzelspalts', '<i>b</i> · sin <i>α</i> = <i>n λ</i>'], ['Abstand auf dem Schirm', `Δ<i>x</i> ≈ ${fr('<i>λ L</i>', '<i>d</i>')}`]],
  m: 'Fernfeld-Näherung (Fraunhofer) mit einer Lichtquelle, deren Wellen überall im Gleichtakt sind. Dunkle Stellen sind zur besseren Sicht etwas aufgehellt. Die gestrichelte Hüllkurve gehört zum Einzelspalt. Bei weißem Licht gelten die Werte für die eingestellte Wellenlänge.',
  tips: [['Spaltbreite messen: ein einzelner Spalt', { N: 1, b: 60 }], ['Blaues Licht rückt zusammen', { l: 450 }], ['Mehr Spalte, schärfere Linien', { N: 10, d: 60, b: 10 }], ['Gitter zerlegt weißes Licht', { N: 10, d: 40, b: 8, w: 1 }]]
});

// ---------- Elektrisches Feld ----------
const KE = 8.98755e9;
// Ladungen in nC, Orte in cm. Feld in V/m, Potenzial in V.
function eFeld(Q, x, y) { let a = 0, b = 0, p = 0; for (const [u, v, q] of Q) { const dx = x - u, dy = y - v, r2 = Math.max(dx * dx + dy * dy, .01), r = Math.sqrt(r2), k = KE * q * 1e-9 / (r2 * 1e-4); a += k * dx / r; b += k * dy / r; p += KE * q * 1e-9 / (r * .01); } return [a, b, p]; }
function feldlinie(Q, x, y, sg, W, H) { // außerhalb des Bildes größere Schritte, damit Linien zurückkehren können
  const p = [[x, y]], dir = (a, b) => { const [u, v] = eFeld(Q, a, b), l = Math.hypot(u, v) || 1; return [sg * u / l, sg * v / l]; };
  for (let i = 0; i < 1200; i++) { const aus = Math.max(Math.abs(x) / W, Math.abs(y) / H, 1), h = Math.min(.16 * aus ** 2, 4); if (aus > 14) return [p, -1]; const [a, b] = dir(x, y), [c, d] = dir(x + a * h / 2, y + b * h / 2); x += c * h; y += d * h; p.push([x, y]); const z = Q.findIndex(q => q[2] * sg < 0 && Math.hypot(x - q[0], y - q[1]) < .42); if (z >= 0) return [p, z]; }
  return [p, -1];
}
function alleLinien(Q, W, H) {
  const L = [], an = Q.map(() => []), zahl = q => Math.max(4, Math.round(Math.abs(q[2]) * 7));
  Q.forEach((q, i) => { if (q[2] <= 0) return; const n = zahl(q); for (let k = 0; k < n; k++) { const a = (k + .5) / n * TAU, [p, z] = feldlinie(Q, q[0] + .3 * Math.cos(a), q[1] + .3 * Math.sin(a), 1, W, H); L.push(p); if (z >= 0) { const e = p[p.length - 1]; an[z].push(Math.atan2(e[1] - Q[z][1], e[0] - Q[z][0])); } } });
  Q.forEach((q, i) => { if (q[2] >= 0) return; const A = an[i].sort((a, b) => a - b); for (let fehlt = zahl(q) - A.length; fehlt > 0; fehlt--) { let a = 0; if (!A.length) A.push(0); else { let g = -1, j = 0; for (let k = 0; k < A.length; k++) { const l = (k + 1 < A.length ? A[k + 1] : A[0] + TAU) - A[k]; if (l > g + 1e-9) { g = l; j = k; } } a = A[j] + g / 2; if (a > Math.PI) a -= TAU; A.push(a); A.sort((x, y) => x - y); } L.push(feldlinie(Q, q[0] + .3 * Math.cos(a), q[1] + .3 * Math.sin(a), -1, W, H)[0].reverse()); } });
  return L;
}
const niveaus = (Q, W, H, N) => kontur((x, y) => eFeld(Q, x, y)[2], -W, -H, 2 * W, 2 * H, 90, N);
// neue Ladung an die Stelle mit dem meisten Platz
function ladungDazu(P, q) {
  const Q = P.zu.Q; if (Q.length >= 10) return; let best = [0, 0], m = -1;
  for (let x = -7; x <= 7; x++) for (let y = -4.5; y <= 4.5; y += 1.5) { const d = Math.min(...Q.map(a => Math.hypot(a[0] - x, a[1] - y)), Math.hypot(P.zu.m[0] - x, P.zu.m[1] - y)) - Math.hypot(x, y) * .3; if (d > m) { m = d; best = [x, y]; } }
  Q.push([...best, q]); P.zu.w = Q.length - 1;
}
VERSUCHE.push({
  id: 'efeld', n: 'Elektrisches Feld', still: 1, live: 1,
  q: 'Wie sieht das Feld zwischen Ladungen aus?', zieh: 'Ladungen und den Messpunkt verschieben. Antippen wählt eine Ladung aus.',
  p: [R_('q', 'Ausgewählte Ladung', 'Q', 'nC', -5, 5, .5, 2, { lies: P => P.zu.Q[P.zu.w]?.[2] ?? 0, setz: (P, v) => { const q = P.zu.Q[P.zu.w]; if (q) q[2] = v || .5; } }), S_('li', 'Feldlinien', 1), S_('ni', 'Linien gleichen Potenzials', 1)],
  zusatz: { Q: [[-4.5, 0, 2], [4.5, 0, -2]], w: 0, m: [0, 4] },
  btn: [['Plus-Ladung dazu', (s, P) => { ladungDazu(P, 2); }], ['Minus-Ladung dazu', (s, P) => { ladungDazu(P, -2); }], ['Ausgewählte entfernen', (s, P) => { if (P.zu.Q.length > 1) { P.zu.Q.splice(P.zu.w, 1); P.zu.w = 0; } }]],
  init() {}, step() {},
  draw(g, s, P) {
    const S = Math.min(g.w / 20, g.h / 14), X = g.w / 2, Y = g.h / 2, px = ([x, y]) => [X + x * S, Y - y * S], Q = P.zu.Q, W = X / S, H = Y / S; s.g = [X, Y, S, W, H];
    const key = JSON.stringify(Q) + W + H; if (s.key !== key) { s.key = key; s.L = alleLinien(Q, W, H); s.N = niveaus(Q, W, H, [50, 100, 200, 400, 800, 1600].flatMap(v => [v, -v]).concat(1e-6)); }
    if (P.ni) { const c = g.c; c.beginPath(); for (const [a, b] of s.N) { c.moveTo(...px(a)); c.lineTo(...px(b)); } g.strich({ w: 4, c: g.hi, a: .75 }); }
    if (P.li) for (const l of s.L) { g.pfad(l.map(px), { w: 1.6 }); const k = Math.min(l.length - 2, Math.max(8, Math.floor(l.length * .45))); if (k > 1 && k < 60 * 3) { const [a, b] = [px(l[k - 1]), px(l[k])], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; g.pfeil(a[0], a[1], (b[0] - a[0]) / d * 9, (b[1] - a[1]) / d * 9, { w: 1.5, k: 9 }); } }
    Q.forEach((q, i) => { const [x, y] = px(q), r = 12 + 1.8 * Math.abs(q[2]); if (i === P.zu.w) g.kreis(x, y, r + 6, { w: 3 }); g.kreis(x, y, r, { f: q[2] > 0 ? g.rot : g.blau, w: 2, c: g.ink }); g.text(q[2] > 0 ? '+' : '−', x, y + 1, { s: 24, b: 700, halo: false, c: g.auf }); });
    const [mx, my] = px(P.zu.m), [a, b] = eFeld(Q, ...P.zu.m), e = Math.hypot(a, b) || 1, l = klemm(18 + 26 * Math.log10(1 + e / 300), 18, 110); g.pfeil(mx, my, a / e * l, -b / e * l, { w: 5, k: 15, l: 'E' }); g.griff(mx, my, 11);
  },
  hit(s, P, x, y) { if (!s.g) return null; const [X, Y, S] = s.g, d = ([a, b]) => Math.hypot(X + a * S - x, Y - b * S - y); let w = null, m = 32; P.zu.Q.forEach((q, i) => { if (d(q) < m) { m = d(q); w = 'q' + i; } }); if (d(P.zu.m) < m) w = 'm'; return w; },
  griffen(s, P, h) { if (h[0] === 'q') P.zu.w = +h.slice(1); },
  drag(s, P, x, y, h) { const [X, Y, S, W, H] = s.g, a = klemm((x - X) / S, -W + .5, W - .5), b = klemm((Y - y) / S, -H + .5, H - .5); if (h === 'm') P.zu.m = [a, b]; else { const q = P.zu.Q[+h.slice(1)]; q[0] = a; q[1] = b; } },
  out(s, P) { const [a, b, p] = eFeld(P.zu.Q, ...P.zu.m), e = Math.hypot(a, b); return [['Feldstärke am Messpunkt', 'E', e / 1000, 'kV/m', 2], ['Potenzial am Messpunkt', 'φ', p, 'V', 0], ['Kraft auf 1 nC', 'F', e / 1000, 'μN', 2], ['Richtung gegen rechts', '', Math.atan2(b, a) / RAD, '°', 0], ['Summe der Ladungen', '', P.zu.Q.reduce((n, q) => n + q[2], 0), 'nC', 1]]; },
  gr: [{ n: 'Potenzial waagerecht durch den Messpunkt', u: 'V', xn: 'Ort', xu: 'cm', kurve(s, P) { const p = []; for (let x = -10; x <= 10; x += .05) p.push([x, klemm(eFeld(P.zu.Q, x, P.zu.m[1])[2], -2000, 2000)]); const v = klemm(eFeld(P.zu.Q, ...P.zu.m)[2], -2000, 2000); return { x: [-10, 10], s: [{ n: 'φ', p }], m: Math.abs(P.zu.m[0]) <= 10 ? [P.zu.m[0], v, z(v, 0) + ' V'] : null }; } }],
  f: [['Feld einer Punktladung', `<i>E</i> = ${fr('1', '4π<i>ε</i>₀')} · ${fr('<i>Q</i>', '<i>r</i>²')}`], ['Potenzial', `<i>φ</i> = ${fr('1', '4π<i>ε</i>₀')} · ${fr('<i>Q</i>', '<i>r</i>')}`], ['Kraft', '<i>F</i> = <i>q E</i>']],
  m: 'Punktladungen im Vakuum. Das Bild ist mindestens 20 cm breit. Linien gleichen Potenzials: 0, ±50, ±100, ±200, ±400, ±800 und ±1600 V. Die Dichte der Feldlinien ist ein ebener Schnitt und deshalb nur ein grobes Maß für die Stärke.',
  tips: [['Zwei gleiche Ladungen stoßen sich ab', { zu: { Q: [[-4, 0, 2], [4, 0, 2]], w: 0, m: [0, 3] } }], ['Quadrupol', { zu: { Q: [[-3, 3, 2], [3, 3, -2], [3, -3, 2], [-3, -3, -2]], w: 0, m: [0, 0] } }], ['Plattenkondensator aus Ladungen', { zu: { Q: [-4, -2, 0, 2, 4].flatMap(x => [[x, 2.5, 1], [x, -2.5, -1]]), w: 0, m: [0, 0] } }], ['Ungleiches Paar', { zu: { Q: [[-3, 0, 4], [3, 0, -1]], w: 1, m: [6, 0] } }]]
});

// ---------- Fadenstrahlrohr ----------
const EM = 1.75882e11; // e/m des Elektrons in C/kg
const fadV = P => Math.sqrt(2 * EM * P.U);
VERSUCHE.push({
  id: 'fadenstrahl', n: 'Teilchen im Magnetfeld',
  q: 'Wie zwingt ein Magnetfeld Elektronen auf einen Kreis?', zieh: 'Kreuze: Das Magnetfeld zeigt in den Bildschirm hinein. Punkte: Es zeigt heraus.',
  p: [R_('U', 'Beschleunigungsspannung', 'U', 'V', 50, 500, 5, 200), R_('B', 'Magnetfeld', 'B', 'mT', -3, 3, .05, .9), R_('E', 'Elektrisches Feld nach unten', 'E', 'kV/m', -20, 20, .1, 0), S_('pos', 'Positronen statt Elektronen', 0, { live: 0 })],
  init(s, P) { const v = fadV(P); s.y = [0, 0, v, 0]; s.tr = [[0, 0]]; s.im = [[0, 0]]; s.nx = 2e-9; },
  rate: () => 9e-9,
  step(s, P, dt) {
    const k = (P.pos ? 1 : -1) * EM, B = -P.B * 1e-3, E = -P.E * 1e3, f = y => [y[2], y[3], k * y[3] * B, k * (E - y[2] * B)];
    teil(dt, 5e-11, h => { s.y = rk4(s.y, f, h); s.t += h; if (s.t >= s.nx) { s.im.push([s.y[0], s.y[1]]); if (s.im.length > 40) s.im.shift(); s.nx += 2e-9; } }); s.tr.push([s.y[0], s.y[1]]); if (s.tr.length > 700) s.tr.shift(); if (Math.hypot(s.y[0], s.y[1]) > .45) s.done = 1;
  },
  draw(g, s, P) {
    const r = P.B ? fadV(P) / (EM * Math.abs(P.B) * 1e-3) : 1, k = (P.pos ? 1 : -1) * (P.B > 0 ? 1 : -1), halb = klemm(P.E ? .11 : 1.25 * r, .035, .14), S = Math.min(g.h / (2 * halb), g.w / (3.1 * halb)), X = P.E ? g.w * .25 : g.w / 2, Y = g.h / 2 + (P.E || r > .14 ? 0 : k * r * S), px = p => [X + p[0] * S, Y - p[1] * S];
    const n = Math.max(24, 60 * Math.min(1, Math.abs(P.B) / 3) ** -.35); if (P.B) for (let x = n / 2 + (g.w % n) / 2; x < g.w; x += n) for (let y = n / 2 + (g.h % n) / 2; y < g.h; y += n) if (P.B > 0) { g.linie(x - 4, y - 4, x + 4, y + 4, { w: 1.5, a: .45 }); g.linie(x + 4, y - 4, x - 4, y + 4, { w: 1.5, a: .45 }); } else g.kreis(x, y, 2.6, { f: g.ink, fa: .5 });
    if (P.E) { const o = P.E > 0; for (const [y, z] of [[6, o ? '+' : '−'], [g.h - 6, o ? '−' : '+']]) { g.kasten(0, y - 6, g.w, 12, { f: g.ink }); g.text(z, g.w - 24, y === 6 ? 26 : g.h - 26, { s: 24, b: 700 }); } }
    g.pfad(s.tr.map(px), { w: 9, c: g.hi, a: .9 }); g.pfad(s.tr.map(px), { w: 1.6 }); for (const p of s.im) g.kreis(...px(p), 3.5, { f: g.ink });
    const [a, b] = px([0, 0]); g.kasten(a - 44, b - 14, 42, 28, { f: g.ink, r: 3 }); g.text(z(P.U, 0) + ' V', a - 23, b, { halo: false, c: g.bg, b: 700, s: 13 });
    const [x, y] = px(s.y), v = Math.hypot(s.y[2], s.y[3]), q = 60 / v, K = (P.pos ? 1 : -1) * EM, Bz = -P.B * 1e-3, F = [K * s.y[3] * Bz, K * (-P.E * 1e3 - s.y[2] * Bz)], fl = Math.hypot(...F), m = Math.min(70, fl / (EM * 8.4e6 * 1e-3) * 50) / (fl || 1);
    g.pfeil(x, y, s.y[2] * q, -s.y[3] * q, { w: 3, l: 'v' }); g.pfeil(x, y, F[0] * m, -F[1] * m, { w: 4.5, l: 'F' }); g.kreis(x, y, 11, { f: P.pos ? g.rot : g.blau }); g.text(P.pos ? '+' : '−', x, y, { halo: false, c: g.auf, s: 17, b: 700 });
  },
  tf: t => z(t * 1e9, 1) + ' ns', tu: 's',
  out(s, P) { const v = fadV(P), B = Math.abs(P.B) * 1e-3, r = B ? v / (EM * B) : null; return [['Geschwindigkeit am Start', 'v', v / 1e6, 'Mio. m/s', 2], ['Kreisradius ohne E-Feld', 'r', r && r * 100, 'cm', 2], ['Umlaufzeit', 'T', B ? TAU / (EM * B) * 1e9 : null, 'ns', 1], ['Lorentzkraft am Start', 'F', 1.602177e-19 * v * B, 'N'], ['Geradeaus bei', 'E = v·B', v * P.B * 1e-3 / 1000, 'kV/m', 2], ['Spezifische Ladung', '2U/(r²B²)', r ? 2 * P.U / (r * r * B * B) : null, 'C/kg']]; },
  gr: [{ n: 'Kreisradius', u: 'cm', xn: 'Magnetfeld', xu: 'mT', kurve(s, P) { const p = [], v = fadV(P); for (let b = .3; b <= 3; b += .01) p.push([b, v / (EM * b * 1e-3) * 100]); const b = Math.abs(P.B), r = v / (EM * b * 1e-3) * 100; return { x: [0, 3], s: [{ n: 'r', p }], m: b >= .3 ? [b, r, z(r, 1) + ' cm'] : null }; } }],
  f: [['Geschwindigkeit', `<i>v</i> = ${wz('2 <i>U e</i> / <i>m</i>')}`], ['Kreisradius', `<i>r</i> = ${fr('<i>m v</i>', '<i>e B</i>')}`], ['Wien-Filter', '<i>e E</i> = <i>e v B</i>, also <i>v</i> = <i>E</i> / <i>B</i>']],
  m: 'Elektron im Vakuum, ohne relativistische Korrektur (bei 500 V macht sie weniger als 0,1 % aus). Alle 2 ns ein Bild.',
  tips: [['Doppeltes Magnetfeld, halber Radius', { B: 1.8 }], ['Vierfache Spannung, doppelter Radius', { U: 400, B: 1.8 }], ['Wien-Filter: E und B heben sich auf', { U: 200, B: 1, E: 8.4 }], ['Positronen biegen andersherum ab', { pos: 1 }]]
});

// ---------- Kondensator ----------
VERSUCHE.push({
  id: 'kondensator', n: 'Kondensator laden', live: 1,
  q: 'Wie schnell lädt sich ein Kondensator über einen Widerstand auf?', zieh: 'Die Punkte im Draht sind fließende Ladungen (technische Stromrichtung). Der Schalter wechselt zwischen Laden und Entladen.',
  p: [R_('U', 'Batteriespannung', 'U₀', 'V', 1, 24, .5, 9), R_('R', 'Widerstand', 'R', 'kΩ', 1, 50, .5, 10), R_('C', 'Kapazität', 'C', 'μF', 10, 1000, 10, 220), W_('lad', 'Schalter', [[1, 'Laden'], [0, 'Entladen']], 1)],
  init(s) { s.u = 0; s.ph = 0; },
  I: (s, P) => ((P.lad ? P.U : 0) - s.u) / P.R, // mA
  step(s, P, dt) { const u0 = s.u, q = P.lad ? P.U : 0; s.u = q + (s.u - q) * Math.exp(-dt / (P.R * P.C / 1000)); s.t += dt; s.ph += (s.u - u0) * P.C * .012; },
  draw(g, s, P) {
    const B = Math.min(g.w - 90, 620), H = Math.min(g.h - 110, 300), x0 = (g.w - B) / 2, x1 = x0 + B, y0 = (g.h - H) / 2 - 4, y1 = y0 + H, xm = x0 + B * .3, w = 4, f = s.u / 24, my = (y0 + y1) / 2;
    g.pfad([[x0, my - 9], [x0, y0], [xm - 34, y0]], { w }); g.pfad([[x0, my + 9], [x0, y1], [x1, y1], [x1, my + 13]], { w }); g.pfad([[xm, y0 + 40], [xm, y1]], { w }); g.pfad([[xm + 34, y0], [x1, y0], [x1, my - 13]], { w });
    g.linie(x0 - 24, my - 9, x0 + 24, my - 9, { w: 3 }); g.linie(x0 - 12, my + 9, x0 + 12, my + 9, { w: 8 }); g.text(z(P.U, 1) + ' V', x0 + 30, my + 2, { al: 'left', s: 16, b: 700 }); g.text('+', x0 - 16, my - 24, { s: 18, b: 700 });
    for (const p of [[xm - 34, y0], [xm, y0 + 40], [xm + 34, y0]]) g.kreis(...p, 5, { f: g.hi, w: 3, c: g.kante }); g.linie(xm + 34, y0, ...(P.lad ? [xm - 34, y0 - 1] : [xm, y0 + 40]), { w: 6 }); g.text(P.lad ? 'Laden' : 'Entladen', xm, y0 - 22, { s: 16, b: 700 });
    const xr = xm + 34 + (x1 - xm - 34) * .5; g.kasten(xr - 38, y0 - 14, 76, 28, { f: g.bg, w }); g.text(z(P.R, 1) + ' kΩ', xr, y0 - 30, { s: 16, b: 700 });
    const pb = Math.min(46, x1 - xr - 4); for (const q of [-1, 1]) g.kasten(x1 - pb, my + q * 13 - 4, pb * 2 > 2 * (g.w - x1 - 6) ? pb + g.w - x1 - 6 : pb * 2, 8, { f: g.ink });
    const nq = Math.round(Math.min(1, s.u * P.C / (9 * 220 * 1.6)) * 7 + (s.u > .02 ? 1 : 0)); for (let i = 0; i < nq; i++) { const x = x1 + (i - (nq - 1) / 2) * 11; g.text('+', x, my - 28, { s: 17, b: 700 }); g.text('−', x, my + 28, { s: 17, b: 700 }); }
    g.text(z(s.u, 2) + ' V', x1 - pb - 10, my, { al: 'right', s: 20, b: 700 });
    const weg = P.lad ? [[x0, y1], [x0, my + 14], null, [x0, my - 14], [x0, y0], [x1, y0], [x1, my - 18], null, [x1, my + 18], [x1, y1], [x0, y1]] : [[xm, y1], [xm, y0 + 40], [xm + 34, y0], [x1, y0], [x1, my - 18], null, [x1, my + 18], [x1, y1], [xm, y1]]; let l = 0; const D = 26, o = ((s.ph * D) % D + D) % D;
    for (let i = 1; i < weg.length; i++) { const a = weg[i - 1], b = weg[i]; if (!a || !b) continue; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let q = (((o - l) % D) + D) % D; q < L; q += D) g.kreis(a[0] + (b[0] - a[0]) * q / L, a[1] + (b[1] - a[1]) * q / L, 5, { f: g.rot }); l += L; }
  },
  win: (s, P) => Math.max(1, 6 * P.R * P.C / 1000),
  out(s, P) { const t = P.R * P.C / 1000; return [['Zeitkonstante', 'τ', t, 's'], ['Halbwertszeit', 't½', t * Math.LN2, 's'], ['Spannung am Kondensator', 'U_C', s.u, 'V', 2], ['Strom', 'I', this.I(s, P), 'mA', 3], ['Ladung', 'Q', s.u * P.C / 1000, 'mC'], ['Gespeicherte Energie', 'W', .5 * P.C * s.u * s.u / 1000, 'mJ']]; },
  gr: [{ n: 'Spannung', u: 'V', y: [['Kondensator', s => s.u], ['Widerstand', (s, P) => (P.lad ? P.U : 0) - s.u]] }, { n: 'Strom', u: 'mA', y: [['I', (s, P) => ((P.lad ? P.U : 0) - s.u) / P.R]] }],
  f: [['Laden', '<i>U</i><sub>C</sub> = <i>U</i>₀ (1 − e<sup>−<i>t</i>/<i>τ</i></sup>)'], ['Entladen', '<i>U</i><sub>C</sub> = <i>U</i>₀ e<sup>−<i>t</i>/<i>τ</i></sup>'], ['Zeitkonstante und Energie', '<i>τ</i> = <i>R C</i>, &nbsp;<i>W</i> = ½ <i>C U</i>²']],
  m: 'Ideale Bauteile: Die Batterie hat keinen Innenwiderstand, der Kondensator verliert keine Ladung. Nach 5 τ sind über 99 % erreicht.',
  tips: [['Kleiner Widerstand, schneller voll', { R: 2 }], ['Große Kapazität, langsamer voll', { C: 1000 }], ['Kamerablitz: langsam laden, dann entladen', { C: 1000, R: 5, U: 24 }]]
});
