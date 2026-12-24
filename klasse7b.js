// Klasse 7, zweiter Teil: Sehvorgang, Lochkamera, Reibungselektrizität, Wirkungen des Stroms, Masse und Volumen, Erdfeld
const SEHB = [330, 250, 40], SEHL = [110, 95];
V_({
  id: 'sehen', n: 'Wie wir sehen', q: 'Warum sehen wir Dinge, die selbst nicht leuchten?', zieh: 'Das Auge verschieben. Es sieht nur, was Licht hineinschickt.', vor: 3.5, tf: () => '',
  p: [W_('o', 'Gegenstand', [[0, 'Heller Ball'], [1, 'Schwarzer Ball'], [2, 'Reflektor'], [3, 'Spiegelnde Kugel']], 0), S_('an', 'Lampe an', 1), S_('br', 'Brett zwischen Lampe und Auge', 0)], zusatz: { x: 545, y: 130 },
  init(s) { s.q = []; s.n = 0; s.b = 0; },
  // Anteil des Lichts, das der Gegenstand Richtung Auge schickt (heller Ball, von der Lampe aus gesehen = 100 %)
  hell(P) { if (!P.an) return 0; const [x, y] = SEHB, a = Math.atan2(SEHL[1] - y, SEHL[0] - x), b = Math.atan2(P.zu.y - y, P.zu.x - x), w = Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))); return P.o === 0 ? 100 * (1 + Math.cos(w)) / 2 : P.o === 1 ? 4 * (1 + Math.cos(w)) / 2 : P.o === 2 ? 100 * Math.exp(-((w / RAD / 9) ** 2)) * 8 : 100 * .25; },
  brett: P => { const x = (SEHL[0] + P.zu.x) / 2, y = (SEHL[1] + P.zu.y) / 2, l = Math.hypot(P.zu.x - SEHL[0], P.zu.y - SEHL[1]) || 1; return [x, y, -(P.zu.y - SEHL[1]) / l, (P.zu.x - SEHL[0]) / l]; },
  step(s, P, dt) {
    s.t += dt; s.b = Math.max(0, s.b - dt * 1.4); if (P.an) s.n += dt * 60; const [bx, by, br] = SEHB, zB = Math.atan2(by - SEHL[1], bx - SEHL[0]);
    while (s.n > 1) { s.n--; const a = Math.random() < .42 ? zB + (Math.random() - .5) * .34 : Math.random() * TAU; s.q.push({ x: SEHL[0] + 26 * Math.cos(a), y: SEHL[1] + 26 * Math.sin(a), a, k: 0 }); }
    const B = P.br ? this.brett(P) : null; teil(dt, .012, h => { for (const q of s.q) { if (q.weg) continue; const ax = q.x, ay = q.y; q.x += 300 * h * Math.cos(q.a); q.y += 300 * h * Math.sin(q.a);
      if (B) { const d0 = (ax - B[0]) * -B[3] + (ay - B[1]) * B[2], d1 = (q.x - B[0]) * -B[3] + (q.y - B[1]) * B[2], l = (q.x - B[0]) * B[2] + (q.y - B[1]) * B[3]; if (d0 * d1 < 0 && Math.abs(l) < 34) q.weg = 1; }
      if (Math.hypot(q.x - P.zu.x, q.y - P.zu.y) < 20) { q.weg = 1; if (q.k) s.b = Math.min(1, s.b + .35); }
      if (!q.k && Math.hypot(q.x - bx, q.y - by) < br) { const n = Math.atan2(q.y - by, q.x - bx); q.k = 1; if (P.o === 1 && Math.random() > .05) q.weg = 1; q.a = P.o === 2 ? q.a + Math.PI + normal() * .07 : P.o === 3 ? 2 * n - q.a + Math.PI : n + Math.asin(Math.random() * 1.98 - .99); q.x = bx + (br + 1) * Math.cos(n); q.y = by + (br + 1) * Math.sin(n); }
      if (q.x < -20 || q.x > 660 || q.y < -20 || q.y > 420) q.weg = 1; } }); s.q = s.q.filter(q => !q.weg);
  },
  draw(g, s, P) {
    const [bx, by, br] = SEHB; for (const q of s.q) g.linie(q.x - 15 * Math.cos(q.a), q.y - 15 * Math.sin(q.a), q.x, q.y, { w: q.k ? 2.6 : 1.4, c: q.k ? (P.o === 2 ? g.rot : g.licht) : g.gelb });
    g.lampe(...SEHL, 20, P.an ? 1 : 0); const f = !P.an ? misch(g.bg, '#ffffff', .12) : ['#ffffff', '#23252f', '#d8261c', '#aeb7c9'][P.o]; g.kreis(bx, by, br, { f, w: 2 }); if (P.an && P.o !== 1) { const a = Math.atan2(SEHL[1] - by, SEHL[0] - bx); g.c.save(); g.c.beginPath(); g.c.arc(bx, by, br - 1, a + Math.PI / 2, a - Math.PI / 2); g.c.clip(); g.kreis(bx, by, br, { f: '#000000', fa: .42 }); g.c.restore(); } g.kasten(bx - 30, by + br, 60, 8, { f: g.grau }); g.linie(bx, by + br + 8, bx, 400, { w: 5, c: g.grau });
    if (P.br) { const B = this.brett(P); g.linie(B[0] - B[2] * 34, B[1] - B[3] * 34, B[0] + B[2] * 34, B[1] + B[3] * 34, { w: 7, c: g.stahl }); }
    auge(g, P.zu.x, P.zu.y, Math.atan2(by - P.zu.y, bx - P.zu.x), 22); const h = this.hell(P); g.text(!P.an ? 'Ohne Licht sieht man nichts' : h > 100 ? 'Der Gegenstand strahlt hell' : h > 12 ? 'Der Gegenstand ist gut zu sehen' : h > 1.5 ? 'Der Gegenstand ist kaum zu sehen' : 'Kein Licht vom Gegenstand trifft das Auge', 320, 24, { s: 17, b: 600 });
  },
  hit: (s, P, x, y) => Math.hypot(x - P.zu.x, y - P.zu.y) < 40 ? 'a' : null, drag(s, P, x, y) { x = klemm(x, 26, 614); y = klemm(y, 46, 374); const d = Math.hypot(x - SEHB[0], y - SEHB[1]), e = Math.hypot(x - SEHL[0], y - SEHL[1]); if (d < 70) { x = SEHB[0] + (x - SEHB[0]) / d * 70; y = SEHB[1] + (y - SEHB[1]) / d * 70; } if (e < 52) { x = SEHL[0] + (x - SEHL[0]) / e * 52; y = SEHL[1] + (y - SEHL[1]) / e * 52; } P.zu.x = x; P.zu.y = y; },
  out(s, P) { return [['Licht vom Gegenstand ins Auge', '', this.hell(P), '%', 0]]; },
  m: '100 % ist das Licht eines hellen Balls, den man von der Lampe aus betrachtet. Der Schwarze wirft 4 % zurück. Vom Licht sind nur einzelne Bündel gezeichnet, in Wirklichkeit ist es überall.',
  tips: [['Dunkle Kleidung sieht man schlecht', { o: 1 }], ['Reflektor: hell nur nahe am Scheinwerfer', { o: 2, zu: { x: 110, y: 170 } }], ['Lampe verdeckt, Ball trotzdem sichtbar', { br: 1 }], ['Lampe aus', { an: 0 }]]
});

