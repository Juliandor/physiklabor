// Klasse 8, zweiter Teil: Messgeräte, Wechselstrom, Drahtwiderstand, Haushalt, Geschwindigkeit, Kräfte, optische Geräte
V_({
  id: 'messen', n: 'Strom und Spannung messen', q: 'Wo schließt man die Messgeräte an?', zieh: 'A ist der Stromstärkemesser, V der Spannungsmesser. Beide lassen sich auch falsch einbauen.',
  p: [W_('a', 'Stromstärkemesser', [[0, 'in Reihe zur Lampe'], [1, 'parallel zur Lampe'], [2, 'nicht eingebaut']], 0), W_('v', 'Spannungsmesser', [[0, 'parallel zur Lampe'], [1, 'in Reihe zur Lampe'], [2, 'nicht eingebaut']], 0), R_('U', 'Spannung der Batterie', 'U', 'V', 1.5, 12, .5, 6), R_('R', 'Widerstand der Lampe', 'R', 'Ω', 10, 100, 1, 30)],
  w(P) { const Ri = .5, RA = .1, RV = 1e7, z = P.a === 1 ? 1 / (1 / P.R + 1 / RA) : P.R, G = P.U / (Ri + z + (P.a === 0 ? RA : 0) + (P.v === 1 ? RV : 0)), UL = G * z; return { G, UL, IL: UL / P.R, IA: P.a === 0 ? G : P.a === 1 ? UL / RA : null, UV: P.v === 0 ? UL : P.v === 1 ? G * RV : null }; },
  init(s) { s.q = 0; s.p = 0; }, step(s, P, dt) { s.t += dt; const k = this.w(P); s.q += Math.min(260, k.G * 280) * dt; s.p += Math.min(260, (P.a === 1 ? k.IA : 0) * 280) * dt; },
  draw(g, s, P) {
    const k = this.w(P), L = 100, R = 520, T = 150, B = 330, w = { w: 3.5 }; g.pfad([[L, 235], [L, B], [R, B], [R, T], [L, T], [L, 221]], w); g.perlen([[L, 250], [L, B], [R, B], [R, T], [L, T], [L, 212]], s.q, 26); g.batterie(L, 228, z(P.U, 1) + ' V');
    if (P.v === 0) { g.pfad([[230, T], [230, 62], [390, 62], [390, T]], w); g.messer(310, 62, 'V', z(k.UV, 2) + ' V', { dy: -30 }); } if (P.a === 1) { g.pfad([[230, T], [230, 238], [390, 238], [390, T]], w); g.perlen([[390, T], [390, 238], [230, 238], [230, T]], s.p, 26); g.messer(310, 238, 'A', z(k.IA, 1) + ' A', { dy: 32 }); }
    for (const x of [230, 390]) if (P.v === 0 || P.a === 1) g.kreis(x, T, 5, { f: g.ink }); g.lampe(310, T, 24, k.UL * k.IL / 1.6); if (P.a === 0) g.messer(R, 240, 'A', z(k.IA * 1000, 0) + ' mA', { dx: 26, dy: 0, al: 'left' }); if (P.v === 1) g.messer(310, B, 'V', z(k.UV, 2) + ' V', { dy: -30 });
    g.text(P.a === 1 ? 'Kurzschluss: Die Sicherung im Messgerät brennt durch' : P.v === 1 ? 'Der Spannungsmesser lässt fast keinen Strom durch' : P.a === 0 && P.v === 0 ? 'Richtig angeschlossen' : 'Ein Messgerät fehlt', 320, 378, { s: 17, b: 600, c: P.a === 1 ? g.rot : g.ink });
  },
  out(s, P) { const k = this.w(P); return [['Stromstärkemesser zeigt', 'I', k.IA == null ? null : k.IA * 1000, 'mA', 0], ['Spannungsmesser zeigt', 'U', k.UV, 'V', 2], ['Strom durch die Lampe', '', k.IL * 1000, 'mA', 0]]; },
  f: [['Widerstand', `<i>R</i> = ${fr('<i>U</i>', '<i>I</i>')}`]], m: 'Der Stromstärkemesser hat 0,1 Ω, der Spannungsmesser 10 MΩ, die Batterie 0,5 Ω Innenwiderstand. Das sind übliche Werte.',
  tips: [['Richtig: A in Reihe, V parallel', {}], ['Falsch: A parallel, Kurzschluss', { a: 1 }], ['Falsch: V in Reihe, Lampe aus', { v: 1 }]]
});

V_({
  id: 'wechselstrom', n: 'Gleich- und Wechselstrom', q: 'Was macht der Strom aus der Steckdose anders?', zieh: 'Zeitlupe. In der Steckdose wechselt der Strom 100-mal je Sekunde die Richtung.', vor: 3,
  p: [W_('art', 'Quelle', [[0, 'Batterie (Gleichstrom)'], [1, 'Wechselspannung']], 1), R_('U', 'Größte Spannung', 'U', 'V', 1, 12, .5, 9), R_('f', 'Frequenz in Zeitlupe', 'f', 'Hz', .1, 1.5, .05, .4)],
  u: (P, t) => P.art ? P.U * Math.sin(TAU * P.f * t) : P.U, init(s) { s.q = 0; }, step(s, P, dt) { s.t += dt; s.q += this.u(P, s.t) * 14 * dt; },
  draw(g, s, P) {
    const u = this.u(P, s.t), L = 60, R = 270, T = 110, B = 320; g.pfad([[L, T], [R, T], [R, B], [L, B], [L, T]], { w: 3.5 }); g.perlen([[L, B], [R, B], [R, T], [L, T], [L, B]], s.q, 30); g.lampe(R, 215, 26, u * u / 90);
    if (P.art) { g.kreis(L, 215, 24, { f: g.bg, w: 2.5 }); g.pfad(linie(x => 215 - 8 * Math.sin(x / 14 * Math.PI), -14, 14, 20).map(([x, y]) => [L + x, y]), { w: 2.5 }); for (const [y, q] of [[172, u > 0], [258, u < 0]]) if (Math.abs(u) > .5) g.text(q ? '+' : '−', L - 32, y, { s: 24, b: 700, c: q ? g.rot : g.blau }); } else g.batterie(L, 215);
    if (Math.abs(u) > .3) g.pfeil(165 - Math.sign(u) * Math.abs(u) * 4, 70, Math.sign(u) * Math.abs(u) * 8, 0, { w: 4, c: g.blau }); g.text('Elektronen', 165, 42, { s: 15 });
    const [X, Y] = g.achsen(360, 70, 250, 270, [s.t - 5, s.t], [-13, 13], '', 'U / V', { zy: 1 }), a = Math.max(0, s.t - 5); g.pfad(linie(t => Y(this.u(P, t)), a, s.t, 160).map(([t, y]) => [X(t), y]), { w: 3, c: g.rot }); g.kreis(X(s.t), Y(u), 6, { f: g.rot }); g.text('Zeit', 604, 226, { s: 14 });
  },
  out(s, P) { const u = this.u(P, s.t); return [['Spannung jetzt', 'U', u, 'V', 1], ['Dauer einer Schwingung', 'T', P.art ? 1 / P.f : null, 's', 2], ['Richtungswechsel je Sekunde', '', P.art ? 2 * P.f : 0, '', 1]]; },
  gr: [{ n: 'Helligkeit der Lampe', u: '%', y: [['Leistung', function (s, P) { const u = P.art ? P.U * Math.sin(TAU * P.f * s.t) : P.U; return 100 * u * u / P.U / P.U; }]] }],
  f: [['Frequenz', `<i>f</i> = ${fr('1', '<i>T</i>')}`]], m: 'Die Lampe folgt hier der Spannung ohne Verzögerung. Ein echter Glühdraht kühlt zwischen den Wechseln kaum ab und flackert daher bei 50 Hz nicht sichtbar.',
  tips: [['Gleichstrom', { art: 0 }], ['Langsam hin und her', { f: .15 }], ['Schneller Wechsel', { f: 1.5 }]]
});

