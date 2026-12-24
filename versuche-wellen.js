// Schwingungen und Wellen: Federpendel, Doppelpendel, Saite, Interferenz, Doppler

// ---------- Federpendel ----------
const fedAmp = (P, f) => { const w0 = P.D / P.m, w = TAU * f; return w0 / Math.max(1e-9, Math.hypot(w0 - w * w, P.d * w / P.m)); };
VERSUCHE.push({
  id: 'feder', n: 'Federpendel und Resonanz', live: 1,
  q: 'Was passiert, wenn man im richtigen Takt anregt?', zieh: 'Das Gewicht greifen und loslassen. Die Linie rechts ist seine Spur, wie auf einem Schreiber.',
  p: [R_('m', 'Masse', 'm', 'kg', .1, 2, .05, .5), R_('D', 'Federkonstante', 'D', 'N/m', 2, 100, 1, 20), R_('d', 'Dämpfung', 'b', 'kg/s', 0, 10, .05, .3), R_('x', 'Start-Auslenkung', 'x₀', 'cm', -20, 20, .5, 12, { neu: 1 }),
    R_('A', 'Hub des Erregers', 'A', 'cm', 0, 4, .1, 0), R_('f', 'Frequenz des Erregers', 'f', 'Hz', .1, 3, .01, 1)],
  init(s, P) { s.y = [P.x / 100, 0]; s.ph = 0; s.sp = []; s.sc = .15; },
  step(s, P, dt) {
    if (!s.halt) { const w = TAU * P.f, A = P.A / 100; teil(dt, .002, h => { let ph = s.ph; const f = y => [y[1], (-P.D * (y[0] - A * Math.sin(y[2])) - P.d * y[1]) / P.m, w]; const y = rk4([s.y[0], s.y[1], ph], f, h); s.y = [y[0], y[1]]; s.ph = y[2] % TAU; }); }
    s.t += dt; s.sp.push([s.t, s.y[0]]); while (s.sp[0][0] < s.t - 6) s.sp.shift();
  },
  draw(g, s, P) {
    const ziel = Math.max(.15, ...s.sp.map(p => Math.abs(p[1]))) * 1.12; s.sc += (ziel - s.sc) * .08;
    const X = Math.max(64, g.w * .2), Y = g.h * .6, S = g.h * .33 / s.sc, y = Y - s.y[0] * S, ye = 16 - P.A / 100 * Math.sin(s.ph) * Math.min(S, 350) + 6, R = 20 + 13 * Math.cbrt(P.m); s.g = [X, Y, S, y, R];
    g.linie(0, Y, g.w, Y, { w: 1.2, dash: [3, 5] }); g.kasten(X - 46, ye - 7, 92, 8, { f: g.ink });
    if (P.A) g.text('Erreger ' + z(P.f) + ' Hz', X + 58, 18, { al: 'left', s: 14, b: 600 });
    g.feder(X, ye, X, y - R, 13, 13);
    const vx = (g.w - X - R - 24) / 6; g.pfad(s.sp.map(q => [X + R + 8 + (s.t - q[0]) * vx, Y - q[1] * S]), { w: 6, c: g.hi }); g.pfad(s.sp.map(q => [X + R + 8 + (s.t - q[0]) * vx, Y - q[1] * S]), { w: 2 });
    g.kasten(X - R, y - R, 2 * R, 2 * R, { f: g.ink, r: 3 }); g.text(z(P.m, 2) + ' kg', X, y, { halo: false, c: g.bg, b: 700, s: 13 });
    const st = schritt(s.sc * 200, 6) / 2; for (const v of [2 * st, -2 * st]) { const yy = Y - v / 100 * S; if (yy > 40 && yy < g.h - 10) { g.linie(g.w - 12, yy, g.w, yy, { w: 2 }); g.text(z(v, stellen(st)) + ' cm', g.w - 16, yy, { al: 'right', s: 13 }); } }
  },
  hit: (s, P, x, y) => s.g && Math.abs(x - s.g[0]) < s.g[4] + 14 && Math.abs(y - s.g[3]) < s.g[4] + 14 ? 'm' : null,
  drag(s, P, x, y) { s.halt = 1; s.y = [klemm((s.g[1] - y) / s.g[2], -.4, .4), 0]; }, drop(s) { s.halt = 0; return 'play'; }, win: 12,
  out(s, P) { const w0 = Math.sqrt(P.D / P.m), de = P.d / (2 * P.m), k = de / w0; return [['Eigenfrequenz ohne Dämpfung', 'f₀', w0 / TAU, 'Hz', 3], ['Schwingungsdauer', 'T₀', TAU / w0, 's', 3], ['Auslenkung', 'x', s.y[0] * 100, 'cm', 1], ['Geschwindigkeit', 'v', s.y[1], 'm/s'], ['Erzwungen, eingeschwungen', 'x̂', P.A * fedAmp(P, P.f), 'cm', 1], ['Dämpfung', '', !P.d ? 'keine' : Math.abs(k - 1) < .01 ? 'aperiodischer Grenzfall' : k < 1 ? 'schwingt aus' : 'kriecht zurück', '']]; },
  gr: [{ n: 'Resonanzkurve', u: 'x̂ / A', xn: 'Erregerfrequenz', xu: 'Hz', kurve(s, P) { const p = []; for (let f = .05; f <= 3; f += .01) p.push([f, Math.min(fedAmp(P, f), 60)]); return { x: [0, 3], s: [{ n: 'Verstärkung', p }], m: [P.f, Math.min(fedAmp(P, P.f), 60), '×' + z(fedAmp(P, P.f), 1)] }; } },
    { n: 'Auslenkung', u: 'cm', y: [['x', s => s.y[0] * 100]] }, { n: 'Energie', u: 'J', y: [['Bewegung', (s, P) => .5 * P.m * s.y[1] ** 2], ['Feder', (s, P) => .5 * P.D * s.y[0] ** 2], ['Summe', (s, P) => .5 * P.m * s.y[1] ** 2 + .5 * P.D * s.y[0] ** 2]] }],
  f: [['Eigenfrequenz', `<i>f</i>₀ = ${fr('1', '2π')} ${wz(fr('<i>D</i>', '<i>m</i>'))}`], ['Bewegungsgleichung', '<i>m x</i>″ = −<i>D x</i> − <i>b x</i>′ + <i>D A</i> sin 2π<i>f t</i>'], ['Grenzfall', `<i>b</i> = 2 ${wz('<i>D m</i>')}`]],
  m: 'Die Auslenkung zählt ab der Ruhelage, in der die Feder das Gewicht schon trägt. Bei „Energie“ ist die Spannenergie um diese Ruhelage gemeint, ohne den Hub des Erregers.',
  tips: [['Genau in Resonanz anregen', { x: 0, A: 1, f: 1.01 }], ['Knapp daneben: Schwebung', { x: 0, A: 2, f: 1.15, d: 0 }], ['Zu schnell: Das Gewicht bleibt fast stehen', { x: 0, A: 3, f: 2.8, d: .5 }], ['Stoßdämpfer im Grenzfall', { x: 18, d: 6.3 }]]
});