V_({
  id: 'lochkamera', n: 'Lochkamera', q: 'Warum steht das Bild auf dem Kopf?', still: 1, zieh: 'Rechts sieht man den Schirm von vorn. Die Kerze lässt sich verschieben.',
  p: [R_('g', 'Abstand der Kerze', 'g', 'cm', 10, 36, .5, 24), R_('b', 'Länge der Kamera', 'b', 'cm', 5, 20, .5, 12), R_('G', 'Höhe der Kerze', 'G', 'cm', 4, 14, .5, 12), R_('d', 'Durchmesser des Lochs', 'd', 'mm', .5, 12, .5, 2)],
  draw(g, s, P) {
    const S = 8, X = 325, Y = 205, l = P.d / 10 * S / 2, h = P.G * S / 2, xk = X - P.g * S, xs = X + P.b * S, B = P.G * P.b / P.g * S, bl = (q, e) => q + (e - q) * (P.g + P.b) / P.g;
    for (const [q, f] of [[Y - h, '#ffb52e'], [Y + h, g.blau]]) { const a = bl(q, Y - l), b = bl(q, Y + l); g.pfad([[xk, q], [X, Y - l], [xs, a], [xs, b], [X, Y + l]], { zu: 1, f, fa: .45, w: 0 }); g.pfad([[xk, q], [X, Y - l], [xs, a]], { w: 1.6, c: f }); g.pfad([[xk, q], [X, Y + l], [xs, b]], { w: 1.6, c: f }); }
    kerze(g, xk, Y + h, P.G * S); g.linie(X, 55, X, Y - Math.max(l, 1.2), { w: 5 }); g.linie(X, Y + Math.max(l, 1.2), X, 355, { w: 5 }); g.linie(X, 55, xs, 55, { w: 5 }); g.linie(X, 355, xs, 355, { w: 5 }); g.linie(xs, 55, xs, 355, { w: 5, c: g.matt });
    const u = P.d / 10 * S * (P.g + P.b) / P.g, H = klemm(.25 + P.d * P.d / 14, 0, 1), x = 566; g.c.save(); g.c.beginPath(); g.c.rect(x - 58, 55, 116, 300); g.flaeche('#05070f'); g.c.clip(); const n = u > 3 ? 26 : 1; for (let i = 0; i < n; i++) { const r = u / 2 * Math.sqrt((i + .5) / n), a = i * 2.4; kerze(g, x + r * Math.cos(a) * (n > 1), Y - B / 2 + r * Math.sin(a) * (n > 1), B, -1, { a: H * (n > 1 ? .085 : 1), w: 0 }); } g.c.restore(); g.kasten(x - 58, 55, 116, 300, { w: 1.5 });
    g.text('Kerze', xk, 32, { s: 15 }); g.text('Kamera', (X + xs) / 2, 32, { s: 15 }); g.text('Schirm', x, 32, { s: 15 }); g.linie(xk, 376, xs, 376, { w: 1.4 }); for (const q of [xk, X, xs]) g.linie(q, 371, q, 381, { w: 1.4 }); g.text(`${z(P.g, 1)} cm`, (xk + X) / 2, 363, { s: 15 }); g.text(`${z(P.b, 1)} cm`, (X + xs) / 2, 392, { s: 15 });
  },
  hit: (s, P, x, y) => Math.abs(x - 325 + P.g * 8) < 30 && Math.abs(y - 205) < P.G * 4 + 20 ? 'k' : null, drag: (s, P, x, y, h, setze) => setze({ g: (325 - x) / 8 }),
  out: (s, P) => [['Bildhöhe', 'B', P.G * P.b / P.g, 'cm', 1], ['Verkleinerung', 'B/G', P.b / P.g, '', 2], ['Breite eines Lichtflecks', '', P.d * (P.g + P.b) / P.g, 'mm', 1]],
  gr: [{ n: 'Bildhöhe bei verschiedenen Abständen', u: 'cm', xn: 'Abstand der Kerze', xu: 'cm', kurve: (s, P) => ({ x: [10, 36], s: [{ n: 'B', p: linie(x => P.G * P.b / x, 10, 36) }], m: [P.g, P.G * P.b / P.g, ''] }) }],
  f: [['Bildhöhe', `${fr('<i>B</i>', '<i>G</i>')} = ${fr('<i>b</i>', '<i>g</i>')}`]], m: 'Bei sehr kleinen Löchern wird das Bild in Wirklichkeit wieder unscharf, weil Licht gebeugt wird. Das kommt in Klasse 11.',
  tips: [['Kleines Loch: scharf, aber dunkel', { d: .5 }], ['Großes Loch: hell, aber unscharf', { d: 12 }], ['Kerze näher heran', { g: 12 }]]
});