const RHO = [[.017, 'Kupfer'], [.027, 'Aluminium'], [.1, 'Eisen'], [.49, 'Konstantan'], [1e18, 'Kunststoff (Isolator)']];
V_({
  id: 'widerstand', n: 'Widerstand eines Drahts', q: 'Wovon hängt der Widerstand eines Drahts ab?', zieh: 'Die Elektronen stoßen im Draht ständig an die Atome und kommen nur langsam voran.', vor: 1,
  p: [W_('m', 'Material', RHO, .49), R_('L', 'Länge', 'L', 'm', .2, 2, .1, 1.2), R_('d', 'Durchmesser', 'd', 'mm', .1, 1, .05, .5)], w: P => P.m * P.L / (Math.PI * P.d * P.d / 4), init(s) { s.q = 0; },
  step(s, P, dt) { s.t += dt; const R = this.w(P); s.q += (R > 1e9 ? 0 : 14 + 150 / (1 + R / P.L * 1.4)) * dt; },
  draw(g, s, P) {
    const l = P.L * 270, h = 20 + P.d * 110, x = 320 - l / 2, y = 150 - h / 2, R = this.w(P), f = { .017: '#d98a5f', .027: '#d5dade', .1: '#a9afb5', .49: '#cdbb8d' }[P.m] ?? '#e8dfe6'; g.linie(x - 26, 150, x, 150, { w: 6 }); g.linie(x + l, 150, x + l + 26, 150, { w: 6 }); g.pfad([[x - 26, 150], [x - 26, 330], [320, 330], [x + l + 26, 330], [x + l + 26, 150]], { w: 3 }); g.kasten(x, y, l, h, { f, w: 2.5 }); g.c.save(); g.c.beginPath(); g.c.rect(x, y, l, h); g.c.clip();
    const n = Math.max(1, Math.round(h / 26)), D = 30; for (let j = 0; j < n; j++) for (let q = x + 15; q < x + l; q += D) { const i = q * 7.3 + j * 31; g.kreis(q + 1.6 * Math.sin(s.t * 19 + i), y + (j + .5) * h / n + 1.6 * Math.cos(s.t * 23 + i * 2), 7, { f: g.hi, w: 1.4 }); }
    const N = Math.round(l * h / 900); for (let i = 0; i < N; i++) { const a = i * 137.5, u = (((a * 3.1 + s.q) % l) + l) % l, v = h * ((i * .618) % 1), wo = P.m > 1e9 ? [x + 15 + 30 * (i % Math.max(1, Math.round(l / 30))) + 8 * Math.cos(s.t * 5 + i), y + h / n * ((i % n) + .5) + 8 * Math.sin(s.t * 5 + i)] : [x + u + 5 * Math.sin(s.t * 13 + a), klemm(y + v + 7 * Math.sin(s.t * 9 + a * 2), y + 4, y + h - 4)]; g.kreis(...wo, 4.4, { f: g.blau }); } g.c.restore();
    g.kasten(230, 302, 180, 56, { f: g.hi, w: 2.5, r: 6 }); g.text(R > 1e9 ? 'kein Strom' : z(R, R < 1 ? 3 : R < 100 ? 2 : 0) + ' Ω', 320, 331, { s: 22, b: 700, halo: false }); g.text(RHO.find(q => q[0] === P.m)[1], 320, 246, { s: 16, b: 600 }); g.text('Ohmmeter', 320, 376, { s: 15 });
  },
  out(s, P) { const R = this.w(P); return [['Widerstand', 'R', R > 1e9 ? 'praktisch unendlich' : R, 'Ω', 3], ['Querschnitt', 'A', Math.PI * P.d * P.d / 4, 'mm²', 3], ['Strom bei 1,5 V', 'I', R > 1e9 ? 0 : 1.5 / R, 'A', 2]]; },
  gr: [{ n: 'Widerstand und Länge', u: 'Ω', xn: 'Länge', xu: 'm', kurve(s, P) { const k = P.m > 1e9 ? 0 : P.m / (Math.PI * P.d * P.d / 4); return { x: [0, 2], s: [{ n: 'R', p: [[0, 0], [2, 2 * k]] }], m: [P.L, k * P.L, ''] }; } }, { n: 'Widerstand und Durchmesser', u: 'Ω', xn: 'Durchmesser', xu: 'mm', kurve(s, P) { const k = P.m > 1e9 ? 0 : P.m * P.L * 4 / Math.PI; return { x: [.1, 1], s: [{ n: 'R', p: linie(d => k / d / d, .1, 1) }], m: [P.d, k / P.d ** 2, ''] }; } }],
  f: [['Drahtwiderstand', `<i>R</i> = <i>ρ</i> · ${fr('<i>L</i>', '<i>A</i>')}`]], m: 'Spezifischer Widerstand bei 20 °C. Bei sehr kleinem Widerstand misst ein echtes Gerät auch seine Kabel mit.',
  tips: [['Doppelte Länge, doppelter Widerstand', { L: 2, d: .5 }], ['Doppelter Durchmesser, ein Viertel', { d: 1 }], ['Kupfer leitet viel besser', { m: .017 }], ['Isolator: Elektronen bleiben an ihren Atomen', { m: 1e18 }]]
});