// ---------- Doppelpendel ----------
const dpAbl = P => ([a, u, b, v]) => {
  const { L1, L2, m1, m2, g } = P, d = a - b, N = 2 * m1 + m2 - m2 * Math.cos(2 * d);
  return [u, (-g * (2 * m1 + m2) * Math.sin(a) - m2 * g * Math.sin(a - 2 * b) - 2 * Math.sin(d) * m2 * (v * v * L2 + u * u * L1 * Math.cos(d))) / (L1 * N),
    v, 2 * Math.sin(d) * (u * u * L1 * (m1 + m2) + g * (m1 + m2) * Math.cos(a) + v * v * L2 * m2 * Math.cos(d)) / (L2 * N)];
};
const dpE = (P, [a, u, b, v]) => .5 * (P.m1 + P.m2) * (P.L1 * u) ** 2 + .5 * P.m2 * (P.L2 * v) ** 2 + P.m2 * P.L1 * P.L2 * u * v * Math.cos(a - b) - (P.m1 + P.m2) * P.g * P.L1 * Math.cos(a) - P.m2 * P.g * P.L2 * Math.cos(b);
const dpXY = (P, y) => { const x = P.L1 * Math.sin(y[0]), h = P.L1 * Math.cos(y[0]); return [x, h, x + P.L2 * Math.sin(y[2]), h + P.L2 * Math.cos(y[2])]; };
VERSUCHE.push({
  id: 'doppelpendel', n: 'Doppelpendel und Chaos',
  q: 'Wie lange bleiben zwei fast gleiche Pendel zusammen?', zieh: 'Das blaue Pendel ist der Zwilling. Er startet um den eingestellten Winzwinkel versetzt.',
  p: [R_('a1', 'Winkel oben', 'φ₁', '°', -180, 180, 1, 120), R_('a2', 'Winkel unten', 'φ₂', '°', -180, 180, 1, 100), R_('L1', 'Länge oben', 'L₁', 'm', .2, 2, .05, 1), R_('L2', 'Länge unten', 'L₂', 'm', .2, 2, .05, 1), R_('m1', 'Masse oben', 'm₁', 'kg', .1, 5, .1, 1), R_('m2', 'Masse unten', 'm₂', 'kg', .1, 5, .1, 1),
    R_('g', 'Fallbeschleunigung', 'g', 'm/s²', .5, 25, .01, 9.81), R_('dz', 'Versatz des Zwillings', 'Δφ', '°', 0, 1, .001, .01)],
  init(s, P) { s.y = [P.a1 * RAD, 0, P.a2 * RAD, 0]; s.q = [P.a1 * RAD, 0, (P.a2 + P.dz) * RAD, 0]; s.E0 = dpE(P, s.y); s.tr = []; s.tz = []; s.ab = this.abst(s, P); s.weg = null; },
  abst(s, P) { const a = dpXY(P, s.y), b = dpXY(P, s.q); return Math.hypot(a[2] - b[2], a[3] - b[3]); },
  step(s, P, dt) {
    const f = dpAbl(P); teil(dt, .001, h => { s.y = rk4(s.y, f, h); s.q = rk4(s.q, f, h); s.t += h; });
    const a = dpXY(P, s.y), b = dpXY(P, s.q); s.tr.push([a[2], a[3]]); s.tz.push([b[2], b[3]]); if (s.tr.length > 260) { s.tr.shift(); s.tz.shift(); }
    s.ab = this.abst(s, P); if (s.weg == null && s.ab > .1 * (P.L1 + P.L2)) s.weg = s.t;
  },
  draw(g, s, P) {
    const X = g.w / 2, Y = g.h / 2, S = (Math.min(g.w, g.h) / 2 - 24) / (P.L1 + P.L2), px = p => [X + p[0] * S, Y + p[1] * S];
    const spur = (t, c, w) => { for (let i = 1; i < t.length; i += 1) g.linie(...px(t[i - 1]), ...px(t[i]), { c, w, a: (i / t.length) ** 1.5 }); };
    if (P.dz) spur(s.tz, g.hi, 4); spur(s.tr, g.ink, 2);
    const st = (y, c, rand) => { const p = dpXY(P, y), a = px(p), b = px([p[2], p[3]]); g.linie(X, Y, ...a, { w: 5, c }); g.linie(...a, ...b, { w: 5, c }); g.kreis(...a, 7 + 6 * Math.cbrt(P.m1), { f: c, w: 2, c: rand }); g.kreis(...b, 7 + 6 * Math.cbrt(P.m2), { f: c, w: 2, c: rand }); };
    if (P.dz) st(s.q, g.hi, g.kante); st(s.y, g.ink, g.bg); g.kreis(X, Y, 5, { f: g.ink, w: 2, c: g.bg });
  },
  win: 20,
  out: (s, P) => [['Abstand der Zwillinge', '', s.ab * 100, 'cm'], ['Getrennt nach', '', s.weg ?? 'noch zusammen', s.weg == null ? '' : 's', 1], ['Winkel oben', 'φ₁', s.y[0] / RAD, '°', 0], ['Winkel unten', 'φ₂', s.y[2] / RAD, '°', 0], ['Gesamtenergie', 'E', dpE(P, s.y), 'J'], ['Rechenfehler der Energie', '', dpE(P, s.y) - s.E0, 'J']],
  gr: [{ n: 'Abstand der Zwillinge', u: 'cm', y: [['Abstand', s => s.ab * 100]] }, { n: 'Winkel', u: '°', y: [['oben', s => s.y[0] / RAD], ['unten', s => s.y[2] / RAD]] }],
  f: [['Höhe der unteren Kugel', '<i>h</i> = −<i>L</i>₁ cos <i>φ</i>₁ − <i>L</i>₂ cos <i>φ</i>₂'], ['Chaos', 'Δ(<i>t</i>) ≈ Δ₀ · e<sup><i>λt</i></sup>'], ['Energie', '<i>E</i><sub>kin</sub> + <i>E</i><sub>pot</sub> = konstant']],
  m: 'Masselose Stangen ohne Reibung. „Getrennt“ heißt: Die unteren Kugeln sind um mehr als 10 % der Gesamtlänge auseinander. Auch winzige Rundungsfehler wachsen, deshalb ist eine Vorhersage über lange Zeit unmöglich.',
  tips: [['Kleine Winkel: kein Chaos', { a1: 12, a2: 12, dz: .5 }], ['Fast senkrecht nach oben', { a1: 179, a2: 179, dz: .001 }], ['Schwere Kugel unten', { a1: 90, a2: 90, m1: .3, m2: 5 }], ['Der Versatz zehnmal kleiner', { dz: .001 }]]
});