V_({
  id: 'reibung', n: 'Ladung durch Reibung', q: 'Woher kommt die Ladung, wenn man einen Stab reibt?', einmal: 1, live: 0, zieh: 'Rot sind die Atomkerne, sie bleiben an ihrem Platz. Blau sind Elektronen.', vor: 2.6, tf: () => '',
  p: [W_('st', 'Stab und Tuch', [[0, 'Kunststoffstab und Wolle'], [1, 'Glasstab und Seide']], 0), R_('n', 'Wie oft reiben', '', 'mal', 1, 8, 1, 5)],
  k(s, P) { return Math.min(P.n, Math.floor(s.t / .55)); }, step(s, P, dt) { s.t += dt; if (s.t > P.n * .55 + 2) { s.t = P.n * .55 + 2; s.done = 1; } },
  draw(g, s, P) {
    const k = this.k(s, P), T = P.n * .55, weg = sanft(T, T + .7, s.t), cx = 320 - 150 * Math.cos(Math.min(s.t, T) / .55 * Math.PI), cy = 150 - 85 * weg, an = sanft(T + .7, T + 1.5, s.t), sg = P.st ? -1 : 1;
    g.kasten(70, 228, 500, 48, { f: P.st ? '#d5e6ea' : '#8d6f5a', w: 2, r: 8 }); const el = (x, y) => { g.kreis(x, y, 8, { f: g.blau, w: 0 }); g.linie(x - 4, y, x + 4, y, { c: '#ffffff', w: 1.6 }); }, pl = (x, y) => { g.kreis(x, y, 9, { f: g.rot, w: 0 }); g.linie(x - 4.5, y, x + 4.5, y, { c: '#ffffff', w: 1.6 }); g.linie(x, y - 4.5, x, y + 4.5, { c: '#ffffff', w: 1.6 }); };
    const nS = 12 + sg * k, nT = 12 - sg * k; for (let i = 0; i < 12; i++) pl(98 + i * 40, 262); for (let i = 0; i < nS; i++) el(i < 12 ? 114 + i * 40 : 134 + (i - 12) * 52, i < 12 ? 256 : 241);
    g.kasten(cx - 100, cy, 200, 76, { f: P.st ? '#e6c7dc' : '#c9d3b2', w: 2, r: 14 }); for (let i = 0; i < 12; i++) pl(cx - 80 + (i % 6) * 32, cy + 20 + 34 * Math.floor(i / 6)); for (let i = 0; i < nT; i++) el(i < 12 ? cx - 66 + (i % 6) * 32 - (i % 6 === 5 ? 0 : 0) : cx - 84 + (i - 12) * 24, i < 12 ? cy + 28 + 34 * Math.floor(i / 6) : cy + 40);
    for (let i = 0; i < 9; i++) { const x = 130 + i * 48, y = 372 - an * (372 - 288) * (k > i % 3 ? 1 : 0); drehen(g, x, y, i * .8 + an, 1, () => g.kasten(-7, -5, 14, 10, { f: '#ffffff', w: 1.4 })); }
    if (weg > .5) { g.text(P.st ? 'positiv' : 'negativ', 606, 252, { s: 16, b: 700, c: P.st ? g.rot : g.blau }); g.text(P.st ? 'negativ' : 'positiv', cx + (cx > 320 ? -140 : 140), cy + 38, { s: 16, b: 700, c: P.st ? g.blau : g.rot }); } g.text(an > .6 ? 'Der geladene Stab zieht Papierschnipsel an' : 'Papierschnipsel', 320, 392, { s: 15 });
  },
  out(s, P) { const k = this.k(s, P); return [['Elektronen am Stab', '', 12 + (P.st ? -k : k), '', 0], ['Elektronen am Tuch', '', 12 - (P.st ? -k : k), '', 0], ['Atomkerne je Körper', '', 12, '', 0], ['Elektronen zusammen', '', 24, '', 0]]; },
  m: 'Gezeichnet sind nur 12 Ladungen je Körper, und jeder rote Punkt steht für eine positive Elementarladung. In Wirklichkeit wechselt beim Reiben nur etwa eines von vielen Milliarden Elektronen den Körper.',
  tips: [['Kunststoff wird negativ', { st: 0, n: 6 }], ['Glas wird positiv', { st: 1, n: 6 }], ['Nur einmal reiben', { n: 1 }]]
});