const GERAETE = [['k', 'Kocher', 2200], ['f', 'Föhn', 1800], ['t', 'Toaster', 900], ['l', 'Lampe', 12]];
V_({
  id: 'haushalt', n: 'Stromkreise im Haushalt', q: 'Warum fliegt die Sicherung heraus?', zieh: 'Alle Geräte einer Küche hängen parallel an einer Leitung mit einer Sicherung für 16 A.', btn: [['Sicherung wieder einschalten', s => { s.aus = 0; s.w = 0; }]],
  p: [S_('k', 'Wasserkocher, 2200 W', 1), S_('f', 'Föhn, 1800 W', 0), S_('t', 'Toaster, 900 W', 0), S_('l', 'Lampe, 12 W', 1), S_('ks', 'Kurzschluss im Toaster', 0)],
  I(s, P) { if (s.aus) return [0, 0, 0, 0]; return GERAETE.map(([k, , w]) => k === 't' && P.ks ? 400 : P[k] ? w / 230 : 0); }, init(s) { s.q = [0, 0, 0, 0]; s.g = 0; s.w = 0; s.aus = 0; },
  step(s, P, dt) { s.t += dt; const I = this.I(s, P), G = I.reduce((a, b) => a + b); I.forEach((i, j) => s.q[j] += Math.min(i, 30) * 14 * dt); s.g += Math.min(G, 30) * 14 * dt; if (G > 100) s.w += dt * 8; else if (G > 18) s.w += dt * (G / 16 - 1) * 1.6; else s.w = Math.max(0, s.w - dt * .3); if (s.w > 1) { s.aus = 1; s.w = 1; } },
  draw(g, s, P) {
    const I = this.I(s, P), G = I.reduce((a, b) => a + b), T = 90, B = 336, xs = [240, 350, 460, 570], w = { w: 3.5 }; g.linie(30, T, 96, T, w); g.linie(154, T, xs[3], T, w); g.linie(30, B, xs[3], B, w); g.kasten(96, T - 26, 58, 52, { f: s.aus ? g.rot : g.hi, w: 2.5, r: 5 }); s.aus ? g.linie(108, T + 4, 142, T - 16, { w: 5, c: g.auf }) : g.linie(108, T, 142, T, { w: 5 }); g.text(s.aus ? 'aus' : '16 A', 125, T + 42, { s: 15, b: 700 }); g.text('Sicherung', 125, T - 42, { s: 15 });
    g.perlen([[30, T], [96, T]], s.g, 24); let ph = s.g; xs.forEach((x, i) => { const st = i ? xs[i - 1] : 154; if (I.slice(i).some(q => q)) { g.perlen([[st, T], [x, T]], ph, 24); g.perlen([[x, B], [st === 154 ? 30 : st, B]], ph, 24); } ph -= s.q[i]; });
    GERAETE.forEach(([k, n, W], i) => { const x = xs[i], ku = k === 't' && P.ks, an = P[k] || ku; g.linie(x, T, x, 128, w); an ? g.linie(x, 128, x, 160, { w: 4 }) : g.linie(x - 15, 130, x, 160, { w: 4 }); g.linie(x, 160, x, B, w); if (an && !s.aus) g.perlen([[x, T], [x, B]], s.q[i], 24); g.kreis(x, 128, 3.5, { f: g.ink }); g.kreis(x, 160, 3.5, { f: g.ink }); if (ku) { g.pfad([[x + 4, 196], [x - 12, 226], [x + 6, 226], [x - 8, 260]], { w: 5, c: g.gelb }); } else { g.kasten(x - 40, 200, 80, 62, { f: an && !s.aus ? g.schein : g.bg, w: 2.5, r: 6 }); g.text(W + ' W', x, 231, { s: 14, b: 600, halo: false, c: an && !s.aus ? g.auf : g.ink }); } g.text(n, x, 288, { s: 15, b: 600 }); });
    g.text('Außenleiter, 230 V', 570, 62, { al: 'right', s: 14, c: g.matt }); g.text('Neutralleiter', 60, B + 24, { al: 'left', s: 14, c: g.matt }); g.text(s.aus ? 'Die Sicherung hat abgeschaltet' : G > 18 ? 'Überlast: Die Leitung wird heiß' : `Gesamtstrom ${z(G, 1)} A`, 400, B + 40, { s: 17, b: 700, c: s.aus || G > 16 ? g.rot : g.ink });
  },
  out(s, P) { const I = this.I(s, P), G = I.reduce((a, b) => a + b); return [['Gesamtstrom', 'I', G, 'A', 1], ['Leistung', 'P', G > 100 ? null : G * 230, 'W', 0], ['Sicherung', '', s.aus ? 'abgeschaltet' : G > 18 ? 'überlastet' : 'in Ordnung', '']]; },
  gr: [{ n: 'Gesamtstrom', u: 'A', y: [['Strom', function (s, P) { return s.aus ? 0 : Math.min(60, GERAETE.reduce((a, [k, , w]) => a + (k === 't' && P.ks ? 400 : P[k] ? w / 230 : 0), 0)); }]] }],
  f: [['Strom eines Geräts', `<i>I</i> = ${fr('<i>P</i>', '<i>U</i>')}`], ['Parallelschaltung', '<i>I</i> = <i>I</i><sub>1</sub> + <i>I</i><sub>2</sub> + …']], m: 'Niemals an der Steckdose experimentieren, 230 V sind lebensgefährlich. Schutzleiter und FI-Schalter sind nicht gezeichnet. Bei leichter Überlast schaltet eine echte Sicherung erst nach Minuten ab.',
  tips: [['Kocher und Föhn zusammen', { k: 1, f: 1 }], ['Nur Lampe und Toaster', { k: 0, t: 1 }], ['Kurzschluss', { k: 0, ks: 1 }]]
});

const KRATER = [[-.35, -.3, .24], [.3, -.45, .16], [.35, .25, .28], [-.2, .42, .18], [-.62, .15, .13], [.02, -.02, .1]];
function fernmond(g, x, y, r, R, sg) { g.c.save(); g.c.beginPath(); g.c.arc(x, y, R, 0, TAU); g.flaeche('#05070f'); g.c.clip(); g.kreis(x, y, r, { f: '#e8e4d6', w: 0 }); for (const [u, v, q] of KRATER) g.kreis(x + sg * u * r, y + sg * v * r, q * r, { f: '#bdb8a6', w: 0 }); g.c.restore(); g.kreis(x, y, R, { w: 2 }); }
V_({
  id: 'lupe', n: 'Lupe', q: 'Warum sieht man durch eine Lupe mehr?', still: 1, zieh: 'Das Blatt nahe an die Linse schieben. Die gestrichelten Strahlen kommen scheinbar vom großen Bild.',
  p: [R_('f', 'Brennweite', 'f', 'cm', 3, 12, .5, 6), R_('g', 'Abstand des Blatts', 'g', 'cm', 1, 11.8, .1, 4.5)], w(P) { const g = Math.min(P.g, P.f * .985), b = g * P.f / (P.f - g); return { g, b, V: 25 / g, A: b / g }; },
  draw(g, s, P) {
    const k = this.w(P), S = 17, X = 440, Y = 175, G = 26, x = X - k.g * S, xb = X - k.b * S, H = G * k.A; g.linie(10, Y, 630, Y, { w: 1.2, c: g.matt }); for (const q of [-1, 1]) { g.linie(X + q * P.f * S, Y - 7, X + q * P.f * S, Y + 7, { w: 2 }); g.text('F', X + q * P.f * S, Y + 22, { s: 15, it: 1, serif: 1 }); }
    const F = [X + P.f * S, Y]; g.pfad([[x, Y - G], [X, Y - G], [X + 190, Y - G + G / (P.f * S) * 190]], { w: 2, c: g.rot }); g.pfad([[x, Y - G], [X + 190, Y - G + G / (k.g * S) * (190 + k.g * S)]], { w: 2, c: g.gelb }); g.linie(X, Y - G, xb, Y - H, { w: 1.4, c: g.rot, dash: [5, 6] }); g.linie(x, Y - G, xb, Y - H, { w: 1.4, c: g.gelb, dash: [5, 6] });
    g.pfeil(x, Y, 0, -G, { w: 4, c: g.gruen }); if (xb > -500) g.pfeil(xb, Y, 0, -H, { w: 4, c: g.blau, a: .8 }); g.c.beginPath(); g.c.ellipse(X, Y, 11, 82, 0, 0, TAU); g.flaeche(g.wasser, .55); g.strich({ w: 2 }); auge(g, X + 130, Y + 4, Math.PI, 20);
    const bl = (x, V, t) => { const R = 62, r = 7; g.c.save(); g.c.beginPath(); g.c.arc(x, 318, R, 0, TAU); g.flaeche('#f6f4ec'); g.c.clip(); g.c.fillStyle = '#111'; g.c.font = `${r * V * 1.5}px ${SERIF}`; g.c.textAlign = 'center'; g.c.textBaseline = 'middle'; if (!g.stumm) g.c.fillText('Lupe', x, 318); g.c.restore(); g.kreis(x, 318, R, { w: 2 }); g.text(t, x + R + 12, 318, { al: 'left', s: 15 }); }; bl(80, 1, 'ohne Lupe'); bl(330, k.V, `mit Lupe, ${z(k.V, 1)}-fach`);
  },
  hit: (s, P, x, y) => Math.abs(x - 440 + Math.min(P.g, P.f * .985) * 17) < 26 && y > 110 && y < 240 ? 'g' : null, drag: (s, P, x, y, h, setze) => setze({ g: klemm((440 - x) / 17, 1, P.f - .1) }),
  out(s, P) { const k = this.w(P); return [['Vergrößerung', 'V', k.V, 'fach', 1], ['Entfernung des Bilds', 'b', -k.b, 'cm', 1], ['Bild größer als Blatt', 'B/G', k.A, 'fach', 1]]; },
  f: [['Linsengleichung', `${fr('1', '<i>f</i>')} = ${fr('1', '<i>g</i>')} + ${fr('1', '<i>b</i>')}`], ['Vergrößerung mit entspanntem Auge', `<i>V</i> = ${fr('25 cm', '<i>f</i>')}`]], m: 'Verglichen wird mit dem Blatt in 25 cm Entfernung, dem kürzesten bequemen Leseabstand. Das Auge sitzt dicht an der Linse. Das Bild ist virtuell, darum ist seine Entfernung negativ.',
  tips: [['Blatt fast im Brennpunkt', { f: 6, g: 5.9 }], ['Stärkere Lupe', { f: 3, g: 2.8 }], ['Blatt weit weg vom Brennpunkt', { f: 10, g: 3 }]]
});