// ---------- Saite ----------
const SAI = .06; // Dämpfung über die ganze Saite
function saite(P, f = P.f) {
  const c = Math.sqrt(P.F / (P.u / 1000)), k = TAU * f / c, al = SAI / P.L, sh = (a, b) => P.lose ? [Math.cosh(a) * Math.cos(b), Math.sinh(a) * Math.sin(b)] : [Math.sinh(a) * Math.cos(b), Math.cosh(a) * Math.sin(b)];
  const N = sh(SAI, k * P.L), n = N[0] ** 2 + N[1] ** 2, durch = Z => [(Z[0] * N[0] + Z[1] * N[1]) / n * P.A, (Z[1] * N[0] - Z[0] * N[1]) / n * P.A];
  return { c, k, Y: x => durch(sh(al * (P.L - x), k * (P.L - x))), hin: x => { const e = Math.exp(al * (P.L - x)) / 2, q = k * (P.L - x); return durch([e * Math.cos(q), e * Math.sin(q)]); }, rueck: x => { const e = Math.exp(-al * (P.L - x)) / 2 * (P.lose ? 1 : -1), q = -k * (P.L - x); return durch([e * Math.cos(q), e * Math.sin(q)]); } };
}
function saiteMax(P, f) { const w = saite(P, f); let m = 0; for (let i = 0; i <= 80; i++) m = Math.max(m, Math.hypot(...w.Y(i / 80 * P.L))); return m; }
const saiteF1 = P => Math.sqrt(P.F / (P.u / 1000)) / (2 * P.L);
const saiteN = P => { const f1 = saiteF1(P); return P.lose ? Math.max(1, Math.round(P.f / f1 + .5)) : Math.max(1, Math.round(P.f / f1)); };
VERSUCHE.push({
  id: 'saite', n: 'Stehende Welle', live: 1,
  q: 'Bei welchen Frequenzen schwingt eine Saite stark?', zieh: 'Links rüttelt ein Erreger, rechts ist das Ende. Die Bewegung läuft in starker Zeitlupe.',
  p: [R_('f', 'Frequenz des Erregers', 'f', 'Hz', 5, 250, .5, 106), R_('F', 'Spannkraft', 'F', 'N', 1, 100, .5, 10), R_('u', 'Masse je Meter', 'μ', 'g/m', .5, 10, .1, 2), R_('L', 'Länge', 'L', 'm', .3, 2, .05, 1), R_('A', 'Hub des Erregers', 'A', 'mm', .5, 4, .5, 2), S_('lose', 'Loses Ende rechts', 0), S_('tei', 'Hin- und rücklaufende Welle zeigen', 0)],
  init(s) { s.ph = 0; },
  rate: (s, P) => 1 / (P.f * 1.8), step(s, P, dt) { s.t += dt; s.ph = (s.ph + TAU * P.f * dt) % TAU; },
  draw(g, s, P) {
    const w = saite(P), x0 = 44, x1 = g.w - 40, Y = g.h / 2, S = g.h * .4 / (4 / SAI) * 4 / Math.max(P.A, 2), N = Math.round(Math.min(400, g.w)), hu = [], hd = [], jetzt = [], h = [], r = [], bi = [[], [], [], []];
    const re = (Z, ph) => Z[0] * Math.cos(ph) - Z[1] * Math.sin(ph);
    for (let i = 0; i <= N; i++) { const x = i / N * P.L, X = x0 + (x1 - x0) * i / N, Z = w.Y(x), m = Math.hypot(...Z) * S; hu.push([X, Y - m]); hd.unshift([X, Y + m]); jetzt.push([X, Y - re(Z, s.ph) * S]); bi.forEach((b, j) => b.push([X, Y - re(Z, s.ph - .45 * (j + 1)) * S])); if (P.tei) { h.push([X, Y - re(w.hin(x), s.ph) * S]); r.push([X, Y - re(w.rueck(x), s.ph) * S]); } }
    g.linie(x0, Y, x1, Y, { w: 1.2, dash: [3, 5] }); g.pfad([...hu, ...hd], { zu: 1, f: g.hi, fa: .55, w: 0 }); bi.forEach((b, j) => g.pfad(b, { w: 1.2, a: .5 - j * .11 }));
    if (P.tei) { g.pfad(h, { w: 2, dash: [9, 5] }); g.pfad(r, { w: 2, dash: [2, 5] }); g.text('hin: gestrichelt, zurück: gepunktet', g.w / 2, g.h - 16, { s: 14 }); }
    g.pfad(jetzt, { w: 4 }); const [, ye] = jetzt[0], [, yr] = jetzt[N]; g.kasten(x0 - 30, ye - 16, 30, 32, { f: g.ink, r: 3 });
    if (P.lose) { g.kasten(x1 - 3, 14, 6, g.h - 28, { f: g.ink }); g.kreis(x1, yr, 9, { f: g.hi, w: 3, c: g.kante }); } else g.kasten(x1, Y - 46, 14, 92, { f: g.ink });
    const n = saiteN(P), fn = saiteF1(P) * (P.lose ? n - .5 : n); if (Math.abs(P.f / fn - 1) < .03) g.text(n === 1 ? 'Grundschwingung' : `${n - 1}. Oberschwingung`, g.w / 2, 22, { s: 20, b: 700 });
  },
  tf: t => z(t * 1000) + ' ms', tu: 's',
  out(s, P) { const c = Math.sqrt(P.F / (P.u / 1000)), n = saiteN(P); return [['Wellengeschwindigkeit', 'c', c, 'm/s', 1], ['Wellenlänge', 'λ', c / P.f, 'm', 3], ['Nächste Eigenfrequenz', 'f_n', saiteF1(P) * (P.lose ? n - .5 : n), 'Hz', 1], ['Halbe Wellenlängen auf der Saite', '', 2 * P.L * P.f / c, '', 2], ['Größter Ausschlag', '', saiteMax(P, P.f), 'mm', 1]]; },
  gr: [{ n: 'Größter Ausschlag je Frequenz', u: 'mm', xn: 'Frequenz', xu: 'Hz', kurve(s, P) { const p = []; for (let f = 5; f <= 250; f += .5) p.push([f, saiteMax(P, f)]); const m = saiteMax(P, P.f); return { x: [0, 250], s: [{ n: 'Ausschlag', p }], m: [P.f, m, z(m, 0) + ' mm'] }; } }],
  f: [['Wellengeschwindigkeit', `<i>c</i> = ${wz(fr('<i>F</i>', '<i>μ</i>'))} = <i>λ f</i>`], ['Beide Enden fest', `<i>f</i><sub>n</sub> = <i>n</i> ${fr('<i>c</i>', '2<i>L</i>')}`], ['Ein loses Ende', `<i>f</i><sub>n</sub> = (2<i>n</i> − 1) ${fr('<i>c</i>', '4<i>L</i>')}`]],
  m: 'Gezeigt ist der eingeschwungene Zustand mit leichter Dämpfung, die auf dem Weg über die Saite rund 6 % kostet. Der Ausschlag ist stark überhöht gezeichnet.',
  tips: [['Grundschwingung', { f: 35.5 }], ['Vierfache Spannkraft, doppelte Frequenz', { F: 40, f: 70.5 }], ['Zwischen zwei Eigenfrequenzen', { f: 88 }], ['Loses Ende: nur ungerade Vielfache', { lose: 1, f: 88.5 }]]
});