// Temperatur eines Heizdrahts, bei der er so viel abgibt, wie der Strom liefert (Kanthal, Strahlung und Luftkühlung)
function drahtT(I, d) { const w = I * I * 1.4e-6 / (Math.PI * d * d / 4 * 1e-6) / (Math.PI * d * 1e-3); let a = 293, b = 6000; for (let i = 0; i < 40; i++) { const T = (a + b) / 2; .75 * 5.67e-8 * (T ** 4 - 293 ** 4) + 40 * (T - 293) < w ? a = T : b = T; } return a; }
V_({
  id: 'stromwirkung', n: 'Wärme und Licht durch Strom', q: 'Was macht der Strom mit einem Draht?', zieh: 'Die Stromstärke langsam erhöhen: Der Draht wird warm, länger und beginnt zu glühen.', vor: 4,
  p: [R_('I', 'Stromstärke', 'I', 'A', 0, 8, .1, 3), R_('d', 'Dicke des Drahts', 'd', 'mm', .2, .8, .05, .4)], btn: [['Neuen Draht einspannen', s => { s.ab = 0; s.T = 293; }]],
  init(s, P, alt) { s.T = alt?.T ?? 293; s.q = 0; s.ab = 0; }, step(s, P, dt) { s.t += dt; const I = s.ab ? 0 : P.I; s.T += (drahtT(I, P.d) - s.T) * dt * 1.3; s.q += I * 32 * dt; if (s.T > 1700) s.ab = 1; },
  draw(g, s, P) {
    const c = glut(s.T), dT = s.T - 293, h = 440 * Math.sqrt(3 * 14e-6 * dT / 8), w = 2 + P.d * 9, y0 = 120, p = linie(x => y0 + h * (1 - ((x - 300) / 220) ** 2), 80, 520, 40), hell = klemm((s.T - 800) / 900, 0, 1);
    g.pfad([[80, y0], [80, 330], [190, 330]], { w: 3.5 }); g.pfad([[520, y0], [520, 330], [410, 330]], { w: 3.5 }); g.linie(190, 330, 410, 330, { w: 3.5 }); if (s.ab) { g.pfad([[80, y0], [120, 135], [150, 175], [165, 230]], { w }); g.pfad([[520, y0], [482, 135], [452, 175], [437, 230]], { w }); g.text('Der Draht ist durchgebrannt', 300, 60, { s: 18, b: 700 }); }
    else { if (hell) for (const q of [30, 20, 12]) g.pfad(p, { w: w + q, c: '#ffb347', a: hell * .13 }); g.pfad(p, { w: w + 2.5 }); g.pfad(p, { w, c: c ?? g.grau }); g.linie(300, y0 + h, 300, y0 + h + 42, { w: 1.5 }); g.kasten(286, y0 + h + 42, 28, 24, { f: g.stahl }); }
    g.perlen([[80, y0], [80, 330], [520, 330], [520, y0]], -s.q, 26); for (const x of [80, 520]) g.kreis(x, y0, 7, { f: g.ink }); g.kasten(170, 306, 90, 48, { f: g.hi, w: 2.5 }); g.text('Netzgerät', 215, 330, { s: 14, b: 600, halo: false }); g.messer(400, 330, 'A', z(s.ab ? 0 : P.I, 1) + ' A', { dy: 32 });
    const T = s.T - 273, Y = v => 340 - v / 1400 * 260; g.kasten(578, 72, 18, 276, { f: g.hi, w: 2, r: 9 }); g.kasten(582, Y(klemm(T, 0, 1400)), 10, 345 - Y(klemm(T, 0, 1400)), { f: g.rot }); for (let v = 0; v <= 1200; v += 400) { g.linie(570, Y(v), 578, Y(v), { w: 1.5 }); g.text(String(v), 566, Y(v), { al: 'right', s: 13 }); } g.text('°C', 587, 56, { s: 15 });
  },
  out(s, P) { const T = s.T - 273.15; return [['Temperatur des Drahts', 'ϑ', T, '°C', 0], ['Leuchten', '', s.ab ? 'nein' : T < 520 ? 'nein' : T < 750 ? 'dunkelrot' : T < 950 ? 'hellrot' : T < 1200 ? 'orange' : 'gelb', '']]; },
  gr: [{ n: 'Temperatur', u: '°C', y: [['Temperatur', s => s.T - 273.15]] }], m: 'Heizdraht aus einer Eisen-Chrom-Aluminium-Legierung in Luft. Die Verlängerung ist richtig berechnet, das Aufheizen dauert in Wirklichkeit je nach Dicke unterschiedlich lang.',
  tips: [['Warm, aber noch dunkel', { I: 1.5 }], ['Rote Glut wie im Toaster', { I: 3 }], ['Zu viel Strom für einen dünnen Draht', { I: 5, d: .2 }]]
});