V_({
  id: 'fernrohr', n: 'Fernrohr', q: 'Wie holt ein Fernrohr den Mond heran?', still: 1, zieh: 'Unten: der Mond mit bloßem Auge und durch das Fernrohr.',
  p: [W_('art', 'Bauart', [[0, 'Kepler: zwei Sammellinsen'], [1, 'Galilei: Okular als Zerstreuungslinse']], 0), R_('a', 'Brennweite des Objektivs', 'f_1', 'cm', 40, 100, 1, 80), R_('b', 'Brennweite des Okulars', 'f_2', 'cm', 4, 20, .5, 10)],
  draw(g, s, P) {
    const S = 3.7, X = 110, Y = 120, a = P.a * S, b = P.b * S, sg = P.art ? -1 : 1, X2 = X + a + sg * b, h = Math.min(30, .55 * b), ta = h / a, tb = -sg * h / b; g.linie(10, Y, 630, Y, { w: 1.2, c: g.matt }); g.kasten(X - 8, Y - 62, X2 - X + 16, 124, { f: g.hi, fa: .16 });
    for (const [y0, f] of [[-40, g.rot], [0, g.gelb], [40, g.gruen]]) { const y2 = Y + y0 + (h - y0) * (X2 - X) / a; g.pfad([[X - 100, Y + y0 - 100 * ta], [X, Y + y0], [X2, y2], [X2 + 95, y2 + 95 * tb]], { w: 2, c: f }); if (P.art) g.linie(X2, y2, X + a, Y + h, { w: 1.2, c: f, dash: [4, 5] }); }
    if (!P.art) g.pfeil(X + a, Y, 0, h, { w: 4, c: g.blau, k: 9 }); g.c.beginPath(); g.c.ellipse(X, Y, 10, 62, 0, 0, TAU); g.flaeche(g.wasser, .6); g.strich({ w: 2 }); if (P.art) { g.c.beginPath(); g.c.moveTo(X2 - 8, Y - 34); g.c.quadraticCurveTo(X2 - 1, Y, X2 - 8, Y + 34); g.c.lineTo(X2 + 8, Y + 34); g.c.quadraticCurveTo(X2 + 1, Y, X2 + 8, Y - 34); g.c.closePath(); } else { g.c.beginPath(); g.c.ellipse(X2, Y, 9, 34, 0, 0, TAU); } g.flaeche(g.wasser, .6); g.strich({ w: 2 });
    g.text('Objektiv', X, 34, { s: 15 }); g.text('Okular', X2, 34, { s: 15 }); if (!P.art) g.text('Zwischenbild', X + a - 8, Y + 62 + 14, { s: 14, al: 'right' }); const V = P.a / P.b; fernmond(g, 130, 306, 7, 72, 1); fernmond(g, 400, 306, 7 * V, 72, -sg); g.text('bloßes Auge', 130, 218, { s: 15 }); g.text(`${z(V, 1)}-fach${P.art ? '' : ', auf dem Kopf'}`, 400, 218, { s: 15 });
  },
  out: (s, P) => [['Vergrößerung', 'V', P.a / P.b, 'fach', 1], ['Länge des Fernrohrs', 'L', P.a + (P.art ? -P.b : P.b), 'cm', 1], ['Bild', '', P.art ? 'aufrecht' : 'umgekehrt', '']],
  gr: [{ n: 'Vergrößerung bei verschiedenen Okularen', u: 'fach', xn: 'Brennweite des Okulars', xu: 'cm', kurve: (s, P) => ({ x: [4, 20], s: [{ n: 'V', p: linie(b => P.a / b, 4, 20) }], m: [P.b, P.a / P.b, ''] }) }], f: [['Vergrößerung', `<i>V</i> = ${fr('<i>f</i><sub>1</sub>', '<i>f</i><sub>2</sub>')}`]],
  m: 'Gezeichnet ist ein Lichtbündel vom oberen Mondrand, die Winkel sind stark übertrieben. Niemals durch ein Fernrohr in die Sonne schauen, das macht sofort blind.', tips: [['Kepler-Fernrohr', { art: 0 }], ['Galilei-Fernrohr, wie im Opernglas', { art: 1, a: 40, b: 10 }], ['Starke Vergrößerung', { a: 100, b: 5 }]]
});

V_({
  id: 'tempo', n: 'Geschwindigkeit messen', q: 'Wie schnell ist der Wagen?', live: 0, einmal: 1, zieh: 'Die Uhr läuft von der ersten bis zur zweiten Marke.', vor: 1.4,
  p: [W_('v', 'Wagen', [[.42, 'Wagen A'], [.87, 'Wagen B'], [1.63, 'Wagen C']], .87), R_('x', 'Messstrecke', 'Δx', 'm', .2, 1.6, .05, 1), W_('me', 'Zeitmessung', [[0, 'Lichtschranken'], [1, 'Stoppuhr von Hand']], 0)],
  init(s) { s.f = [normal() * .09, normal() * .09]; }, z(s, P) { const a = .5 / P.v + (P.me ? s.f[0] : 0), b = (.5 + P.x) / P.v + (P.me ? s.f[1] : 0); return { a, b, d: Math.max(.01, b - a) }; }, step(s, P, dt) { s.t += dt; const e = 2.35 / P.v; if (s.t >= e) { s.t = e; s.done = 1; } },
  draw(g, s, P) {
    const S = 250, X = v => 30 + v * S, k = this.z(s, P), x = P.v * s.t, u = klemm(s.t - k.a, 0, k.d), an = s.t > k.a && s.t < k.b; g.boden(290, 30 + .5 * S, S, 'm', -.4, 1.9);
    for (const q of [.5, .5 + P.x]) { if (P.me) { g.linie(X(q), 180, X(q), 290, { w: 3 }); g.pfad([[X(q), 180], [X(q) + 26, 190], [X(q), 200]], { zu: 1, f: g.rot, w: 1.5 }); } else { const zu = x > q - .22 && x < q + .001 || x - .22 < q && x > q; g.kasten(X(q) - 9, 196, 18, 18, { f: g.stahl }); g.kasten(X(q) - 9, 276, 18, 14, { f: g.stahl }); g.linie(X(q), 214, X(q), 276, { w: 2.5, c: g.rot, dash: zu ? [2, 60] : [] }); } }
    const w = X(x); g.kasten(w - 56, 240, 56, 30, { f: g.blau, w: 2, r: 4 }); for (const q of [-44, -12]) g.kreis(w + q, 278, 11, { f: g.stahl }); g.kasten(230, 46, 180, 72, { f: g.hi, w: 2.5, r: 8 }); g.text(z(u, P.me ? 1 : 3) + ' s', 320, 84, { s: 30, b: 700, halo: false }); if (an) g.kreis(392, 62, 5, { f: g.rot });
    g.linie(X(.5), 158, X(.5 + P.x), 158, { w: 1.6 }); for (const q of [.5, .5 + P.x]) g.linie(X(q), 150, X(q), 166, { w: 1.6 }); g.text(`${z(P.x, 2)} m`, X(.5 + P.x / 2), 140, { s: 16, b: 600 });
  },
  out(s, P) { const k = this.z(s, P), f = s.t >= k.b, v = f ? P.x / (P.me ? Math.max(.1, Math.round(k.d * 10) / 10) : k.d) : null; return [['Gemessene Zeit', 'Δt', f ? k.d : null, 's', P.me ? 1 : 3], ['Geschwindigkeit', 'v', v, 'm/s', 2], ['Umgerechnet', '', v == null ? null : v * 3.6, 'km/h', 1]]; },
  gr: [{ n: 'Ort und Zeit', u: 'm', y: [['Ort', (s, P) => P.v * s.t - .5]] }], f: [['Geschwindigkeit', `<i>v</i> = ${fr('Δ<i>x</i>', 'Δ<i>t</i>')}`], ['Umrechnung', '1 m/s = 3,6 km/h']],
  m: 'Beim Stoppen von Hand kommt zu jedem Zeitpunkt ein zufälliger Fehler von etwa 0,1 s. Mit „Von vorn“ misst man noch einmal und erhält einen anderen Wert.', tips: [['Von Hand auf kurzer Strecke: ungenau', { v: 1.63, x: .3, me: 1 }], ['Von Hand auf langer Strecke: besser', { v: 1.63, x: 1.6, me: 1 }], ['Lichtschranken', { v: 1.63, x: 1 }]]
});

