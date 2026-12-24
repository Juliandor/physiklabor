// Mechanik: Wurf, schiefe Ebene, Stoß, Auftrieb, Planetenbahn

// ---------- Schiefer Wurf ----------
const wurfAbl = (g, k) => y => { const v = Math.hypot(y[2], y[3]); return [y[2], y[3], -k * v * y[2], -g - k * v * y[3]]; };
// Zeitabstand der Bilder: passend zur ungefähren Flugdauer, damit sie sich nicht überdecken
const blitz = P => { const w = P.v * Math.sin(P.a * RAD), T = (w + Math.sqrt(w * w + 2 * P.g * P.h)) / P.g; return [.1, .25, .5, 1, 2, 5].find(d => T / d < 18) ?? 10; };
function flug(P) {
  const f = wurfAbl(P.g, P.k); let y = [0, P.h, P.v * Math.cos(P.a * RAD), P.v * Math.sin(P.a * RAD)], t = 0, hm = P.h, ap = [0, P.h];
  const pts = [[0, P.h]], strobe = [[0, P.h]], h = .01, di = blitz(P); let n = 0, nx = di;
  while (t < 120) {
    const o = y; y = rk4(y, f, h); t += h; n++;
    if (y[1] > hm) { hm = y[1]; ap = [y[0], y[1]]; }
    if (y[1] <= 0) { const q = o[1] / (o[1] - y[1] || 1); t -= h * (1 - q); y = [o[0] + (y[0] - o[0]) * q, 0, y[2], y[3]]; pts.push([y[0], 0]); break; }
    if (n % 4 === 0) pts.push([y[0], y[1]]);
    if (t >= nx - 1e-9) { strobe.push([y[0], y[1]]); nx += di; }
  }
  return { pts, strobe, R: y[0], T: t, H: hm, ap, a: P.a };
}
VERSUCHE.push({
  id: 'wurf', n: 'Schiefer Wurf', einmal: 1,
  q: 'Welcher Winkel wirft am weitesten, und was ändert die Luft?',
  zieh: 'An der Pfeilspitze ziehen, um zu zielen. Loslassen wirft. Zwischen zwei Bildern der Kugel vergeht immer gleich viel Zeit.',
  p: [R_('v', 'Abwurfgeschwindigkeit', 'v₀', 'm/s', 1, 50, .5, 22), R_('a', 'Abwurfwinkel', 'α', '°', 0, 90, 1, 50),
    R_('h', 'Abwurfhöhe', 'h₀', 'm', 0, 30, .5, 1.5), R_('g', 'Fallbeschleunigung', 'g', 'm/s²', .5, 25, .01, 9.81),
    R_('k', 'Luftwiderstand', 'k', '1/m', 0, .05, .001, 0), S_('vek', 'Geschwindigkeit als Pfeile', 1)],
  init(s, P, alt) {
    s.pred = flug(P); s.y = [0, P.h, P.v * Math.cos(P.a * RAD), P.v * Math.sin(P.a * RAD)]; s.hm = P.h; s.pts = [[0, P.h]]; s.strobe = [[0, P.h]]; s.di = s.nx = blitz(P);
    s.alt = alt?.alt ?? (alt?.leer ? [] : [flug({ ...P, a: 25 }), flug({ ...P, a: 72 })]);
  },
  btn: [['Alte Würfe löschen', s => { s.alt = []; }]],
  step(s, P, dt) {
    const f = wurfAbl(P.g, P.k);
    teil(dt, .005, h => {
      const o = s.y, y = rk4(o, f, h); s.t += h; s.y = y; s.hm = Math.max(s.hm, y[1]);
      if (s.t >= s.nx) { s.strobe.push([y[0], y[1]]); s.nx += s.di; }
      if (y[1] <= 0 && y[3] < 0) {
        const q = o[1] / (o[1] - y[1] || 1); s.t -= h * (1 - q); s.y = [o[0] + (y[0] - o[0]) * q, 0, y[2], y[3]];
        s.pts.push([s.y[0], 0]); s.done = 1; s.alt = [...s.alt.filter(w => w.a !== P.a || Math.abs(w.R - s.pred.R) > .01), s.pred].slice(-5); return false;
      }
    });
    if (!s.done) s.pts.push([s.y[0], s.y[1]]);
  },
  draw(g, s, P) {
    const alle = [s.pred, ...s.alt], X = Math.max(5, ...alle.map(a => a.R)) * 1.06, Y = Math.max(3, ...alle.map(a => a.H)) * 1.12;
    const bo = g.h - 34, x0 = 34, S = Math.min((g.w - x0 - 24) / X, (bo - 22) / Y), px = ([x, y]) => [x0 + x * S, bo - y * S];
    for (const a of s.alt) {
      if (a === s.pred && s.done) continue;
      g.pfad(a.pts.map(px), { w: 1.2, a: .45, dash: [2, 5] });
      for (const p of a.strobe) g.kreis(...px(p), 4, { f: g.ink, fa: .28 });
      const [ax, ay] = px(a.ap); g.text(z(a.a, 0) + '°', ax, ay - 14, { s: 14, b: 600, rand: 1 });
    }
    if (P.h) g.kasten(x0 - 13, bo - P.h * S + 7, 26, P.h * S, { f: g.ink });
    g.boden(bo, x0, S, 'm', 0, (g.w - x0) / S);
    g.pfad(s.pts.map(px), { w: 2 });
    for (const p of s.strobe) g.kreis(...px(p), 7, { f: g.hi, w: 1.8, c: g.kante });
    const [bx, by] = px(s.y), [sx, sy] = px([0, P.h]), m = Math.min(g.w, g.h) * .58 / 50;
    s.start = [sx, sy, m]; s.tip = [sx + P.v * m * Math.cos(P.a * RAD), sy - P.v * m * Math.sin(P.a * RAD)];
    if (!s.t || s.done) {
      g.bogen(sx, sy, 34, -P.a * RAD, 0, { w: 1.5 }); g.linie(sx, sy, sx + 46, sy, { w: 1.2, dash: [3, 4] });
      g.pfeil(sx, sy, s.tip[0] - sx, s.tip[1] - sy, { w: 4, k: 4 }); g.griff(...s.tip, 11);
    } else if (P.vek) {
      const q = m * 1.1; g.pfeil(bx, by, s.y[2] * q, 0, { w: 2, l: 'v_x' }); g.pfeil(bx, by, 0, -s.y[3] * q, { w: 2, l: 'v_y' }); g.pfeil(bx, by, s.y[2] * q, -s.y[3] * q, { w: 3.5 });
    }
    g.kreis(bx, by, 9, { f: g.ink });
    if (s.done) g.text(z(s.y[0]) + ' m', bx, by - 26, { s: 20, b: 700, rand: 1 });
  },
  hit(s, P, x, y) { return (!s.t || s.done) && s.tip && Math.hypot(x - s.tip[0], y - s.tip[1]) < 34 ? 'ziel' : null; },
  drag(s, P, x, y, h, set) { const [a, b, m] = s.start; set({ a: klemm(Math.atan2(b - y, x - a) / RAD, 0, 90), v: Math.hypot(x - a, y - b) / m }); }, drop: 'play',
  win: s => s.pred.T,
  out: (s, P) => [['Wurfweite', 'R', s.done ? s.y[0] : null, 'm'], ['Größte Höhe', 'H', s.hm, 'm'], ['Weg nach rechts', 'x', s.y[0], 'm'], ['Höhe', 'y', s.y[1], 'm'],
    ['Geschwindigkeit', 'v', Math.hypot(s.y[2], s.y[3]), 'm/s']],
  gr: [{ n: 'Höhe', u: 'm', y: [['Höhe', s => s.y[1]]] }, { n: 'Geschwindigkeit', u: 'm/s', y: [['waagerecht', s => s.y[2]], ['senkrecht', s => s.y[3]]] }],
  f: [['Bahn ohne Luft', `<i>y</i> = <i>h</i>₀ + <i>x</i> tan <i>α</i> − ${fr('<i>g x</i>²', '2 <i>v</i>₀² cos² <i>α</i>')}`], ['Weite vom Boden aus', `<i>R</i> = ${fr('<i>v</i>₀² sin 2<i>α</i>', '<i>g</i>')}`], ['Luftwiderstand', '<i>a</i><sub>L</sub> = <i>k v</i>², gegen die Bewegung']],
  m: String.raw`Die Kugel ist ein Massenpunkt. Luftdichte, Querschnitt, Widerstandsbeiwert und Masse sind zusammengefasst zu $k=\tfrac12\,\rho\,c_\mathrm{w}A/m$. Für einen Fußball mit $c_\mathrm{w}=0{,}25$ ist $k\approx0{,}013\ \mathrm{m^{-1}}$.`,
  tips: [['Vom Boden aus gewinnt 45°', { a: 45, h: 0 }], ['30° und 60° landen am selben Punkt', { a: 60, h: 0 }], ['Derselbe Wurf auf dem Mond', { a: 45, g: 1.62 }], ['Mit Luftwiderstand wird die Bahn schief', { a: 45, v: 40, k: .02 }]]
});