const MVST = [['Styropor', .03, '#f3f1ea'], ['Fichtenholz', .47, '#d9b27c'], ['Wasser', 1, '#8ec5ea'], ['Aluminium', 2.7, '#c3c8cd'], ['Eisen', 7.87, '#7d8389'], ['Blei', 11.34, '#5f6672'], ['Gold', 19.3, '#e3b23c']], MVW = MVST.map((q, i) => [i, q[0]]);
V_({
  id: 'massevolumen', n: 'Gleich groß oder gleich schwer', q: 'Was ist schwerer: ein Kilogramm Eisen oder ein Kilogramm Holz?', zieh: 'Links Stoff A, rechts Stoff B. Die Waage vergleicht die Massen.', vor: 3, tf: () => '',
  p: [W_('gl', 'Gleich ist', [[0, 'das Volumen'], [1, 'die Masse']], 0), W_('A', 'Stoff A', MVW, 4), W_('B', 'Stoff B', MVW, 1), R_('V', 'Volumen von A', 'V_A', 'cm³', 10, 200, 5, 100)],
  w(P) { const a = MVST[P.A], b = MVST[P.B], m = a[1] * P.V; return { a, b, mA: m, VB: P.gl ? m / b[1] : P.V, mB: P.gl ? m : b[1] * P.V }; }, init(s) { s.a = 0; s.v = 0; },
  step(s, P, dt) { s.t += dt; const k = this.w(P), zi = klemm((k.mB - k.mA) / (k.mA + k.mB) * .42, -.23, .23); teil(dt, .01, h => { s.v += (-22 * (s.a - zi) - 3.2 * s.v) * h; s.a += s.v * h; }); },
  draw(g, s, P) { const k = this.w(P), S = waage(g, 320, 84, 190, s.a, 150, 350), e = Math.min(16, 112 / Math.cbrt(Math.max(P.V, k.VB))); [[k.a, P.V, k.mA], [k.b, k.VB, k.mB]].forEach(([q, V, m], i) => { const a = Math.cbrt(V) * e, [x, y] = S[i]; g.kasten(x - a / 2, y - a, a, a, { f: q[2], w: 2 }); g.text(q[0], x, y + 28, { s: 16, b: 600 }); g.text(`${z(m, m < 10 ? 1 : 0)} g`, x, y + 52, { s: 16 }); }); },
  out(s, P) { const k = this.w(P); return [['Masse A', 'm_A', k.mA, 'g', 1], ['Masse B', 'm_B', k.mB, 'g', 1], ['Volumen B', 'V_B', k.VB, 'cm³', 0], ['Dichte A', 'ρ_A', k.a[1], 'g/cm³', 2], ['Dichte B', 'ρ_B', k.b[1], 'g/cm³', 2]]; },
  gr: [{ n: 'Masse und Volumen', u: 'g', xn: 'Volumen', xu: 'cm³', leg: ['Stoff A', 'Stoff B'], kurve(s, P) { const a = MVST[P.A][1], b = MVST[P.B][1]; return { x: [0, 200], s: [{ n: 'A', p: [[0, 0], [200, 200 * a]] }, { n: 'B', p: [[0, 0], [200, 200 * b]] }], m: [P.V, a * P.V, ''] }; } }],
  f: [['Dichte', `<i>ρ</i> = ${fr('<i>m</i>', '<i>V</i>')}`]], m: 'Die Würfel sind im richtigen Größenverhältnis zueinander gezeichnet.', tips: [['Ein Kilogramm Eisen, ein Kilogramm Holz', { gl: 1, A: 4, B: 1, V: 127 }], ['Gleich großes Gold und Wasser', { gl: 0, A: 6, B: 2 }], ['Styropor so schwer wie Blei', { gl: 1, A: 5, B: 0, V: 10 }]]
});