const STROBO = [
  { n: 'Ballwurf', T: 1.2, S: 82, x0: 40, y0: 350, f: t => [4 * t, 1.6 + 5 * t - 4.905 * t * t], v: t => [4, 5 - 9.81 * t] },
  { n: 'Kurvenfahrt', T: 1.9, S: 70, x0: 60, y0: 340, f: t => t < .5 ? [4 * t, .3] : t < .5 + 2 * Math.PI / 8 * 1.2 ? (a => [2 + 2.4 * Math.sin(a), .3 + 2.4 * (1 - Math.cos(a))])((t - .5) * 4 / 2.4) : [4.4, 2.7 + 4 * (t - .5 - Math.PI * .3)], v: t => t < .5 ? [4, 0] : t < .5 + Math.PI * .3 ? (a => [4 * Math.cos(a), 4 * Math.sin(a)])((t - .5) * 4 / 2.4) : [0, 4] },
  { n: 'Ball an der Bande', T: 1.5, S: 74, x0: 50, y0: 92, f: t => t < .75 ? [3.4 * t, -3.7 * t] : [2.55 + 3.1 * (t - .75), -2.775 + 2.9 * (t - .75)], v: t => t < .75 ? [3.4, -3.7] : [3.1, 2.9] }];
V_({
  id: 'strobo', n: 'Pfeile für die Geschwindigkeit', q: 'Wie zeichnet man eine Geschwindigkeitsänderung?', live: 1, einmal: 1, zieh: 'Alle 0,1 s ein Bild. Rechts werden die Pfeile zweier Bilder am gleichen Punkt angesetzt.', vor: 2,
  p: [W_('b', 'Bewegung', STROBO.map((q, i) => [i, q.n]), 0, { live: 0 }), R_('i', 'Bild Nummer', 'n', '', 1, 11, 1, 4), S_('al', 'Alle Pfeile zeigen', 0)], init(s) { }, step(s, P, dt) { const B = STROBO[P.b]; s.t = Math.min(B.T, s.t + dt * .7); if (s.t >= B.T) s.done = 1; },
  draw(g, s, P) {
    const B = STROBO[P.b], n = Math.floor(s.t / .1 + 1e-6), i = Math.min(P.i, Math.round(B.T * 10) - 1), O = t => { const [x, y] = B.f(t); return [B.x0 + x * B.S, B.y0 - y * B.S]; }, K = 13; if (P.b === 0) g.boden(350, 40, 82, 'm', 0, 5); else if (P.b === 1) { const p = linie(t => t, 0, B.T, 60).map(([t]) => O(t)); g.pfad(p, { w: 44, c: g.grau }); g.pfad(p, { w: 1.5, c: g.hi, dash: [10, 9] }); } else g.kasten(20, B.y0 + 2.775 * B.S + 12, 420, 18, { f: g.stahl });
    for (let j = 0; j <= n; j++) { const [x, y] = O(j * .1), [a, b] = B.v(j * .1); if (P.b === 1) autoOben(g, x, y, -Math.atan2(b, a), .8, j === i || j === i + 1 ? g.rot : g.hi); else g.kreis(x, y, 11, { f: j === i || j === i + 1 ? g.rot : g.hi, w: 1.6 }); }
    const pf = (j, o) => { const [x, y] = O(j * .1), [a, b] = B.v(j * .1 + (P.b === 2 ? 1e-6 : 0)); g.pfeil(x, y, a * K, -b * K, o); }; if (P.al) for (let j = 0; j <= n; j++) if (j !== i && j !== i + 1) pf(j, { w: 2, c: g.matt }); if (n >= i) pf(i, { w: 4, c: g.blau }); if (n > i) pf(i + 1, { w: 4, c: g.gruen });
    g.kasten(462, 40, 160, 300, { f: g.hi, fa: .55 }); if (n > i) { const a = B.v(i * .1), b = B.v((i + 1) * .1 + (P.b === 2 ? 1e-6 : 0)), q = 20, l = [Math.min(0, a[0], b[0]), Math.max(0, a[0], b[0])], h = [Math.min(0, a[1], b[1]), Math.max(0, a[1], b[1])], x = 542 - (l[0] + l[1]) / 2 * q, y = 190 + (h[0] + h[1]) / 2 * q; g.pfeil(x, y, a[0] * q, -a[1] * q, { w: 4, c: g.blau }); g.pfeil(x, y, b[0] * q, -b[1] * q, { w: 4, c: g.gruen }); g.pfeil(x + a[0] * q, y - a[1] * q, (b[0] - a[0]) * q, -(b[1] - a[1]) * q, { w: 4, c: g.rot }); g.text('Δv', 542, 316, { s: 19, b: 700, c: g.rot, halo: false }); } g.text(`Bild ${i} und ${i + 1}`, 542, 62, { s: 15, b: 600, halo: false });
  },
  out(s, P) { const B = STROBO[P.b], i = Math.min(P.i, Math.round(B.T * 10) - 1), a = B.v(i * .1), b = B.v((i + 1) * .1 + 1e-6); return [['Tempo vorher', 'v_1', Math.hypot(...a), 'm/s', 2], ['Tempo nachher', 'v_2', Math.hypot(...b), 'm/s', 2], ['Geschwindigkeitsänderung', 'Δv', Math.hypot(b[0] - a[0], b[1] - a[1]), 'm/s', 2]]; },
  f: [['Geschwindigkeitsänderung', '<span class="ue">v</span><sub>2</sub> = <span class="ue">v</span><sub>1</sub> + Δ<span class="ue">v</span>']], m: 'Ohne Luftwiderstand. Der Pfeil gilt für den Augenblick, in dem das Bild entsteht, darum liegt er an der Bahn an.',
  tips: [['Beim Wurf zeigt Δv immer nach unten', { b: 0, i: 6 }], ['In der Kurve zeigt Δv nach innen', { b: 1, i: 9 }], ['An der Bande zeigt Δv von der Wand weg', { b: 2, i: 7 }]]
});