// ---------- Schiefe Ebene ----------
const ebK = P => { const muH = Math.max(P.mh, P.mg), G = P.m * P.g, H = G * Math.sin(P.a * RAD), N = G * Math.cos(P.a * RAD); return { muH, G, H, N, haftet: H <= muH * N + 1e-12 }; };
VERSUCHE.push({
  id: 'ebene', n: 'Schiefe Ebene', einmal: 1,
  q: 'Ab welchem Winkel rutscht der Klotz, und wie schnell wird er?',
  zieh: 'Am oberen Ende der Rampe ziehen, um den Winkel zu ändern. Die Rampe ist 5 m lang.',
  p: [R_('a', 'Neigungswinkel', 'α', '°', 0, 60, .5, 30), R_('m', 'Masse', 'm', 'kg', .1, 20, .1, 2), R_('mh', 'Haftreibungszahl', 'μ_H', '', 0, 1.2, .01, .4),
    R_('mg', 'Gleitreibungszahl', 'μ_G', '', 0, 1.2, .01, .25), R_('v', 'Anstoß hangabwärts', 'v₀', 'm/s', 0, 5, .1, 0), R_('g', 'Fallbeschleunigung', 'g', 'm/s²', .5, 25, .01, 9.81), S_('kr', 'Kräfte zeigen', 1)],
  init(s, P) { s.d = 0; s.v = P.v; s.a = 0; s.nx = .2; s.strobe = []; const k = ebK(P); s.haft = !s.v && k.haftet; s.a = s.haft ? 0 : P.g * (Math.sin(P.a * RAD) - P.mg * Math.cos(P.a * RAD)); },
  step(s, P, dt) {
    if (s.haft) { s.t += dt; if (s.t > 1) s.done = 1; return; }
    teil(dt, .002, h => {
      let v = s.v + s.a * h, d = s.d + (s.v + v) / 2 * h; s.t += h;
      if (v <= 0 && s.a < 0) { d = s.d - s.v * s.v / (2 * s.a); v = 0; s.a = 0; s.haft = 1; }
      s.v = v; s.d = d; if (s.t >= s.nx) { s.strobe.push(d); s.nx += .2; }
      if (s.d >= 4.4) { s.d = 4.4; s.done = 1; return false; } if (s.haft) { s.done = 1; return false; }
    });
  },
  draw(g, s, P) {
    const unten = Math.min(92, g.h * .26), S = Math.min((g.w - 60) / 5.3, (g.h - unten - 40) / 4.6), a = P.a * RAD, c = Math.cos(a), n = Math.sin(a), y0 = g.h - unten, x0 = Math.max(30, (g.w - 5 * S * c) / 2);
    const o = [x0 + 5 * S * c, y0 - 5 * S * n]; s.oben = o; s.fuss = [x0, y0];
    g.pfad([[x0, y0], o, [o[0], y0]], { f: g.erde, zu: 1, w: 2.4, c: g.ink }); g.kasten(0, y0, g.w, 7, { f: g.ink });
    if (P.a > 6) { g.bogen(x0, y0, 52, -a, 0, { w: 1.4 }); g.text(z(P.a, 1) + '°', x0 + 80 * Math.cos(a / 2) + 4, y0 - 80 * Math.sin(a / 2) + 4, { halo: false, b: 600, s: 16 }); }
    const b = .6 * S, ort = d => { const q = (4.7 - d) * S; return [x0 + q * c - n * b / 2, y0 - q * n - c * b / 2]; };
    const klotz = (d, f, w, al) => { const [x, y] = ort(d); g.c.save(); g.c.translate(x, y); g.c.rotate(-a); g.kasten(-b / 2, -b / 2, b, b, { f, fa: al, w, c: g.kante }); g.c.restore(); };
    for (const d of s.strobe) klotz(d, g.hi, 1.2, .55); klotz(s.d, g.hi, 3);
    if (P.kr) {
      const k = ebK(P), [x, y] = ort(s.d), L = Math.min(110, unten * .85) / k.G, R = this.reib(s, P, k);
      g.pfeil(x, y, 0, k.G * L, { l: 'F_G' }); g.pfeil(x, y, -n * k.N * L, -c * k.N * L, { l: 'F_N' });
      g.pfeil(x, y, -c * k.H * L, n * k.H * L, { w: 4.5, l: 'F_H' }); g.pfeil(x, y, c * R * L, -n * R * L, { w: 4.5, l: 'F_R' }); g.kreis(x, y, 4, { f: g.ink });
    }
    if (s.haft && s.done) g.text(s.d ? 'Der Klotz bleibt liegen' : 'Der Klotz haftet', g.w / 2, 24, { s: 20, b: 700 });
    if (!s.t || s.done) g.griff(...o);
  },
  reib: (s, P, k) => s.haft ? k.H : P.mg * k.N,
  hit: (s, P, x, y) => s.oben && Math.hypot(x - s.oben[0], y - s.oben[1]) < 34 ? 'w' : null,
  drag(s, P, x, y, h, set) { set({ a: klemm(Math.atan2(s.fuss[1] - y, x - s.fuss[0]) / RAD, 0, 60) }); }, drop: 'play',
  win: (s, P) => { const k = ebK(P); return s.haft ? 1 : s.a > 0 ? (-P.v + Math.sqrt(P.v * P.v + 8.8 * s.a)) / s.a : 3; },
  out(s, P) { const k = ebK(P); return [['Beschleunigung', 'a', s.haft ? 0 : s.a, 'm/s²'], ['Geschwindigkeit', 'v', s.v, 'm/s'], ['Hangabtriebskraft', 'F_H', k.H, 'N'], ['Reibungskraft', 'F_R', this.reib(s, P, k), 'N'], ['Normalkraft', 'F_N', k.N, 'N'], ['Gewichtskraft', 'F_G', k.G, 'N'], ['Rutscht von allein ab', 'α', Math.atan(k.muH) / RAD, '°', 1]]; },
  gr: [{ n: 'Geschwindigkeit', u: 'm/s', y: [['v', s => s.v]] }, { n: 'Weg', u: 'm', y: [['s', s => s.d]] }],
  f: [['Hangabtrieb und Normalkraft', '<i>F</i><sub>H</sub> = <i>m g</i> sin <i>α</i>, &nbsp;<i>F</i><sub>N</sub> = <i>m g</i> cos <i>α</i>'], ['Haftet, solange', 'tan <i>α</i> ≤ <i>μ</i><sub>H</sub>'], ['Beschleunigung', '<i>a</i> = <i>g</i> (sin <i>α</i> − <i>μ</i><sub>G</sub> cos <i>α</i>)']],
  m: 'Der Klotz kippt nicht, und die Reibung hängt nicht von der Geschwindigkeit ab. Ist die Haftreibungszahl kleiner als die Gleitreibungszahl eingestellt, zählt für beide der größere Wert.',
  tips: [['Ohne Reibung zählt die Masse nicht', { mh: 0, mg: 0, m: 20 }], ['Stahl auf Eis', { mh: .03, mg: .015, a: 3 }], ['Knapp unter dem Grenzwinkel', { mh: .58, mg: .4, a: 30 }], ['Angestoßen, aber gebremst', { a: 10, mh: .5, mg: .4, v: 4 }]]
});