// ---------- Interferenz ----------
const quellen = P => Array.from({ length: P.N }, (_, i) => [3, (i - (P.N - 1) / 2) * P.d]);
const intA = r => Math.min(1, Math.sqrt(4 / Math.max(r, .01)));
function intSum(P, x, y) { let c = 0, s = 0; quellen(P).forEach(([a, b], i) => { const r = Math.hypot(x - a, y - b), q = TAU * r / P.l - i * P.ph * RAD, m = intA(r); c += m * Math.cos(q); s += m * Math.sin(q); }); return [c, s]; }
VERSUCHE.push({
  id: 'interferenz', n: 'Interferenz', live: 1,
  q: 'Wo löschen sich Wellen aus, wo verstärken sie sich?', zieh: 'Den Messpunkt verschieben. Hell ist Wellenberg, dunkel ist Wellental. Rechts steht die Stärke am Rand.',
  p: [R_('N', 'Anzahl der Quellen', 'N', '', 1, 8, 1, 2), R_('l', 'Wellenlänge', 'λ', 'cm', 1, 8, .1, 3), R_('d', 'Abstand der Quellen', 'd', 'cm', .5, 16, .1, 9), R_('ph', 'Phasenversatz der Nachbarn', 'Δφ', '°', -180, 180, 5, 0), S_('mit', 'Nur die Stärke zeigen', 0)],
  zusatz: { x: 27, y: 6 },
  init(s) { s.ph = 0; }, rate: () => .13, step(s, P, dt) { s.t += dt; s.ph = (s.ph + TAU * 20 / P.l * dt) % TAU; },
  draw(g, s, P) {
    const S = Math.max(g.w / 42, g.h / 34), x0 = 0, Y = g.h / 2, bw = Math.round(g.w / 2.5), bh = Math.round(g.h / 2.5), key = [bw, bh, S, P.N, P.l, P.d, P.ph].join(); s.S = S; s.Y = Y;
    if (s.key !== key) {
      s.key = key; s.C = new Float32Array(bw * bh); s.D = new Float32Array(bw * bh); let i = 0;
      for (let b = 0; b < bh; b++) for (let a = 0; a < bw; a++, i++) { const [c, d] = intSum(P, (a + .5) * g.w / bw / S, (Y - (b + .5) * g.h / bh) / S); s.C[i] = c; s.D[i] = d; }
      s.cv ??= document.createElement('canvas'); s.cv.width = bw; s.cv.height = bh; s.im = s.cv.getContext('2d').createImageData(bw, bh);
    }
    const lo = rgb(g.lo), mi = rgb(g.wm), to = rgb(g.top), D = s.im.data, c = Math.cos(s.ph), n = Math.sin(s.ph), k = 1.5 / P.N ** .85;
    for (let i = 0, j = 0; i < s.C.length; i++, j += 4) { let v = P.mit ? 2 * Math.min(1, (s.C[i] ** 2 + s.D[i] ** 2) * k * k * .6) - 1 : (s.C[i] * c + s.D[i] * n) * k; v = v > 1 ? 1 : v < -1 ? -1 : v; const u = v < 0 ? lo : to, q = v < 0 ? -v * .8 : v; D[j] = mi[0] + (u[0] - mi[0]) * q; D[j + 1] = mi[1] + (u[1] - mi[1]) * q; D[j + 2] = mi[2] + (u[2] - mi[2]) * q; D[j + 3] = 255; }
    s.cv.getContext('2d').putImageData(s.im, 0, 0); g.c.imageSmoothingEnabled = true; g.c.imageSmoothingQuality = 'high'; g.c.drawImage(s.cv, 0, 0, g.w, g.h);
    const xr = (g.w - 64) / S, p = [[g.w, 0]]; let mx = 0; const I = []; for (let y = 0; y <= g.h; y += 3) { const [a, b] = intSum(P, xr, (Y - y) / S), q = a * a + b * b; mx = Math.max(mx, q); I.push([y, q]); }
    g.kasten(g.w - 64, 0, 64, g.h, { f: g.bg }); for (const [y, q] of I) p.push([g.w - 60 * q / mx, y]); p.push([g.w, g.h]); g.pfad(p, { zu: 1, f: g.blau, fa: .22, w: 2, c: g.blau }); g.linie(g.w - 64, 0, g.w - 64, g.h, { w: 2 });
    for (const [x, y] of quellen(P)) g.kreis(x * S, Y - y * S, 7, { f: g.ink, w: 2.5, c: g.top });
    const Z = P.zu, [mx1, my1] = s.mp = [Math.min(Z.x * S, g.w - 80), klemm(Y - Z.y * S, 14, g.h - 14)]; for (const [x, y] of quellen(P)) g.linie(x * S, Y - y * S, mx1, my1, { w: 1.5, dash: [5, 5] });
    g.griff(mx1, my1, 12);
  },
  punkt: (s, P) => s.mp ? [s.mp[0] / s.S, (s.Y - s.mp[1]) / s.S] : [P.zu.x, P.zu.y],
  hit: (s, P, x, y) => s.mp && Math.hypot(x - s.mp[0], y - s.mp[1]) < 34 ? 'm' : null, drag(s, P, x, y) { P.zu.x = Math.max(4.5, x / s.S); P.zu.y = (s.Y - y) / s.S; }, tf: t => z(t, 2) + ' s',
  out(s, P) {
    const [x, y] = this.punkt(s, P), q = quellen(P), r = q.map(([a, b]) => Math.hypot(x - a, y - b)), [a, b] = intSum(P, x, y), A = Math.hypot(a, b), max = r.reduce((n, v) => n + intA(v), 0), D = P.N > 1 ? r[0] - r[1] : null, e = A / max;
    return [['Hier am Messpunkt', '', P.N < 2 ? 'nur eine Welle' : e > .85 ? 'Verstärkung' : e < .2 ? 'Auslöschung' : 'dazwischen', ''], ['Ausschlag, höchstens 100 %', '', 100 * e, '%', 0], ['Weg von Quelle 1', 'r₁', r[0], 'cm', 1], ['Weg von Quelle 2', 'r₂', r[1], 'cm', 1], ['Gangunterschied', 'Δs', D, 'cm', 2], ['In Wellenlängen', 'Δs/λ', D == null ? null : D / P.l, '', 2], ['Frequenz', 'f', 20 / P.l, 'Hz', 1]];
  },
  gr: [{ n: 'Stärke am rechten Rand', u: '%', xn: 'Höhe', xu: 'cm', kurve(s, P) { const p = []; let m = 0; for (let y = -15; y <= 15; y += .1) { const [a, b] = intSum(P, 38, y); m = Math.max(m, a * a + b * b); p.push([y, a * a + b * b]); } return { x: [-15, 15], s: [{ n: 'Stärke', p: p.map(([x, v]) => [x, 100 * v / m]) }] }; } }],
  f: [['Verstärkung', 'Δ<i>s</i> = <i>n λ</i>'], ['Auslöschung (zwei Quellen)', 'Δ<i>s</i> = (<i>n</i> + ½) <i>λ</i>'], ['Richtung der Maxima', 'sin <i>α</i> = <i>n λ</i> / <i>d</i>']],
  m: 'Kreiswellen in einer Wellenwanne mit 20 cm/s Wellengeschwindigkeit. Der Ausschlag nimmt mit der Wurzel des Abstands ab. Die Bedingungen links gelten ohne Phasenversatz.',
  tips: [['Quellen enger als eine halbe Wellenlänge', { d: 1.4 }], ['Gegentakt: Die Mitte wird still', { ph: 180 }], ['Acht Quellen bündeln die Welle', { N: 8, d: 2, l: 3 }], ['Die gebündelte Welle schwenken', { N: 8, d: 2, l: 3, ph: 90 }]]
});