const ORTE = [[9.81, 'Erde'], [1.62, 'Mond'], [3.72, 'Mars'], [24.8, 'Jupiter']];
V_({
  id: 'gewicht', n: 'Masse und Gewichtskraft', q: 'Wäre ein Rucksack auf dem Mond leichter?', zieh: 'Links zieht das Gewicht an einem Kraftmesser, rechts steht es auf einer Balkenwaage.', vor: 4, tf: () => '',
  p: [W_('g', 'Ort', ORTE, 9.81), R_('m', 'Masse', 'm', 'kg', .5, 5, .5, 4)], init(s, P, alt) { s.x = alt?.x ?? 0; s.v = 0; s.a = .12; s.w = 0; }, step(s, P, dt) { s.t += dt; const z = P.m * P.g; teil(dt, .01, h => { s.v += (-40 * (s.x - z) - 3.4 * s.v) * h; s.x += s.v * h; s.w += (-14 * s.a - 2 * s.w) * h; s.a += s.w * h; }); },
  draw(g, s, P) {
    const X = 170, y = 70 + s.x * 1.35, f = { 9.81: '#7fb069', 1.62: '#b9b5a7', 3.72: '#c9693f', 24.8: '#d9a779' }[P.g]; g.kasten(0, 360, 640, 40, { f, w: 0 }); g.linie(0, 360, 640, 360, { w: 2.2 }); g.linie(110, 24, 230, 24, { w: 6 }); g.kasten(X - 17, 36, 34, 176, { f: g.hi, w: 2.5, r: 4 }); g.linie(X, 24, X, 36, { w: 3 }); for (let F = 0; F <= 120; F += 20) { const q = 48 + F * 1.35; g.linie(X - 17, q, X - 8, q, { w: 1.5 }); if (F % 40 === 0) g.text(F + ' N', X - 26, q, { al: 'right', s: 14 }); } const q = 48 + s.x * 1.35; g.linie(X - 13, q, X + 13, q, { w: 5, c: g.rot }); g.linie(X, 212, X, 232, { w: 3 });
    const r = 14 + 7 * Math.cbrt(P.m), k = 232; const y2 = k; g.kasten(X - r, y2, 2 * r, 2 * r, { f: g.stahl, w: 2 }); g.text(z(P.m, 1) + ' kg', X, y2 + r, { s: 14, b: 700, halo: false, c: '#ffffff' }); const L = P.m * P.g * .95; g.pfeil(X + r + 16, y2 + r - 16, 0, Math.max(8, Math.min(L, 118)), { w: 4.5, c: g.rot, l: 'F_G' });
    const S = waage(g, 460, 120, 110, s.a, 110, 352); for (const [u, v] of S) { g.kasten(u - r, v - 2 * r, 2 * r, 2 * r, { f: g.stahl, w: 2 }); } g.text('Vergleich mit Wägestücken', 460, 60, { s: 15 }); g.text(ORTE.find(o => o[0] === P.g)[1], 460, 88, { s: 20, b: 700 });
  },
  out: (s, P) => [['Gewichtskraft', 'F_G', P.m * P.g, 'N', 1], ['Masse auf der Balkenwaage', 'm', P.m, 'kg', 1], ['Ortsfaktor', 'g', P.g, 'N/kg', 2]],
  gr: [{ n: 'Gewichtskraft und Masse', u: 'N', xn: 'Masse', xu: 'kg', kurve: (s, P) => ({ x: [0, 5], s: [{ n: 'Hier', p: [[0, 0], [5, 5 * P.g]] }, { n: 'Erde', p: [[0, 0], [5, 49.05]] }], m: [P.m, P.m * P.g, ''] }), leg: ['Hier', 'Erde'] }], f: [['Gewichtskraft', '<i>F</i><sub>G</sub> = <i>m</i> · <i>g</i>']],
  m: 'Jupiter hat keine feste Oberfläche, der Wert gilt an der Obergrenze der Wolken.', tips: [['Auf dem Mond: ein Sechstel der Kraft', { g: 1.62 }], ['Auf dem Jupiter', { g: 24.8 }], ['5 kg auf der Erde', { m: 5 }]]
});

V_({
  id: 'autofahrt', n: 'Kräfte beim Autofahren', q: 'Warum wird ein Auto bei Vollgas nicht beliebig schnell?', zieh: 'Zeitraffer. Die Pfeile zeigen Antriebskraft und Widerstand.', rate: 4, win: 90, vor: 6,
  p: [R_('F', 'Antriebskraft', 'F_A', 'N', 0, 4000, 50, 1000), R_('m', 'Masse', 'm', 'kg', 800, 2500, 50, 1300), S_('o', 'Ohne Reibung und Luftwiderstand', 0)], W: (s, P) => P.o ? 0 : (s.v > .01 ? .012 * P.m * 9.81 : Math.min(P.F, .012 * P.m * 9.81)) + .39 * s.v * s.v, init(s, P, alt) { s.v = alt?.v ?? 0; s.x = 0; },
  step(s, P, dt) { s.t += dt; teil(dt, .05, h => { s.v = Math.max(0, s.v + (P.F - this.W(s, P)) / P.m * h); s.x += s.v * h; }); if (s.v > 110) s.v = 110; },
  draw(g, s, P) {
    const W = this.W(s, P), S = 9, o = (s.x * S / 4) % 160; for (let i = -1; i < 6; i++) { const x = i * 160 - o + 60; g.linie(x, 190, x, 262, { w: 5, c: g.stahl }); g.kreis(x, 176, 24, { f: '#5f9a58', w: 1.5 }); } g.grund(0, 290, 640, 110); for (let i = -1; i < 9; i++) g.kasten(i * 90 - (s.x * S) % 90, 322, 48, 7, { f: g.hi }); auto(g, 320, 290, 1.7, g.rot);
    const L = F => Math.min(170, F / 4000 * 210); if (P.F) g.pfeil(414, 262, L(P.F), 0, { w: 6, c: g.blau, k: 15 }); if (W > 5) g.pfeil(226, 262, -L(W), 0, { w: 6, c: g.gruen, k: 15 }); g.text(`Antrieb ${z(P.F, 0)} N`, 632, 372, { al: 'right', s: 16, b: 600, c: g.blau, halo: g.erde }); g.text(`Widerstand ${z(W, 0)} N`, 8, 372, { al: 'left', s: 16, b: 600, c: g.gruen, halo: g.erde });
    const d = P.F - W; g.text(Math.abs(d) < 12 ? (s.v < .1 ? 'Das Auto steht' : 'Kräftegleichgewicht: Die Geschwindigkeit bleibt gleich') : d > 0 ? 'Der Antrieb überwiegt: Das Auto wird schneller' : 'Der Widerstand überwiegt: Das Auto wird langsamer', 320, 34, { s: 17, b: 600 }); g.text(z(s.v * 3.6, 0) + ' km/h', 320, 84, { s: 34, b: 700 });
  },
  out(s, P) { const W = this.W(s, P); return [['Geschwindigkeit', 'v', s.v * 3.6, 'km/h', 0], ['Gesamtkraft', 'F', P.F - W, 'N', 0], ['Beschleunigung', 'a', (P.F - W) / P.m, 'm/s²', 2]]; },
  gr: [{ n: 'Geschwindigkeit', u: 'km/h', y: [['Geschwindigkeit', s => s.v * 3.6]] }, { n: 'Kräfte', u: 'N', y: [['Antrieb', (s, P) => P.F], ['Widerstand', function (s, P) { return VERSUCHE.find(v => v.id === 'autofahrt').W(s, P); }]] }], f: [['Trägheitssatz', '<i>F</i> = 0, dann ist <i>v</i> konstant'], ['Grundgleichung', '<i>F</i> = <i>m</i> · <i>a</i>']],
  m: 'Rollreibung 1,2 % der Gewichtskraft, Luftwiderstand wie bei einem Mittelklassewagen. Die Antriebskraft bleibt hier bei jeder Geschwindigkeit gleich.', tips: [['Vom Gas gehen', { F: 0 }], ['Ohne Reibung: immer schneller', { o: 1, F: 1000 }], ['Viel Antrieb', { F: 3000 }]]
});