// ---------- Stoß ----------
VERSUCHE.push({
  id: 'stoss', n: 'Stoß zweier Wagen', einmal: 1,
  q: 'Was passiert mit Impuls und Energie, wenn zwei Wagen zusammenstoßen?',
  zieh: 'Oben die Fahrbahn, darunter der Fahrplan: Jede Zeile zeigt beide Wagen einen Moment später.',
  p: [R_('m1', 'Masse Wagen 1', 'm₁', 'kg', .1, 10, .1, 2), R_('v1', 'Geschwindigkeit Wagen 1', 'v₁', 'm/s', -5, 5, .1, 2), R_('m2', 'Masse Wagen 2', 'm₂', 'kg', .1, 10, .1, 1),
    R_('v2', 'Geschwindigkeit Wagen 2', 'v₂', 'm/s', -5, 5, .1, -1), R_('e', 'Stoßzahl (0 klebt, 1 federt)', 'k', '', 0, 1, .05, 1)],
  nach(P) { const M = P.m1 + P.m2, p = P.m1 * P.v1 + P.m2 * P.v2, d = P.v1 - P.v2; return [(p - P.m2 * d * P.e) / M, (p + P.m1 * d * P.e) / M]; },
  init(s, P) {
    s.b1 = .42 * Math.cbrt(P.m1); s.b2 = .42 * Math.cbrt(P.m2); s.x1 = -2; s.x2 = 2; s.v1 = P.v1; s.v2 = P.v2; s.nach = this.nach(P);
    s.tc = P.v1 > P.v2 ? (4 - (s.b1 + s.b2) / 2) / (P.v1 - P.v2) : Infinity;
    const raus = (x, v) => v > 0 ? (3.9 - x) / v : v < 0 ? (-3.9 - x) / v : Infinity;
    let T = Math.min(raus(-2, P.v1), raus(2, P.v2)); if (s.tc < T) T = s.tc + Math.min(raus(-2 + P.v1 * s.tc, s.nach[0]), raus(2 + P.v2 * s.tc, s.nach[1]));
    s.T = isFinite(T) ? T : 4; s.dr = s.T / 14; s.zeilen = [[-2, 2]]; s.nx = s.dr;
  },
  ort(s, P, t) { if (t <= s.tc) return [-2 + P.v1 * t, 2 + P.v2 * t]; const q = t - s.tc; return [-2 + P.v1 * s.tc + s.nach[0] * q, 2 + P.v2 * s.tc + s.nach[1] * q]; },
  step(s, P, dt) {
    s.t = Math.min(s.T, s.t + dt); [s.x1, s.x2] = this.ort(s, P, s.t); if (s.t >= s.tc) [s.v1, s.v2] = s.nach;
    while (s.nx <= s.t + 1e-9 && s.zeilen.length < 15) { s.zeilen.push(this.ort(s, P, s.nx)); s.nx += s.dr; }
    if (s.t >= s.T) s.done = 1;
  },
  draw(g, s, P) {
    const S = g.w / 8.8, X = x => g.w / 2 + x * S, y = Math.max(g.h * .34, 88), hoch = m => Math.min(g.h * .2, y - 48, 26 + 17 * Math.cbrt(m));
    const wagen = (x, b, m, f, n, v) => {
      const h = hoch(m), r = Math.min(7, h * .16); g.kasten(X(x - b / 2), y - h, b * S, h - r, { f, w: 2.5, c: g.kante, r: 3 });
      for (const q of [-.28, .28]) g.kreis(X(x + b * q), y - r, r, { f: g.ink, w: 1.5, c: g.kante });
      g.text(n, X(x), y - r / 2 - h / 2, { halo: false, b: 700, s: 17, c: f === g.hi ? g.aufHi : g.bg }); g.pfeil(X(x), y - h - 14, v * S * .35, 0, { w: 3.5 });
      g.text(z(v) + ' m/s', X(x), y - h - 32, { s: 15, b: 600, rand: 1 });
    };
    g.kasten(0, y, g.w, 5, { f: g.ink });
    wagen(s.x1, s.b1, P.m1, g.ink, '1', s.v1); wagen(s.x2, s.b2, P.m2, g.hi, '2', s.v2);
    const y0 = y + 24, dz = (g.h - y0 - 8) / 14.5, hz = Math.min(12, dz * .62);
    s.zeilen.forEach(([a, b], i) => { const yy = y0 + i * dz; g.kasten(X(a - s.b1 / 2), yy, s.b1 * S, hz, { f: g.ink }); g.kasten(X(b - s.b2 / 2), yy, s.b2 * S, hz, { f: g.hi, w: 1.2, c: g.kante }); });
    if (isFinite(s.tc) && s.t > s.tc) { const yy = y0 + s.tc / s.dr * dz + hz / 2; g.linie(0, yy, g.w, yy, { w: 1.2, dash: [3, 5], a: .7 }); g.text('Stoß nach ' + z(s.tc) + ' s', 12, yy - 10, { al: 'left', s: 13 }); }
    if (!isFinite(s.tc)) g.text('Diese Wagen treffen sich nicht', g.w / 2, g.h * .7, { s: 20, b: 700 });
  },
  win: s => s.T,
  out(s, P) { const E = (a, b) => .5 * P.m1 * a * a + .5 * P.m2 * b * b, vor = E(P.v1, P.v2), n = isFinite(s.tc) ? E(...s.nach) : vor, [a, b] = isFinite(s.tc) ? s.nach : [P.v1, P.v2]; return [['Wagen 1 danach', 'v₁′', a, 'm/s'], ['Wagen 2 danach', 'v₂′', b, 'm/s'], ['Gesamtimpuls', 'p', P.m1 * P.v1 + P.m2 * P.v2, 'kg·m/s'], ['Bewegungsenergie vorher', 'E', vor, 'J'], ['Bewegungsenergie nachher', 'E′', n, 'J'], ['Verloren, z. B. als Wärme', '', vor ? 100 * (1 - n / vor) : 0, '%', 1]]; },
  gr: [{ n: 'Impuls', u: 'kg·m/s', y: [['Wagen 1', (s, P) => P.m1 * s.v1], ['Wagen 2', (s, P) => P.m2 * s.v2], ['Summe', (s, P) => P.m1 * s.v1 + P.m2 * s.v2]] },
    { n: 'Bewegungsenergie', u: 'J', y: [['Wagen 1', (s, P) => .5 * P.m1 * s.v1 ** 2], ['Wagen 2', (s, P) => .5 * P.m2 * s.v2 ** 2], ['Summe', (s, P) => .5 * P.m1 * s.v1 ** 2 + .5 * P.m2 * s.v2 ** 2]] }],
  f: [['Impuls bleibt erhalten', '<i>m</i>₁<i>v</i>₁ + <i>m</i>₂<i>v</i>₂ = <i>m</i>₁<i>v</i>₁′ + <i>m</i>₂<i>v</i>₂′'], ['Stoßzahl', `<i>k</i> = ${fr('<i>v</i>₂′ − <i>v</i>₁′', '<i>v</i>₁ − <i>v</i>₂')}`], ['Bewegungsenergie', '<i>E</i> = ½ <i>m v</i>²']],
  m: 'Gerader Stoß ohne Reibung auf der Bahn. Der Stoß selbst dauert hier keine Zeit.',
  tips: [['Gleiche Massen tauschen die Geschwindigkeit', { m1: 2, m2: 2, v1: 3, v2: 0 }], ['Schwer trifft leicht', { m1: 10, m2: .5, v1: 2, v2: 0 }], ['Auffahrunfall: beide verkeilen sich', { m1: 2, m2: 2, v1: 3, v2: 0, e: 0 }], ['Frontal, und alles steht', { m1: 2, m2: 2, v1: 2, v2: -2, e: 0 }]]
});