// ---------- Doppler ----------
const SCHALL = 343;
function dopplerHoer(s, P) { // alle Töne, die jetzt beim Hörer ankommen
  const c = SCHALL, v = P.v, D = P.zu.x - s.x0, h = P.zu.y, t = s.t, A = v * v - c * c, B = 2 * (c * c * t - D * v), C = D * D + h * h - c * c * t * t; let L = [];
  if (Math.abs(A) < 1e-6) L = [-C / B]; else { const q = B * B - 4 * A * C; if (q < 0) return []; const w = Math.sqrt(q); L = [(-B + w) / (2 * A), (-B - w) / (2 * A)]; }
  return L.filter(e => e <= t).map(e => { const r = Math.hypot(D - v * e, h), k = Math.abs(1 - v / c * (D - v * e) / (r || 1)); return { e, r, f: P.f / Math.max(k, 1e-3) }; }).sort((a, b) => a.r - b.r);
}
VERSUCHE.push({
  id: 'doppler', n: 'Doppler-Effekt', einmal: 1,
  q: 'Warum klingt ein vorbeifahrendes Martinshorn erst hoch, dann tief?', zieh: 'Den Hörer verschieben. Mit „Ton an“ hörst du, was bei ihm ankommt.',
  p: [R_('v', 'Geschwindigkeit der Quelle', 'v', 'm/s', 0, 600, 1, 40), R_('f', 'Gesendete Frequenz', 'f₀', 'Hz', 100, 1200, 5, 440)], zusatz: { x: 30, y: 38 },
  init(s, P) { s.x0 = P.v ? -190 : -50; }, step(s, P, dt) { s.t += dt; if (P.v && s.x0 + P.v * s.t > 330 && s.t > 1.5) s.done = 1; },
  ton(s, P) { const h = dopplerHoer(s, P)[0]; return h ? [klemm(h.f, 30, 6000), klemm(35 / Math.max(h.r, 20), .08, 1)] : null; },
  draw(g, s, P) {
    const S = g.w / 400, X = x => g.w / 2 + x * S, Y = g.h * .56, T = .06, x = s.x0 + P.v * s.t; s.g = [S, Y];
    g.c.save(); g.c.beginPath(); g.c.rect(0, 0, g.w, g.h); g.c.clip();
    for (let k = Math.floor(s.t / T); k > (s.t - 1.5) / T; k--) { const r = SCHALL * (s.t - k * T) * S; g.kreis(X(s.x0 + P.v * k * T), Y, r, { w: 2, a: klemm(1.1 - r / g.w * .9, .15, 1) }); }
    if (P.v > SCHALL) { const m = Math.asin(SCHALL / P.v), l = g.w * 1.5; for (const q of [1, -1]) g.linie(X(x), Y, X(x) - l * Math.cos(m), Y + q * l * Math.sin(m), { w: 5, c: g.hi }); }
    g.c.restore(); g.linie(0, Y, g.w, Y, { w: 1.2, dash: [3, 6] });
    if (X(x) < g.w + 20) { g.kreis(X(x), Y, 11, { f: g.ink, w: 3, c: g.hi }); if (P.v) g.pfeil(X(x) + 13, Y, klemm(P.v * .35, 14, 90), 0, { w: 4 }); }
    const hx = X(P.zu.x), hy = klemm(Y - P.zu.y * S, 20, g.h - 20), h = dopplerHoer(s, P)[0]; s.mp = [hx, hy]; g.griff(hx, hy, 13); g.text(h ? 'hört ' + z(h.f, 0) + ' Hz' : 'hört noch nichts', hx, hy - 28, { s: 18, b: 700, rand: 1 });
  },
  hit: (s, P, x, y) => s.mp && Math.hypot(x - s.mp[0], y - s.mp[1]) < 36 ? 'h' : null, drag(s, P, x, y, h) { P.zu.x = klemm((x - s.g[0] * 200) / s.g[0], -190, 190); P.zu.y = (s.g[1] - y) / s.g[0]; }, win: (s, P) => P.v ? Math.max(1.5, 520 / P.v) : 5,
  out(s, P) { const h = dopplerHoer(s, P), v = P.v / SCHALL; return [['Der Hörer hört', 'f', h[0] ? h[0].f : 'noch nichts', h[0] ? 'Hz' : '', 0], ...(h[1] ? [['Zugleich als zweiter Ton', '', h[1].f, 'Hz', 0]] : []), ['Quelle kommt direkt näher', '', v < 1 ? P.f / (1 - v) : 'Überschall', v < 1 ? 'Hz' : '', 0], ['Quelle entfernt sich direkt', '', P.f / (1 + v), 'Hz', 0], ['Mach-Zahl', 'Ma', v, '', 2], ['Geschwindigkeit', '', P.v * 3.6, 'km/h', 0], ['Mach-Kegel, halber Winkel', '', v > 1 ? Math.asin(1 / v) / RAD : 'keiner', v > 1 ? '°' : '', 1]]; },
  gr: [{ n: 'Gehörte Frequenz', u: 'Hz', y: [['f', (s, P) => { const h = dopplerHoer(s, P)[0]; return h ? Math.min(h.f, 5 * P.f) : NaN; }]] }],
  f: [['Quelle kommt näher', `<i>f</i> = ${fr('<i>f</i>₀', '1 − <i>v</i>/<i>c</i>')}`], ['Quelle entfernt sich', `<i>f</i> = ${fr('<i>f</i>₀', '1 + <i>v</i>/<i>c</i>')}`], ['Mach-Kegel', 'sin <i>β</i> = <i>c</i> / <i>v</i>']],
  m: 'Schallgeschwindigkeit 343 m/s, Luft bei 20 °C. Das Bild ist 400 m breit. Gezeichnet ist alle 0,06 s eine Wellenfront, nicht jede einzelne Schwingung. Die Laufzeit des Schalls bis zum Hörer ist eingerechnet.',
  tips: [['Martinshorn mit 90 km/h', { v: 25, f: 440 }], ['Fast so schnell wie der Schall', { v: 320 }], ['Überschall: erst Stille, dann der Knall', { v: 515 }], ['Die Quelle steht', { v: 0 }]]
});