const REIB = [[0, 'Holz auf Holz', .5, .3], [1, 'Gummi auf Asphalt', .9, .7], [2, 'Stahl auf Stahl', .2, .12], [3, 'Stahl auf Eis', .03, .015]];
V_({
  id: 'reibkraft', n: 'Haft- und Gleitreibung', q: 'Warum ist das Losziehen am schwersten?', live: 0, einmal: 1, zieh: 'Eine Hand zieht den Klotz gleichmäßig an einem Kraftmesser.', vor: 1.5,
  p: [W_('r', 'Unterlage', REIB.map(q => q.slice(0, 2)), 0), R_('m', 'Masse', 'm', 'kg', .5, 5, .5, 2)], init(s) { s.x = 0; s.v = 0; s.h = 0; s.f = 0; s.mx = 0; },
  step(s, P, dt) { const [, , H, G] = REIB[P.r], N = P.m * 9.81, D = 160, u = .16 + .1 * (P.m * H > 2); teil(dt, .002, h => { s.t += h; s.h += u * h; s.f = Math.max(0, D * (s.h - s.x)); s.mx = Math.max(s.mx, s.f); if (s.v > 0 || s.f > H * N) { s.v += (s.f - G * N - 6 * (s.v - u)) / P.m * h; s.x += Math.max(0, s.v) * h; if (s.v <= 0) s.v = 0; } }); if (s.x > .8 || s.t > 9) s.done = 1; },
  draw(g, s, P) {
    const S = 260, a = 44 + 16 * Math.cbrt(P.m), x = 60 + s.x * S, xh = 60 + a * 1.3 + 150 + s.h * S * .9, y = 280, [, , H, G] = REIB[P.r], N = P.m * 9.81; if (P.r === 3) { g.kasten(0, y, 640, 120, { f: '#cfe6f2' }); g.linie(0, y, 640, y, { w: 2.2 }); } else g.grund(0, y, 640, 120); g.kasten(x, y - a, a * 1.3, a, { f: P.r === 1 ? '#3a3a3a' : P.r > 1 ? g.stahl : '#c99a5b', w: 2 }); g.text(z(P.m, 1) + ' kg', x + a * .65, y - a / 2, { s: 15, b: 700, halo: false, c: P.r ? '#ffffff' : '#111111' });
    const x1 = x + a * 1.3, yk = y - a * .45, E = Math.min(xh, 628); g.linie(x1, yk, x1 + 14, yk, { w: 2 }); const m0 = E - 110; g.kasten(m0, yk - 13, 96, 26, { f: g.hi, w: 2, r: 4 }); g.feder(x1 + 14, yk, m0 + 6, yk, 9, 7); g.kreis(E, yk, 12, { f: '#e9b48f', w: 2 }); g.text(z(s.f, 1) + ' N', m0 + 48, yk, { s: 15, b: 700, halo: false });
    const q = Math.min(12, 130 / Math.max(3, H * N)), R = s.v > 0 ? G * N : Math.min(s.f, H * N); if (s.f > .05) g.pfeil(x + a * 1.3, y - a - 26, s.f * q, 0, { w: 5, c: g.blau }); if (R > .05) g.pfeil(x, y - 8, -R * q, 0, { w: 5, c: g.rot }); g.text(s.v > 0 ? 'Der Klotz gleitet' : 'Der Klotz haftet noch', 320, 40, { s: 19, b: 700 }); g.text('Zugkraft', 14, 340, { al: 'left', s: 15, c: g.blau, b: 600, halo: false }); g.text('Reibungskraft', 14, 368, { al: 'left', s: 15, c: g.rot, b: 600, halo: false });
  },
  out(s, P) { const [, , H, G] = REIB[P.r], N = P.m * 9.81; return [['Zugkraft', 'F', s.f, 'N', 1], ['Größte Haftkraft', 'F_H', H * N, 'N', 1], ['Gleitreibungskraft', 'F_R', G * N, 'N', 1], ['Größte gemessene Kraft', '', s.mx, 'N', 1]]; },
  gr: [{ n: 'Zugkraft', u: 'N', y: [['Zugkraft', s => s.f]] }], win: 3, f: [['Haftreibung', '<i>F</i><sub>H</sub> ≤ <i>μ</i><sub>H</sub> · <i>F</i><sub>N</sub>'], ['Gleitreibung', '<i>F</i><sub>R</sub> = <i>μ</i><sub>G</sub> · <i>F</i><sub>N</sub>']],
  m: 'Die Reibungszahlen sind typische Werte und schwanken je nach Oberfläche. Auf waagrechtem Boden ist die Normalkraft gleich der Gewichtskraft.', tips: [['Doppelte Masse, doppelte Kraft', { m: 4 }], ['Auf Eis geht es fast von selbst', { r: 3, m: 5 }], ['Autoreifen haften stark', { r: 1 }]]
});