V_({
  id: 'erdfeld', n: 'Kompass auf der Erde', q: 'Warum zeigt eine frei drehbare Magnetnadel bei uns schräg in den Boden?', still: 1, lebt: 1, zieh: 'Den Beobachter am Rand der Erde verschieben.', p: [R_('b', 'Geografische Breite', 'φ', '°', -90, 90, 1, 48)],
  init(s, P, alt) { s.a = alt?.a ?? this.ink(P) - .7; s.v = 0; }, ink: P => Math.atan2(2 * Math.sin(P.b * RAD), Math.cos(P.b * RAD)), step(s, P, dt) { const z = this.ink(P); teil(dt, .01, h => { s.v += (-50 * Math.sin(s.a - z) - 2.6 * s.v) * h; s.a += s.v * h; }); },
  draw(g, s, P) {
    const X = 205, Y = 200, R = 96; for (const L of [1.25, 1.6, 2.2, 3.3, 6]) for (const q of [-1, 1]) { const l0 = Math.acos(Math.sqrt(1 / L)), p = linie(l => l, -l0, l0, 60).map(([l]) => { const r = L * R * Math.cos(l) ** 2; return [X + q * r * Math.cos(l), Y - r * Math.sin(l)]; }); g.pfad(p, { w: 1.4, c: g.matt }); const m = p[30]; if (m[0] > 8 && m[0] < 400) g.pfeil(m[0], m[1] + 5, 0, -10, { w: 1, k: 9, c: g.matt }); }
    g.globus(X, Y, R); g.magnet(X, Y, 118, 24, Math.PI / 2); const f = P.b * RAD, px = X + R * Math.cos(f), py = Y - R * Math.sin(f); g.kreis(px, py, 9, { f: g.gelb, w: 2 }); const I = s.a, ur = -Math.sin(I), un = Math.cos(I), vx = ur * Math.cos(f) - un * Math.sin(f), vy = -(ur * Math.sin(f) + un * Math.cos(f)); g.pfeil(px, py, vx * 48, vy * 48, { w: 3.5, c: g.rot });
    g.kasten(420, 0, 220, 400, { f: g.bg }); g.kasten(420, 40, 200, 320, { f: misch(g.bg, g.hi, .5), w: 0 }); g.grund(420, 280, 200, 80); mensch(g, 588, 280, 84, g.stahl); g.linie(520, 190, 520, 280, { w: 3 }); g.linie(446, 190, 594, 190, { w: 1.2, dash: [5, 5] }); const a = Math.PI - s.a; g.nadel(520, 190, a, 62); g.kreis(520, 190, 5, { f: g.hi, w: 2 }); g.pfeil(500, 324, -56, 0, { w: 2 }); g.text('Norden', 540, 324, { s: 15, halo: false }); g.text('Boden waagrecht', 520, 62, { s: 14, halo: false }); g.text('Nordpol', X, Y - R - 14, { s: 14, b: 600 }); g.text('Südpol', X, Y + R + 16, { s: 14, b: 600 });
  },
  hit: (s, P, x, y) => Math.hypot(x - 205 - 96 * Math.cos(P.b * RAD), y - 200 + 96 * Math.sin(P.b * RAD)) < 36 ? 'o' : null, drag: (s, P, x, y, h, setze) => setze({ b: klemm(Math.atan2(200 - y, Math.max(0, x - 205)) / RAD, -90, 90) }),
  out(s, P) { const k = Math.sqrt(1 + 3 * Math.sin(P.b * RAD) ** 2) * 31, I = this.ink(P); return [['Neigung der Nadel gegen den Boden', 'I', I / RAD, '°', 0], ['Stärke des Erdfelds', 'B', k, 'µT', 0], ['Anteil in Richtung Norden', '', k * Math.cos(I), 'µT', 0]]; },
  gr: [{ n: 'Neigung der Nadel', u: '°', xn: 'Breite', xu: '°', kurve(s, P) { return { x: [-90, 90], s: [{ n: 'Neigung', p: linie(b => this.i(b), -90, 90, 90) }], m: [P.b, this.i(P.b), ''] }; }, i: b => Math.atan2(2 * Math.sin(b * RAD), Math.cos(b * RAD)) / RAD }],
  m: 'Die Erde ist als Stabmagnet in Richtung der Drehachse gezeichnet. In Wirklichkeit ist die Magnetachse um etwa 10° gekippt, und örtlich weicht das Feld davon ab.', tips: [['Am Äquator liegt die Nadel waagrecht', { b: 0 }], ['In Bayern', { b: 49 }], ['Am Nordpol zeigt sie senkrecht nach unten', { b: 90 }]]
});