// ---------- Auftrieb ----------
const AUF = { A: .6 * .3, W: .36 }; // Beckenfläche in m², Wasserstand ohne Körper in m
function pegel(y, a) { const q = a * a, V = AUF.A * AUF.W; let l = V / AUF.A; if (l > y) { l = (V - q * y) / (AUF.A - q); if (l - y > a) l = (V + q * a) / AUF.A; } return { l, t: klemm(l - y, 0, a) }; }
VERSUCHE.push({
  id: 'auftrieb', n: 'Auftrieb', live: 1,
  q: 'Schwimmt, schwebt oder sinkt der Würfel?', zieh: 'Den Würfel greifen und unter Wasser drücken.',
  p: [R_('r', 'Dichte des Würfels', 'ρ_K', 'kg/m³', 50, 3000, 10, 600), R_('f', 'Dichte der Flüssigkeit', 'ρ_F', 'kg/m³', 600, 1500, 10, 1000), R_('a', 'Kantenlänge', 'a', 'cm', 5, 20, .5, 13), R_('g', 'Fallbeschleunigung', 'g', 'm/s²', .5, 25, .01, 9.81)],
  init(s) { s.y = .4; s.v = 0; s.p = pegel(s.y, .13); },
  step(s, P, dt) {
    const a = P.a / 100, V = a ** 3, m = P.r * V;
    if (s.halt) { s.t += dt; s.p = pegel(s.y, a); return; }
    teil(dt, .001, h => {
      const p = pegel(s.y, a), nass = p.t / a, F = -m * P.g + P.f * a * a * p.t * P.g - nass * (.6 * P.f * a * a * s.v * Math.abs(s.v) + .35 * P.f * a * a * s.v);
      s.v += F / m * h; s.y += s.v * h; if (s.y < 0) { s.y = 0; s.v = 0; } s.t += h;
    }); s.p = pegel(s.y, a);
  },
  draw(g, s, P) {
    const a = P.a / 100, S = Math.min((g.w - 48) / .74, (g.h - 40) / .6), x0 = g.w / 2 - .3 * S, y0 = g.h - 24, Y = v => y0 - v * S; s.p = pegel(s.y, a);
    g.kasten(x0, Y(s.p.l), .6 * S, s.p.l * S, { f: g.wasser }); g.linie(x0, Y(s.p.l), x0 + .6 * S, Y(s.p.l), { w: 2.5 });
    g.pfad([[x0, Y(.5)], [x0, y0], [x0 + .6 * S, y0], [x0 + .6 * S, Y(.5)]], { w: 6 });
    for (let c = 0; c <= 45; c += 5) { g.linie(x0 + 3, Y(c / 100), x0 + (c % 10 ? 9 : 15), Y(c / 100), { w: 1.5 }); if (c && c % 10 === 0) g.text(c + ' cm', x0 + 20, Y(c / 100), { al: 'left', s: 13, halo: false }); }
    const b = a * S, x = g.w / 2 - b / 2, y = Y(s.y) - b; s.box = [x, y, b, S, y0];
    g.kasten(x, y, b, b, { f: g.grau, w: 3, c: g.kante }); if (s.p.t > 0 && s.p.t < a) { g.c.save(); g.kasten(x + 1.5, Y(s.p.l), b - 3, s.p.t * S - 1.5, { f: g.kante, fa: .2 }); g.c.restore(); }
    const G = P.r * a ** 3 * P.g, F = P.f * a * a * s.p.t * P.g, L = Math.min(g.h * .24, 100) / Math.max(G, P.f * a ** 3 * P.g), mx = g.w / 2;
    g.pfeil(mx - 7, y + b / 2, 0, G * L, { w: 4, l: 'F_G', halo: false }); g.pfeil(mx + 7, y + b / 2, 0, -F * L, { w: 4, l: 'F_A', halo: false });
  },
  hit: (s, P, x, y) => { const b = s.box; return b && x > b[0] - 12 && x < b[0] + b[2] + 12 && y > b[1] - 12 && y < b[1] + b[2] + 12 ? 'k' : null; },
  drag(s, P, x, y) { const b = s.box; s.halt = 1; s.v = 0; s.y = klemm((b[4] - y - b[2] / 2) / b[3], 0, .5 - P.a / 200); s.p = pegel(s.y, P.a / 100); }, drop(s) { s.halt = 0; }, win: 6,
  out(s, P) { const a = P.a / 100, V = a ** 3; return [['Gewichtskraft', 'F_G', P.r * V * P.g, 'N'], ['Auftriebskraft', 'F_A', P.f * a * a * s.p.t * P.g, 'N'], ['Eingetaucht', '', 100 * s.p.t / a, '%', 1], ['In Ruhe eingetaucht', '', Math.min(100, 100 * P.r / P.f), '%', 1], ['Verdrängte Flüssigkeit', 'V', a * a * s.p.t * 1e6, 'cm³', 0], ['Der Würfel', '', P.r < P.f ? 'schwimmt' : P.r > P.f ? 'sinkt' : 'schwebt', '']]; },
  gr: [{ n: 'Kräfte', u: 'N', y: [['Auftrieb', (s, P) => P.f * (P.a / 100) ** 2 * s.p.t * P.g], ['Gewicht', (s, P) => P.r * (P.a / 100) ** 3 * P.g]] }, { n: 'Höhe der Unterkante', u: 'cm', y: [['Höhe', s => s.y * 100]] }],
  f: [['Archimedes', '<i>F</i><sub>A</sub> = <i>ρ</i><sub>F</sub> · <i>g</i> · <i>V</i><sub>verdrängt</sub>'], ['Schwimmt, wenn', '<i>ρ</i><sub>K</sub> &lt; <i>ρ</i><sub>F</sub>'], ['Eingetauchter Anteil', fr('<i>V</i><sub>verdrängt</sub>', '<i>V</i>') + ' = ' + fr('<i>ρ</i><sub>K</sub>', '<i>ρ</i><sub>F</sub>')]],
  m: 'Der Würfel bleibt aufrecht. Die Reibung im Wasser ist nur grob angesetzt und bestimmt, wie schnell das Auf und Ab abklingt, nicht wo der Würfel endet. Das Becken ist 60 × 30 cm groß.',
  tips: [['Eis in Wasser: rund ein Zehntel schaut heraus', { r: 917 }], ['Fichtenholz', { r: 470 }], ['Ei in Salzwasser', { r: 1080, f: 1180, a: 5 }], ['Aluminium geht unter', { r: 2700, a: 10 }]]
});