V_({
  id: 'gurt', n: 'Sicherheitsgurt und Knautschzone', q: 'Warum braucht man im Auto einen Gurt?', live: 0, einmal: 1, zieh: 'Aufprall in Zeitlupe, 25-mal langsamer als in Wirklichkeit.', rate: .04, vor: 3.4, win: .2, tf: t => z(t * 1000, 0) + ' ms',
  p: [R_('v', 'Geschwindigkeit', 'v', 'km/h', 10, 80, 5, 50), R_('s', 'Knautschzone', 's', 'm', .2, 1, .05, .6), S_('g', 'Gurt angelegt', 1, { live: 0 })],
  init(s, P) { const v = P.v / 3.6; s.xc = -v * .035; s.xp = s.xc; s.vc = s.vp = v; s.ap = 0; s.mx = 0; s.hit = 0; },
  step(s, P, dt) { const v0 = P.v / 3.6, ac = v0 * v0 / 2 / P.s; teil(dt, .0002, h => { s.t += h; if (s.xc >= 0) s.vc = Math.max(0, s.vc - ac * h); s.xc += s.vc * h; if (s.xc < 0) s.ap = 0; else if (P.g) s.ap = s.vp > 0 ? v0 * v0 / 2 / (P.s + .25) : 0; else { if (!s.hit && s.xp - s.xc >= .45) { s.hit = 1; s.b = (s.vp - s.vc) ** 2 / 2 / .04 + (s.vc > 0 ? ac : 0); } s.ap = s.hit && s.vp > 0 ? s.b : 0; } s.vp = Math.max(0, s.vp - s.ap * h); s.xp += s.vp * h; s.mx = Math.max(s.mx, s.ap); }); if (s.vp <= 0 && s.vc <= 0) { s.n = (s.n ?? 0) + dt; if (s.n > .02) s.done = 1; } if (s.t > .4) s.done = 1; },
  draw(g, s, P) {
    const S = 150, W = 560, y = 320, c = Math.max(0, s.xc), nase = W + Math.min(0, s.xc) * S, fr = nase - 160 + c * S * 1; g.grund(0, y, 640, 80); g.kasten(W, 90, 80, y - 90, { f: g.grau, w: 2.5 }); for (let i = 0; i < 6; i++) g.linie(W, 128 + i * 38, 640, 128 + i * 38, { w: 1.2 });
    const x0 = fr - 250; g.pfad([[x0 - 30, y - 24], [x0 - 30, y - 96], [x0, y - 104], [x0 + 34, y - 196], [x0 + 190, y - 196], [fr, y - 108], [fr, y - 24]], { zu: 1, f: misch(g.bg, g.rot, .8), w: 2.5 }); const z1 = []; for (let i = 0; i <= 6; i++) z1.push([fr + (nase - fr) * i / 6, y - 108 + i * 3 + (i % 2 ? 1 : -1) * c * 22 * (i > 0 && i < 6)]); g.pfad([...z1, [nase, y - 30], [fr, y - 24]], { zu: 1, f: misch(g.bg, g.rot, .55), w: 2.5 }); g.pfad([[x0 + 10, y - 108], [x0 + 42, y - 186], [x0 + 184, y - 186], [fr - 14, y - 108]], { zu: 1, f: g.hi, w: 2 }); for (const q of [x0 + 26, fr + (nase - fr) * .38]) { g.kreis(q, y - 24, 25, { f: g.stahl }); g.kreis(q, y - 24, 10, { f: g.hi }); }
    const d = (s.xp - s.xc) * S, px = x0 + 92 + d, k = d * .25; g.kasten(x0 + 62, y - 142, 14, 92, { f: g.stahl, r: 5 }); g.kasten(x0 + 62, y - 62, 74, 14, { f: g.stahl, r: 5 }); g.linie(px, y - 68, px + 44, y - 62, { w: 17, c: g.blau }); g.linie(px, y - 70, px + 8 + k * .3, y - 128, { w: 23, c: g.blau }); g.kreis(px + 12 + k * .6, y - 156, 16, { f: '#e9b48f', w: 1.8 }); if (P.g) g.linie(px - 12, y - 134, px + 20, y - 78, { w: 5, c: g.ink }); g.linie(fr - 34, y - 96, fr - 52, y - 122, { w: 6 }); if (s.ap > 1) g.pfeil(px - 26, y - 176, -Math.min(150, s.ap / 9.81 * 1.1 + 12), 0, { w: 5, c: g.gruen, k: 14 });
    g.text(`${z(s.ap / 9.81, 0)}-fache Gewichtskraft`, 300, 36, { s: 22, b: 700 }); g.text(s.hit ? 'Aufprall auf das Lenkrad' : s.xc < 0 ? 'Kurz vor dem Aufprall' : P.g ? 'Der Gurt bremst die Person mit' : s.vp > 0 ? 'Die Person fliegt ungebremst weiter' : '', 300, 68, { s: 16 });
  },
  out: (s, P) => [['Größte Kraft auf 75 kg', 'F', s.mx * 75 / 1000, 'kN', 1], ['Vielfaches der Gewichtskraft', '', s.mx / 9.81, 'fach', 0], ['Tempo der Person', '', s.vp * 3.6, 'km/h', 0], ['Tempo des Autos', '', s.vc * 3.6, 'km/h', 0]],
  gr: [{ n: 'Geschwindigkeit', u: 'km/h', y: [['Auto', s => s.vc * 3.6], ['Person', s => s.vp * 3.6]] }], f: [['Bremskraft', `<i>F</i> = ${fr('<i>m</i> · Δ<i>v</i>', 'Δ<i>t</i>')}`], ['Gleichmäßig abgebremst', `<i>a</i> = ${fr('<i>v</i><sup>2</sup>', '2 · <i>s</i>')}`]],
  m: 'Vereinfacht: Auto und Person werden gleichmäßig gebremst. Der Gurt gibt 25 cm nach, das Lenkrad 4 cm. Ohne Gurt fliegt die Person vorher 45 cm frei.', tips: [['50 km/h ohne Gurt', { v: 50, g: 0 }], ['50 km/h mit Gurt', { v: 50, g: 1 }], ['Kurze Knautschzone', { s: .2 }], ['Schon 30 km/h ohne Gurt sind gefährlich', { v: 30, g: 0 }]]
});

V_({
  id: 'innenwiderstand', n: 'Batterie mit Innenwiderstand', q: 'Warum sinkt die Spannung, wenn man viel Strom zieht?', zieh: 'Im gestrichelten Kasten liegt die Batterie mit ihrem eigenen Widerstand.',
  p: [R_('U', 'Spannung ohne Last', 'U_0', 'V', 1, 12, .1, 4.5), R_('r', 'Innenwiderstand', 'R_i', 'Ω', 0, 5, .1, 1.5), R_('R', 'Widerstand des Geräts', 'R', 'Ω', .1, 40, .1, 10)], w(P) { const I = P.U / (P.r + P.R); return { I, U: I * P.R }; }, init(s) { s.q = 0; }, step(s, P, dt) { s.t += dt; s.q += Math.min(this.w(P).I, 3) * 90 * dt; },
  draw(g, s, P) {
    const k = this.w(P), L = 170, R = 480, T = 80, B = 330; g.kasten(60, 105, 180, 200, { w: 2, dash: [7, 6], f: g.hi, fa: .4 }); g.pfad([[L, 262], [L, B], [R, B], [R, T], [L, T], [L, 248]], { w: 3.5 }); g.perlen([[L, 276], [L, B], [R, B], [R, T], [L, T], [L, 240]], s.q, 28); g.batterie(L, 255, z(P.U, 1) + ' V'); g.bauteil(L, 160, 30, 64, ''); g.text(z(P.r, 1) + ' Ω', L - 24, 160, { al: 'right', s: 15, b: 700 });
    g.bauteil(R, 205, 34, 86, ''); g.text(z(P.R, 1) + ' Ω', R + 28, 205, { al: 'left', s: 15, b: 700 }); g.pfad([[330, T], [330, B]], { w: 3 }); for (const y of [T, B]) g.kreis(330, y, 5, { f: g.ink }); g.kreis(330, 205, 24, { f: g.bg, w: 2.5 }); g.text('V', 330, 206, { s: 19, b: 700, halo: false }); g.text(z(k.U, 2) + ' V', 362, 205, { al: 'left', s: 17, b: 700 }); g.text(`Strom ${z(k.I, 2)} A`, 330, 366, { s: 16, b: 600 }); g.text('Batterie', 66, 90, { al: 'left', s: 15 });
  },
  out(s, P) { const k = this.w(P); return [['Klemmenspannung', 'U_K', k.U, 'V', 2], ['Stromstärke', 'I', k.I, 'A', 2], ['Leistung im Gerät', 'P', k.U * k.I, 'W', 2], ['Wärme in der Batterie', '', k.I * k.I * P.r, 'W', 2]]; },
  gr: [{ n: 'Klemmenspannung und Strom', u: 'V', xn: 'Strom', xu: 'A', kurve(s, P) { const m = P.r > .05 ? Math.min(P.U / P.r, 10) : 10, k = P.U / (P.r + P.R); return { x: [0, m], s: [{ n: 'U', p: [[0, P.U], [m, P.U - P.r * m]] }], m: [Math.min(k, m), k * P.R, ''] }; } }, { n: 'Leistung im Gerät', u: 'W', xn: 'Widerstand des Geräts', xu: 'Ω', kurve: (s, P) => ({ x: [0, 40], s: [{ n: 'P', p: linie(R => R * (P.U / (P.r + R + 1e-9)) ** 2, .1, 40, 200) }], m: [P.R, P.R * (P.U / (P.r + P.R)) ** 2, ''] }) }],
  f: [['Klemmenspannung', '<i>U</i><sub>K</sub> = <i>U</i><sub>0</sub> − <i>R</i><sub>i</sub> · <i>I</i>']], m: 'Der Innenwiderstand einer echten Batterie wächst mit dem Alter und bei Kälte.', tips: [['Fast ohne Last', { R: 40 }], ['Kurzschluss: alles bleibt in der Batterie', { R: .1 }], ['Größte Leistung bei gleichem Widerstand', { r: 2, R: 2 }], ['Alte Batterie', { r: 5, R: 5 }]]
});