// ---------- Planetenbahn ----------
const AEJ = 4.74047; // 1 AE pro Jahr in km/s
function bahn(P) {
  const mu = 4 * Math.PI ** 2 * P.M, v = P.v / AEJ, r = P.r, E = v * v / 2 - mu / r, l = r * v, e = Math.sqrt(Math.max(0, 1 + 2 * E * l * l / mu ** 2)), geb = E < -1e-6, a = -mu / (2 * E);
  return { mu, v, e, geb, a, T: geb ? TAU * Math.sqrt(a ** 3 / mu) : Infinity, b: geb ? a * Math.sqrt(Math.max(0, 1 - e * e)) : 0, innen: v * v < mu / r };
}
VERSUCHE.push({
  id: 'orbit', n: 'Planetenbahn',
  q: 'Kreis, Ellipse oder Flucht: Wovon hängt die Bahn ab?', zieh: 'Der Planet startet rechts und fliegt nach oben. Die Bilder liegen je 1/24 Umlauf auseinander.',
  p: [R_('M', 'Masse des Sterns', 'M', 'Sonnen', .2, 3, .05, 1), R_('r', 'Startabstand', 'r₀', 'AE', .2, 3, .01, 1.4), R_('v', 'Startgeschwindigkeit', 'v₀', 'km/s', 3, 80, .1, 17), S_('fl', 'Gleiche Zeit, gleiche Fläche', 1)],
  init(s, P) { s.b = bahn(P); s.y = [P.r, 0, 0, s.b.v]; s.tr = [[P.r, 0]]; s.im = [[P.r, 0]]; s.nr = 0; s.sek = [{ n: 0, p: [[P.r, 0]] }]; s.di = s.b.geb ? s.b.T / 24 : P.r / s.b.v / 4; s.nx = s.di; s.rate = s.b.geb ? s.b.T / 9 : P.r / s.b.v / 1.2; },
  step(s, P, dt) {
    const mu = s.b.mu, f = y => { const q = -mu / Math.hypot(y[0], y[1]) ** 3; return [y[2], y[3], q * y[0], q * y[1]]; };
    let rest = dt; while (rest > 0) {
      const r = Math.hypot(s.y[0], s.y[1]); if (r < .012) { s.done = 1; s.crash = 1; return; } if (r > 14 * P.r) { s.done = 1; return; }
      const h = Math.min(rest, .02 * Math.sqrt(r ** 3 / mu), Math.max(1e-7, s.nx - s.t)); s.y = rk4(s.y, f, h); s.t += h; rest -= h; const p = [s.y[0], s.y[1]];
      s.sek[s.sek.length - 1].p.push(p); if (s.t >= s.nx - 1e-7) { s.im.push(p); if (s.im.length > 24) s.im.shift(); s.nx += s.di; if (++s.nr % 2 === 0) { s.sek.push({ n: s.nr / 2, p: [p] }); if (s.sek.length > 12) s.sek.shift(); } }
    }
    s.tr.push([s.y[0], s.y[1]]); if (s.tr.length > 900) s.tr.shift();
  },
  draw(g, s, P) {
    const b = s.b, r = P.r; let x1, x2, h;
    if (b.geb) { const q = Math.min(2 * b.a - r, 9 * r); x1 = -q; x2 = r; h = Math.min(b.b, 5 * r); } else { x1 = -4.5 * r; x2 = r; h = 3 * r; }
    const S = Math.min((g.w - 70) / (x2 - x1), (g.h - 56) / (2 * h)), cx = g.w / 2 - (x1 + x2) / 2 * S, cy = b.geb ? g.h / 2 : g.h * .7, px = ([x, y]) => [cx + x * S, cy - y * S];
    if (b.geb) { const m = r - b.a, p = []; for (let i = 0; i <= 120; i++) p.push(px([m + b.a * Math.cos(i / 120 * TAU), b.b * Math.sin(i / 120 * TAU)])); g.pfad(p, { w: 1.5, dash: [3, 6], a: .7 }); }
    if (P.fl && b.geb) for (const { n, p } of s.sek) g.pfad([[cx, cy], ...p.map(px)], { zu: 1, f: n % 2 ? g.hi : g.ink, fa: n % 2 ? .75 : .16, w: 0 });
    if (!b.geb) g.pfad(s.tr.map(px), { w: 2 }); for (const p of s.im) g.kreis(...px(p), 5, { f: g.hi, w: 1.5, c: g.kante });
    g.kreis(cx, cy, 15 + 4 * P.M, { f: g.ink }); g.text('Stern', cx, cy + 32 + 4 * P.M, { s: 13 });
    const [x, y] = px(s.y), q = Math.min(g.w, g.h) * .16 / b.v; g.pfeil(x, y, klemm(s.y[2] * q, -160, 160), klemm(-s.y[3] * q, -160, 160), { w: 3 }); g.kreis(x, y, 9, { f: g.ink, w: 2, c: g.bg });
    const st = schritt(g.w / S, 6); g.linie(16, g.h - 18, 16 + st * S, g.h - 18, { w: 4 }); g.text(z(st, stellen(st)) + ' AE', 16, g.h - 34, { al: 'left', s: 13 });
    if (s.crash) g.text('In den Stern gestürzt', g.w / 2, 26, { s: 20, b: 700 }); else if (!b.geb) g.text('Entkommt', g.w / 2, 26, { s: 20, b: 700 });
  },
  tf: t => z(t) + ' Jahre', tu: 'Jahre', win: s => s.b.geb ? s.b.T * 1.5 : s.di * 40,
  out(s, P) { const b = s.b; return [['Umlaufzeit', 'T', b.geb ? b.T : 'keine', b.geb ? 'Jahre' : ''], ['Große Halbachse', 'a', b.geb ? b.a : 'offen', b.geb ? 'AE' : ''], ['Exzentrizität', 'e', b.e, '', 3], ['Abstand', 'r', Math.hypot(s.y[0], s.y[1]), 'AE'], ['Geschwindigkeit', 'v', Math.hypot(s.y[2], s.y[3]) * AEJ, 'km/s', 1], ['Für eine Kreisbahn', 'v_K', Math.sqrt(b.mu / P.r) * AEJ, 'km/s', 1], ['Zur Flucht', 'v_F', Math.sqrt(2 * b.mu / P.r) * AEJ, 'km/s', 1]]; },
  gr: [{ n: 'Geschwindigkeit', u: 'km/s', y: [['v', s => Math.hypot(s.y[2], s.y[3]) * AEJ]] }, { n: 'Abstand', u: 'AE', y: [['r', s => Math.hypot(s.y[0], s.y[1])]] }],
  f: [['Gravitation', `<i>F</i> = <i>G</i> ${fr('<i>M m</i>', '<i>r</i>²')}`], ['3. Kepler-Gesetz', `${fr('<i>T</i>²', '<i>a</i>³')} = ${fr('4π²', '<i>G M</i>')}`], ['Kreisbahn und Flucht', `<i>v</i><sub>K</sub> = ${wz(fr('<i>G M</i>', '<i>r</i>'))}, &nbsp;<i>v</i><sub>F</sub> = √2 · <i>v</i><sub>K</sub>`]],
  m: 'Der Stern ruht, weil er viel schwerer ist als der Planet. Stern und Planet sind nicht maßstäblich gezeichnet. 1 AE ist der Abstand Erde–Sonne.',
  tips: [['Die Erde: fast ein Kreis', { r: 1, v: 29.8 }], ['Merkur im sonnennächsten Punkt', { r: .31, v: 59 }], ['Kometenbahn', { r: 3, v: 5 }], ['Fluchtgeschwindigkeit überschritten', { r: 1, v: 44 }]]
});

// ---------- Fadenpendel ----------
const agm = (a, b) => { for (let i = 0; i < 20; i++) [a, b] = [(a + b) / 2, Math.sqrt(a * b)]; return a; };
VERSUCHE.push({
  id: 'pendel', n: 'Fadenpendel',
  q: 'Wovon hängt die Schwingungsdauer ab, und wovon nicht?', zieh: 'Die Kugel greifen und loslassen.',
  p: [R_('L', 'Fadenlänge', 'L', 'm', .1, 5, .05, 1), R_('a', 'Auslenkung', 'φ₀', '°', 1, 175, 1, 40), R_('m', 'Masse', 'm', 'kg', .05, 5, .05, .5), R_('g', 'Fallbeschleunigung', 'g', 'm/s²', .5, 25, .01, 9.81), R_('d', 'Dämpfung', 'δ', '1/s', 0, 1, .01, 0), S_('kr', 'Kräfte zeigen', 0)],
  init(s, P) { s.y = [P.a * RAD, 0]; s.im = []; s.nx = 0; s.T = null; s.tn = null; s.dt = Math.sqrt(P.L / P.g) * .3; },
  step(s, P, dt) {
    const f = y => [y[1], -P.g / P.L * Math.sin(y[0]) - 2 * P.d * y[1]];
    teil(dt, .002, h => { const o = s.y; s.y = rk4(o, f, h); s.t += h; if (o[0] < 0 && s.y[0] >= 0) { const t = s.t - h * s.y[0] / (s.y[0] - o[0]); if (s.tn != null) s.T = t - s.tn; s.tn = t; } if (s.t >= s.nx) { s.im.push(s.y[0]); if (s.im.length > 16) s.im.shift(); s.nx += s.dt; } });
  },
  draw(g, s, P) {
    const weit = P.a > 80, X = g.w / 2, Y = weit ? g.h / 2 : 22, mx = Math.min(weit ? g.h / 2 - 30 : g.h - 62, (g.w / 2 - 26) / Math.min(1, Math.sin(Math.min(P.a, 90) * RAD))), l = mx * (.4 + .6 * Math.sqrt(P.L / 5)), R = 9 + 9 * Math.cbrt(P.m);
    const q = a => [X + l * Math.sin(a), Y + l * Math.cos(a)]; s.geo = [X, Y]; s.kugel = [...q(s.y[0]), R];
    g.kasten(X - 60, Y - 9, 120, 7, { f: g.ink }); g.linie(X, Y, X, Y + l + 26, { w: 1.2, dash: [3, 5] }); g.bogen(X, Y, l, Math.PI / 2 - P.a * RAD, Math.PI / 2 + P.a * RAD, { w: 1.2, dash: [2, 6] });
    s.im.forEach((a, i) => { const [x, y] = q(a), al = .15 + .6 * i / 16; g.linie(X, Y, x, y, { w: 1, a: al * .6 }); g.kreis(x, y, R * .8, { f: g.hi, fa: al, w: 1.2, c: g.kante, a: al }); });
    const [x, y] = q(s.y[0]); g.linie(X, Y, x, y, { w: 2.5 }); g.kreis(x, y, R, { f: g.ink });
    if (P.kr) { const L = Math.min(80, g.h * .2), c = Math.cos(s.y[0]), n = Math.sin(s.y[0]), FZ = c + P.L * s.y[1] ** 2 / P.g; g.pfeil(x, y, 0, L, { l: 'F_G' }); g.pfeil(x, y, -n * FZ * L, -c * FZ * L, { l: 'F_S' }); g.pfeil(x, y, -n * c * L, n * n * L, { w: 4.5, l: 'F_R' }); }
    const m = s.y[0] / 2; if (Math.abs(s.y[0]) > .12) g.text(z(Math.abs(((s.y[0] / RAD + 180) % 360 + 360) % 360 - 180), 0) + '°', X + 62 * Math.sin(m), Y + 62 * Math.cos(m), { b: 600, s: 15 });
  },
  hit: (s, P, x, y) => s.kugel && Math.hypot(x - s.kugel[0], y - s.kugel[1]) < s.kugel[2] + 18 ? 'k' : null,
  drag(s, P, x, y, h, set) { const a = Math.atan2(x - s.geo[0], y - s.geo[1]); set({ a: Math.max(1, Math.min(175, Math.abs(a / RAD))) }); s.y = [a, 0]; }, drop: 'play', win: (s, P) => 4 * TAU * Math.sqrt(P.L / P.g),
  out(s, P) { const T0 = TAU * Math.sqrt(P.L / P.g); return [['Schwingungsdauer gemessen', 'T', s.T, 's', 3], ['Formel für kleine Winkel', 'T₀', T0, 's', 3], ['Exakt für diese Auslenkung', '', T0 / agm(1, Math.cos(P.a * RAD / 2)), 's', 3], ['Winkel', 'φ', s.y[0] / RAD, '°', 1], ['Geschwindigkeit', 'v', Math.abs(P.L * s.y[1]), 'm/s']]; },
  gr: [{ n: 'Winkel', u: '°', y: [['φ', s => s.y[0] / RAD]] }, { n: 'Energie', u: 'J', y: [['Bewegung', (s, P) => .5 * P.m * (P.L * s.y[1]) ** 2], ['Lage', (s, P) => P.m * P.g * P.L * (1 - Math.cos(s.y[0]))], ['Summe', (s, P) => .5 * P.m * (P.L * s.y[1]) ** 2 + P.m * P.g * P.L * (1 - Math.cos(s.y[0]))]] }],
  f: [['Kleine Winkel', `<i>T</i>₀ = 2π ${wz(fr('<i>L</i>', '<i>g</i>'))}`], ['Rückstellkraft', '<i>F</i><sub>R</sub> = <i>m g</i> sin <i>φ</i>'], ['Bewegungsgleichung', `<i>φ</i>″ = −${fr('<i>g</i>', '<i>L</i>')} sin <i>φ</i> − 2<i>δ φ</i>′`]],
  m: 'Der Faden ist masselos und bleibt auch über 90° gespannt, wie eine dünne Stange. Seine Länge ist auf dem Bild gestaucht, damit 10 cm und 5 m beide Platz haben. Der exakte Wert gilt ohne Dämpfung.',
  tips: [['Masse verdoppeln: T bleibt gleich', { m: 1 }], ['Vierfache Länge, doppelte Dauer', { L: 4 }], ['Sekundenpendel: eine Sekunde je Halbschwingung', { L: 1, a: 5 }], ['Große Auslenkung: Die Formel reicht nicht mehr', { a: 160 }]]
});
