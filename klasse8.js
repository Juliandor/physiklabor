// Klasse 8: Stromkreise, Optik, Kräfte und Bewegungen
const SCH = [[0, 'Zwei in Reihe'], [1, 'Zwei parallel'], [2, 'Drei in Reihe'], [3, 'Drei parallel'], [4, 'Gemischt']];
function schaltung(P) {
  const { U, R1, R2, R3 } = P, p = (...r) => 1 / r.reduce((a, b) => a + 1 / b, 0); let R, I;
  if (P.art === 0) { R = R1 + R2; I = [U / R, U / R]; } else if (P.art === 1) { R = p(R1, R2); I = [U / R1, U / R2]; } else if (P.art === 2) { R = R1 + R2 + R3; I = [U / R, U / R, U / R]; } else if (P.art === 3) { R = p(R1, R2, R3); I = [U / R1, U / R2, U / R3]; } else { R = R1 + p(R2, R3); const u = U - U / R * R1; I = [U / R, u / R2, u / R3]; }
  return { R, G: U / R, I, U: I.map((i, k) => i * [R1, R2, R3][k]) };
}
V_({
  id: 'schaltung', n: 'Reihen- und Parallelschaltung', q: 'Wie teilen sich Strom und Spannung auf?', zieh: 'Je mehr Strom, desto schneller laufen die Elektronen.',
  p: [W_('art', 'Schaltung', SCH, 1), R_('U', 'Spannung', 'U', 'V', 0, 24, .5, 12), R_('R1', 'Widerstand 1', 'R_1', 'Ω', 5, 100, 1, 20), R_('R2', 'Widerstand 2', 'R_2', 'Ω', 5, 100, 1, 40), R_('R3', 'Widerstand 3', 'R_3', 'Ω', 5, 100, 1, 60)],
  init(s) { s.q = 0; s.a = [0, 0, 0]; }, step(s, P, dt) { s.t += dt; const k = schaltung(P); s.q += k.G * 110 * dt; k.I.forEach((i, j) => s.a[j] += i * 110 * dt); },
  draw(g, s, P) {
    const k = schaltung(P), T = 90, B = 335, L = 90, w = { w: 3.5 }, R = (i, x, y, hor) => { g.bauteil(x, y, hor ? 74 : 30, hor ? 30 : 74, ''); const a = hor ? { al: 'center' } : { al: 'left' }, n = 'R' + '₁₂₃'[i], z1 = `${n} = ${[P.R1, P.R2, P.R3][i]} Ω`, z2 = `${z(k.I[i] * 1000, 0)} mA`, z3 = `${z(k.U[i], 1)} V`; if (hor) { g.text(n, x, y, { halo: false, s: 15, b: 700 }); g.text(z2, x, y - 32, { s: 15, b: 600 }); g.text(z3, x, y + 34, { s: 15, b: 600 }); } else { g.text(n, x, y, { halo: false, s: 15, b: 700 }); g.text(z2, x + 24, y - 11, { ...a, s: 15, b: 600 }); g.text(z3, x + 24, y + 11, { ...a, s: 15, b: 600 }); } };
    const xs = P.art === 1 ? [310, 480] : P.art === 3 ? [230, 370, 510] : P.art === 4 ? [360, 510] : [540], reihe = P.art === 0 || P.art === 2, rand = xs.at(-1);
    g.pfad([[L, 205], [L, B], [rand, B], [rand, T], [L, T], [L, 191]], w); for (const x of xs.slice(0, -1)) g.linie(x, T, x, B, w);
    if (reihe) g.perlen([[L, 220], [L, B], [rand, B], [rand, T], [L, T], [L, 184]], s.q, 28);
    else { const h = P.art === 4 ? 1 : 0; let I = k.G, ph = s.q; g.perlen([[L, 220], [L, B], [xs[0], B]], ph, 28); g.perlen([[xs[0], T], [L, T], [L, 184]], ph, 28); xs.forEach((x, i) => { g.perlen([[x, B], [x, T]], s.a[i + h], 28); ph -= s.a[i + h]; if (i < xs.length - 1) { g.perlen([[x, B], [xs[i + 1], B]], ph, 28); g.perlen([[xs[i + 1], T], [x, T]], ph, 28); } }); for (const x of xs.slice(0, -1)) for (const y of [T, B]) g.kreis(x, y, 6, { f: g.ink }); }
    if (P.art === 0) { R(0, 230, T, 1); R(1, 410, T, 1); } else if (P.art === 2) { R(0, 200, T, 1); R(1, 315, T, 1); R(2, 430, T, 1); } else if (P.art === 4) { R(0, 215, T, 1); R(1, 360, 212); R(2, 510, 212); } else xs.forEach((x, i) => R(i, x, 212));
    g.batterie(L, 198, z(P.U, 1) + ' V'); g.text(`Gesamtstrom ${z(k.G * 1000, 0)} mA`, L + 20, B + 28, { al: 'left', s: 16, b: 700 });
  },
  out(s, P) { const k = schaltung(P); return [['Gesamtstrom', 'I', k.G * 1000, 'mA', 0], ['Ersatzwiderstand', 'R', k.R, 'Ω', 1], ['Leistung', 'P', P.U * k.G, 'W', 2]]; },
  f: [['Reihenschaltung', '<i>R</i> = <i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>, überall gleicher Strom'], ['Parallelschaltung', `${fr('1', '<i>R</i>')} = ${fr('1', '<i>R</i><sub>1</sub>')} + ${fr('1', '<i>R</i><sub>2</sub>')}, überall gleiche Spannung`], ['Widerstand', `<i>R</i> = ${fr('<i>U</i>', '<i>I</i>')}`]],
  m: 'Batterie und Kabel haben hier keinen eigenen Widerstand.', tips: [['Reihe: Spannung teilt sich 1 zu 2', { art: 0, R1: 20, R2: 40 }], ['Parallel: Strom teilt sich 2 zu 1', { art: 1, R1: 20, R2: 40 }], ['Fast ein Kurzschluss', { art: 1, R1: 5, R2: 100, U: 24 }], ['Gemischte Schaltung', { art: 4 }]]
});

const KL = (P, U) => P.b === 0 ? U / P.R : P.b === 1 ? U / (5 * Math.sqrt(1 + Math.abs(U) / .4)) : U * (1 + U * U / 16) / 90;
V_({
  id: 'kennlinie', n: 'Kennlinien', q: 'Ist der Strom immer proportional zur Spannung?', zieh: 'Die Spannung fährt langsam hin und her. Pause hält sie an.',
  p: [W_('b', 'Bauteil', [[0, 'Ohmscher Widerstand'], [1, 'Glühlampe'], [2, 'Heißleiter']], 1), R_('R', 'Widerstand', 'R', 'Ω', 10, 100, 1, 20), R_('U', 'Größte Spannung', 'U', 'V', 1, 8, .5, 6)],
  init(s) { s.ph = 0; s.t = 0; }, u: (s, P) => P.U * Math.sin(s.t * .8), step(s, P, dt) { s.t += dt; s.ph += KL(P, this.u(s, P)) * 150 * dt; },
  draw(g, s, P) {
    const U = this.u(s, P), I = KL(P, U), K = [[60, 215], [60, 330], [270, 330], [270, 90], [60, 90], [60, 190]]; g.pfad([[60, 200], ...K.slice(1, 5), [60, 200]], { w: 3.5 }); g.perlen(K, s.ph, 26);
    g.kreis(60, 202, 20, { f: g.bg, w: 2.5 }); g.pfeil(46, 218, 30, -32, { w: 2, k: 9 }); g.text(z(U, 1) + ' V', 88, 202, { al: 'left', b: 700, s: 16 }); g.messer(165, 90, 'A', z(I * 1000, 0) + ' mA', { dy: -32 });
    if (P.b === 1) g.lampe(270, 210, 26, Math.abs(U * I) / 1.8); else { g.bauteil(270, 210, 28, 80); if (P.b === 2) g.pfad([[248, 246], [258, 246], [292, 176]], { w: 2 }); }
    const im = Math.max(KL(P, P.U), .01) * 1.12, [X, Y] = g.achsen(350, 60, 260, 280, [-P.U * 1.08, P.U * 1.08], [-im, im], 'U / V', 'I / A', { zx: 1, zy: 1 });
    const p = []; for (let u = -P.U; u <= P.U + .001; u += P.U / 40) p.push([X(u), Y(KL(P, u))]); g.pfad(p, { w: 2, c: g.matt, dash: [4, 6] }); const v = []; for (let t = Math.max(0, s.t - 7); t <= s.t; t += .06) { const u = P.U * Math.sin(t * .8); v.push([X(u), Y(KL(P, u))]); } g.pfad(v, { w: 3.5, c: g.blau }); g.kreis(X(U), Y(I), 8, { f: g.rot, w: 2, c: g.bg });
  },
  out(s, P) { const U = this.u(s, P), I = KL(P, U); return [['Spannung', 'U', U, 'V', 2], ['Stromstärke', 'I', I * 1000, 'mA', 0], ['Widerstand jetzt', 'R', Math.abs(U) < .02 ? null : U / I, 'Ω', 1]]; },
  gr: [{ n: 'Widerstand bei verschiedenen Spannungen', u: 'Ω', xn: 'Spannung', xu: 'V', kurve: (s, P) => ({ x: [0, P.U], s: [{ n: 'R', p: Array.from({ length: 60 }, (_, i) => { const u = P.U * (i + 1) / 60; return [u, u / KL(P, u)]; }) }] }) }],
  f: [['Widerstand', `<i>R</i> = ${fr('<i>U</i>', '<i>I</i>')}`], ['Ohmsches Gesetz', '<i>I</i> ~ <i>U</i>, wenn <i>R</i> konstant ist']], m: 'Die Glühlampe wird mit steigendem Strom heiß, dadurch wächst ihr Widerstand. Beim Heißleiter ist es umgekehrt. Beide Kurven sind typische Beispiele, keine Messung an einem bestimmten Bauteil.',
  tips: [['Gerade Linie: ohmscher Widerstand', { b: 0 }], ['Glühlampe: Kurve wird flacher', { b: 1 }], ['Heißleiter: Kurve wird steiler', { b: 2 }]]
});

function spiegelstrahl(P, y0, L) { // Auftreffpunkt auf der Spiegelfläche und reflektierte Richtung
  const X = 340, R = P.R * 10, sg = P.art === 1 ? 1 : -1; let x = X, n = [-1, 0]; if (P.art) { const mx = X - sg * R, d = y0 - 200; x = mx + sg * Math.sqrt(R * R - d * d); n = [sg * (mx - x) / R, sg * (200 - y0) / R]; }
  let e = P.par ? [1, 0] : [x - L[0], y0 - L[1]]; const l = Math.hypot(...e); e = [e[0] / l, e[1] / l]; const k = e[0] * n[0] + e[1] * n[1]; return { p: [x, y0], e, n, r: [e[0] - 2 * k * n[0], e[1] - 2 * k * n[1]] };
}
V_({
  id: 'spiegel', n: 'Spiegel', q: 'Wo steht das Spiegelbild?', still: 1, zieh: 'Die Lampe verschieben.', p: [W_('art', 'Spiegel', [[0, 'Ebener Spiegel'], [1, 'Hohlspiegel'], [2, 'Wölbspiegel']], 0), R_('R', 'Krümmungsradius', 'r', 'cm', 20, 60, 1, 36), S_('par', 'Paralleles Licht', 0)], zusatz: { x: 150, y: 140 },
  draw(g, s, P) {
    const L = [P.zu.x, P.zu.y], ys = P.art ? [80, 120, 160, 200, 240, 280, 320] : [70, 120, 170, 220, 270, 320], St = ys.map(y => spiegelstrahl(P, y, L)); g.linie(0, 200, 640, 200, { w: 1, c: g.matt, dash: [6, 6] });
    for (const t of St) { g.linie(...(P.par ? [0, t.p[1]] : L), ...t.p, { w: 2, c: g.gelb }); g.linie(...t.p, t.p[0] + t.r[0] * 900, t.p[1] + t.r[1] * 900, { w: 2, c: g.rot }); if (P.art !== 1 || !P.par) g.linie(...t.p, t.p[0] - t.r[0] * 300, t.p[1] - t.r[1] * 300, { w: 1.2, c: g.rot, dash: [4, 6], a: .7 }); }
    const m = []; for (let y = 50; y <= 350; y += 5) m.push(spiegelstrahl(P, y, [0, 200.1]).p); g.pfad(m, { w: 6 }); for (let i = 2; i < m.length; i += 4) g.linie(...m[i], m[i][0] + 9, m[i][1] - 9, { w: 1.5 });
    if (!P.art && !P.par) { const t = St[3], a = Math.atan2(-t.e[1], -t.e[0]), b = Math.atan2(t.r[1], t.r[0]), N = Math.PI; g.linie(...t.p, t.p[0] - 110, t.p[1], { w: 1.5, dash: [2, 5] }); const w = (q, r) => { let u = (q + TAU) % TAU; g.bogen(...t.p, r, Math.min(u, N), Math.max(u, N), { w: 2 }); const h = (u + N) / 2; g.text(z(Math.abs(u - N) / RAD, 0) + '°', t.p[0] + (r + 22) * Math.cos(h), t.p[1] + (r + 22) * Math.sin(h) * 1.35, { s: 15, b: 700 }); }; w(a, 62); w(b, 62); const X = 680 - L[0]; g.kreis(X, L[1], 11, { f: g.gelb, fa: .5, w: 2, dash: [3, 3] }); g.text('virtuelles Bild', X, L[1] - 24, { s: 14, b: 600, rand: 1 }); }
    if (P.art && P.par) { const x = 340 - (P.art === 1 ? 1 : -1) * P.R * 5; g.kreis(x, 200, 6, { f: g.ink }); g.text('Brennpunkt', x, 222, { s: 14, b: 600 }); }
    if (!P.par) { g.kreis(...L, 12, { f: g.gelb, w: 2.5 }); }
  },
  hit: (s, P, x, y) => !P.par && Math.hypot(x - P.zu.x, y - P.zu.y) < 32 ? 'l' : null, drag(s, P, x, y) { P.zu.x = klemm(x, 20, 300); P.zu.y = klemm(y, 20, 380); },
  out(s, P) { const g = (340 - P.zu.x) / 10; if (!P.art) return [['Abstand der Lampe', '', g, 'cm', 1], ['Abstand des Bildes hinter dem Spiegel', '', g, 'cm', 1]]; const f = (P.art === 1 ? 1 : -1) * P.R / 2; if (P.par) return [['Brennweite', 'f', f, 'cm', 1]]; const b = 1 / (1 / f - 1 / g); return [['Brennweite', 'f', f, 'cm', 1], ['Gegenstandsweite', 'g', g, 'cm', 1], ['Bildweite', 'b', b, 'cm', 1], ['Das Bild ist', '', b > 0 ? 'reell' : 'virtuell', '']]; },
  f: [['Reflexionsgesetz', 'Einfallswinkel = Reflexionswinkel'], ['Brennweite des Hohlspiegels', `<i>f</i> = ${fr('<i>r</i>', '2')}`]], m: 'Gewölbte Spiegel gehören zum Wahlthema am NTG. Randstrahlen treffen beim Kugelspiegel nicht genau den Brennpunkt, das ist hier exakt gezeichnet.',
  tips: [['Lampe nahe am Spiegel', { zu: { x: 280, y: 120 } }], ['Hohlspiegel sammelt', { art: 1, par: 1 }], ['Wölbspiegel zerstreut', { art: 2, par: 1 }]]
});

const AUGE = [[24, 0], [25.1, -2.4], [22.7, 3.2]], augBrille = P => P.br ? AUGE[P.a][1] : 0, augD = 1336 / 24;
const augZiel = P => klemm(1336 / AUGE[P.a][0] + 100 / P.g - augBrille(P) - augD, 0, 4), augBild = (P, A) => 1336 / (augD + A + augBrille(P) - 100 / P.g);
V_({
  id: 'auge', n: 'Auge und Brille', q: 'Warum sehen manche Menschen in der Ferne unscharf?', still: 1, lebt: 1, zieh: 'Die Augenlinse stellt sich von selbst auf die Entfernung ein, soweit sie kann.',
  p: [W_('a', 'Auge', [[0, 'Normalsichtig'], [1, 'Kurzsichtig'], [2, 'Weitsichtig']], 1), R_('g', 'Entfernung', 'g', 'cm', 20, 600, 5, 400), S_('br', 'Passende Brille', 0)],
  init(s, P) { s.A = augZiel(P); }, step(s, P, dt) { s.A += (augZiel(P) - s.A) * (1 - Math.exp(-dt * 4)); }, scharf: (s, P) => { const b = augBild(P, s.A), L = AUGE[P.a][0]; return Math.abs(L - b) / b * 4; },
  draw(g, s, P) {
    const k = 9, L = AUGE[P.a][0] * k, X = 330, Y = 215, b = augBild(P, s.A) * k, u = this.scharf(s, P), c = g.c, gx = X - 60 - 240 * Math.log(P.g / 18) / Math.log(600 / 18), dick = 9 + s.A * 3;
    c.beginPath(); c.ellipse(X + L / 2, Y, L / 2 + 10, 108, 0, 0, TAU); g.flaeche(g.dunkel ? misch(g.bg, '#ffffff', .12) : '#ffffff'); g.strich({ w: 3 }); c.beginPath(); c.ellipse(X + L / 2, Y, L / 2 + 6, 104, 0, -1.1, 1.1); g.strich({ w: 5, c: g.rot });
    g.linie(0, Y, 640, Y, { w: 1, c: g.matt, dash: [5, 6] }); for (const q of [-30, 0, 30]) { const e = X + L + 6, x2 = e; g.linie(gx, Y, X, Y + q, { w: 2, c: g.gelb }); g.linie(X, Y + q, Math.min(b + X, x2), Y + q * (1 - Math.min(b, x2 - X) / b), { w: 2, c: g.gelb }); if (b + X < x2) g.linie(X + b, Y, x2, Y + q * (1 - (x2 - X) / b), { w: 2, c: g.gelb }); }
    c.beginPath(); c.ellipse(X, Y, dick, 42, 0, 0, TAU); g.flaeche(g.hi, .85); g.strich({ w: 2.5 }); for (const q of [-1, 1]) g.linie(X, Y + q * 46, X, Y + q * 84, { w: 7, c: g.matt });
    if (P.br && P.a) { const x = X - 48, d = P.a === 2 ? 11 : -7; c.beginPath(); if (P.a === 2) { c.moveTo(x, Y - 48); c.quadraticCurveTo(x + d * 2, Y, x, Y + 48); c.quadraticCurveTo(x - d * 2, Y, x, Y - 48); } else { c.moveTo(x - 9, Y - 48); c.lineTo(x + 9, Y - 48); c.quadraticCurveTo(x - 5, Y, x + 9, Y + 48); c.lineTo(x - 9, Y + 48); c.quadraticCurveTo(x + 5, Y, x - 9, Y - 48); } g.flaeche(g.hi, .7); g.strich({ w: 2 }); g.text('Brille', x, Y - 62, { s: 14 }); }
    g.kreis(gx, Y, 9, { f: g.gelb, w: 2.5 }); g.text(P.g >= 100 ? z(P.g / 100, 2) + ' m' : P.g + ' cm', gx, Y + 26, { s: 15, b: 700, rand: 1 }); g.text('Netzhaut', X + L + 14, Y - 122, { s: 14, rand: 1 }); g.text('Linse', X, Y + 100, { s: 14 });
    g.kasten(20, 20, 118, 88, { f: g.dunkel ? '#e9e6df' : '#ffffff', w: 1.5, r: 5 }); const r = Math.min(u * 26, 20), n = r < .6 ? 1 : 28; c.save(); c.beginPath(); c.rect(21, 21, 116, 86); c.clip(); for (let i = 0; i < n; i++) { const q = r * Math.sqrt(i / n), w = i * 2.4, x = 79 + q * Math.cos(w), y = 64 + q * Math.sin(w), a = n === 1 ? 1 : .085; c.beginPath(); c.arc(x, y, 22, .24, TAU - .24); c.lineWidth = 10.5; c.lineCap = 'butt'; c.globalAlpha = a; c.strokeStyle = '#1a1e24'; c.stroke(); c.globalAlpha = 1; c.lineCap = 'round'; } c.restore(); g.text('Landolt-Ring auf der Netzhaut', 150, 34, { al: 'left', s: 14, c: g.matt });
  },
  out(s, P) { const u = this.scharf(s, P), b = augBild(P, s.A); return [['Bild auf der Netzhaut', '', u < .02 ? 'scharf' : 'unscharf', ''], ['Bild entsteht', '', u < .02 ? 'auf der Netzhaut' : b < AUGE[P.a][0] ? 'vor der Netzhaut' : 'hinter der Netzhaut', ''], ['Zusätzliche Brechkraft der Linse', '', s.A, 'dpt', 1], ['Stärke der Brille', '', augBrille(P), 'dpt', 1]]; },
  m: 'Vereinfachtes Auge mit einer einzigen Linse. Die Akkommodation ist auf 4 dpt begrenzt, wie bei einem Menschen Mitte 40. Die Entfernungen sind gestaucht gezeichnet.',
  tips: [['Kurzsichtig: nah geht es', { a: 1, g: 35 }], ['Kurzsichtig mit Brille', { a: 1, g: 500, br: 1 }], ['Weitsichtig beim Lesen', { a: 2, g: 40 }], ['Weitsichtig mit Brille', { a: 2, g: 40, br: 1 }]]
});

function leiter(P) { const b = Math.asin(Math.sin(P.a * RAD) / P.n1), w = Math.PI / 2 - b, q = P.n1 / P.n2 * Math.sin(w), tot = q >= 1; let R = 1; if (!tot) { const c = Math.cos(w), d = Math.sqrt(1 - q * q); R = (((P.n1 * c - P.n2 * d) / (P.n1 * c + P.n2 * d)) ** 2 + ((P.n1 * d - P.n2 * c) / (P.n1 * d + P.n2 * c)) ** 2) / 2; } return { b, w, tot, R, aus: tot ? null : Math.asin(q), gr: P.n2 < P.n1 ? Math.asin(P.n2 / P.n1) / RAD : null }; }
V_({
  id: 'lichtleiter', n: 'Lichtleiter', q: 'Warum bleibt das Licht in der Glasfaser?', still: 1, lebt: 1, zieh: 'Die Lampe um den Eingang der Faser ziehen.', p: [R_('a', 'Einfallswinkel', 'α', '°', 0, 80, 1, 28), R_('n1', 'Brechzahl des Kerns', 'n_1', '', 1.3, 1.7, .01, 1.5), R_('n2', 'Brechzahl des Mantels', 'n_2', '', 1, 1.6, .01, 1.35)], init(s) { s.ph = 0; }, step(s, P, dt) { s.ph += dt * 130; },
  draw(g, s, P) {
    const k = leiter(P), X = 150, o = 150, u = 250, Y = 200, m = Math.tan(k.b); g.kasten(X, 105, 490, 190, { f: g.grau, fa: .45 }); g.kasten(X, o, 490, 100, { f: g.hi, fa: .55 }); g.linie(X, o, 640, o, { w: 2 }); g.linie(X, u, 640, u, { w: 2 }); g.linie(X, 105, X, 295, { w: 2 });
    const sx = X - 125 * Math.cos(P.a * RAD), sy = Y + 125 * Math.sin(P.a * RAD); s.l = [sx, sy]; g.linie(60, Y, X, Y, { w: 1.2, dash: [4, 5], c: g.matt }); let p = [[sx, sy], [X, Y]], x = X, y = Y, d = -1, I = 1; g.linie(sx, sy, X, Y, { w: 5, c: g.gelb });
    while (x < 640) { const dx = m > 1e-4 ? (d < 0 ? y - o : u - y) / m : 999, nx = Math.min(640, x + dx), ny = y + d * (nx - x) * m; if (I > .02) g.linie(x, y, nx, ny, { w: 5, c: g.rot, a: .15 + .85 * I }); if (I > .2) p.push([nx, ny]); x = nx; y = ny; if (x >= 640) break; if (!k.tot && I > .02) { const l = 260; g.linie(x, y, x + l * Math.sin(k.aus), y + d * l * Math.cos(k.aus), { w: 4, c: g.rot, a: (1 - k.R) * I * .8 }); } I *= k.R; d = -d; }
    g.perlen(p, s.ph, 44, { r: 4, f: g.top }); g.kreis(sx, sy, 13, { f: g.gelb, w: 2.5 }); g.text('Mantel', 632, 122, { al: 'right', s: 14 }); g.text('Kern', 632, 168, { al: 'right', s: 14 }); g.text(k.tot ? 'Totalreflexion: Das Licht bleibt im Kern' : 'Das Licht geht nach außen verloren', 395, 345, { s: 18, b: 700 });
  },
  hit: (s, P, x, y) => s.l && Math.hypot(x - s.l[0], y - s.l[1]) < 32 ? 'l' : null, drag(s, P, x, y, h, set) { set({ a: Math.atan2(Math.abs(y - 200), 150 - x) / RAD }); },
  out(s, P) { const k = leiter(P), na = P.n1 ** 2 - P.n2 ** 2; return [['Winkel an der Kernwand', '', k.w / RAD, '°', 1], ['Grenzwinkel der Totalreflexion', '', k.gr, '°', 1], ['Größter Einfallswinkel', '', na <= 0 ? 0 : na >= 1 ? 90 : Math.asin(Math.sqrt(na)) / RAD, '°', 1]]; },
  f: [['Grenzwinkel', `sin <i>α</i><sub>G</sub> = ${fr('<i>n</i><sub>2</sub>', '<i>n</i><sub>1</sub>')}`]], m: 'Die Winkel werden zum Lot auf die Wand gemessen. Die Faser ist stark vergrößert, ein echter Kern ist dünner als ein Haar.', tips: [['Zu steil: Licht geht verloren', { a: 60, n2: 1.45 }], ['Ohne Mantel, nur Luft', { n2: 1, a: 75 }]]
});

V_({
  id: 'kraftstoss', n: 'Kraft ändert Geschwindigkeit', q: 'Was passiert, wenn man einen rollenden Ball anstößt?', live: 0, einmal: 1, zieh: 'Der Puck gleitet reibungsfrei. An der markierten Stelle wirkt kurz eine Kraft.',
  p: [R_('v', 'Anfangsgeschwindigkeit', 'v', 'm/s', 0, 3, .1, 1.5), R_('F', 'Kraft', 'F', 'N', 0, 20, .5, 10), R_('w', 'Richtung der Kraft', '', '°', -180, 180, 5, 90), R_('T', 'Dauer der Kraft', 'Δt', 's', .05, .5, .01, .2), R_('m', 'Masse', 'm', 'kg', .5, 5, .1, 1)],
  init(s, P) { s.x = P.v ? -2.4 : 0; s.y = 0; s.v = [P.v, 0]; s.F = 0; s.r = P.T; s.sp = [[s.x, 0]]; s.n = 0; },
  step(s, P, dt) { teil(dt, .004, h => { s.F = s.x >= -1e-9 && s.r > 0; if (s.F) { const k = Math.min(h, s.r); s.r -= k; s.v[0] += P.F / P.m * Math.cos(P.w * RAD) * k; s.v[1] += P.F / P.m * Math.sin(P.w * RAD) * k; } s.x += s.v[0] * h; s.y += s.v[1] * h; s.t += h; if ((s.n += h) > .12) { s.n = 0; s.sp.push([s.x, s.y]); } }); if (Math.abs(s.x) > 3.4 || Math.abs(s.y) > 2.6 || s.t > 8) s.done = 1; },
  draw(g, s, P) {
    const S = 88, X = x => 320 + x * S, Y = y => 215 - y * S, r = 11 + 5 * Math.cbrt(P.m); g.linie(0, Y(0), 640, Y(0), { w: 1.2, dash: [4, 6], c: g.matt }); for (const [x, y] of s.sp) g.kreis(X(x), Y(y), 4, { f: g.matt }); g.kreis(X(0), Y(0), 26, { w: 1.5, dash: [3, 4], c: g.matt });
    const k = 46, pf = (x, y, v, o) => g.pfeil(x, y, v[0] * k, -v[1] * k, o); g.kreis(X(s.x), Y(s.y), r, { f: g.hi, w: 2.5 }); pf(X(s.x), Y(s.y), s.v, { w: 4, c: g.blau }); if (s.F) g.pfeil(X(s.x), Y(s.y), P.F * 6 * Math.cos(P.w * RAD), -P.F * 6 * Math.sin(P.w * RAD), { w: 5, c: g.rot, l: 'F' });
    const d = P.F * P.T / P.m, dv = [d * Math.cos(P.w * RAD), d * Math.sin(P.w * RAD)], e = [P.v + dv[0], dv[1]], q = Math.min(1, 200 / (k * Math.max(1, Math.hypot(...e), P.v, Math.abs(dv[1]) * 1.6))) , a = [36, 330]; const pq = (x, y, v, o) => g.pfeil(x, y, v[0] * k * q, -v[1] * k * q, o); const oben = dv[1] < 0 ? 70 : 350; a[1] = oben; pq(...a, [P.v, 0], { w: 3, c: g.blau }); pq(a[0] + P.v * k * q, a[1], dv, { w: 3, c: g.rot }); pq(...a, e, { w: 4, c: g.ink });
    g.text('v vorher', a[0] + P.v * k * q / 2, a[1] + (dv[1] < 0 ? -14 : 17), { s: 14, c: g.blau, b: 600, rand: 1 }); g.text('Δv', a[0] + (P.v + dv[0] / 2) * k * q + 18, a[1] - dv[1] / 2 * k * q, { s: 15, c: g.rot, b: 700 }); 
  },
  out(s, P) { const d = P.F * P.T / P.m; return [['Geschwindigkeit jetzt', 'v', Math.hypot(...s.v), 'm/s', 2], ['Änderung', 'Δv', d, 'm/s', 2], ['Kraftstoß', 'F·Δt', P.F * P.T, 'N·s', 2]]; }, gr: [{ n: 'Geschwindigkeit in beiden Richtungen', u: 'm/s', y: [['nach rechts', s => s.v[0]], ['nach oben', s => s.v[1]]] }], win: 3,
  f: [['Newtons zweites Gesetz', '<i>F</i> · Δ<i>t</i> = <i>m</i> · Δ<i>v</i>']], m: 'Blau ist die Geschwindigkeit, rot die Kraft und die Änderung, schwarz die neue Geschwindigkeit. Ohne Kraft bleibt die Geschwindigkeit gleich, das ist der Trägheitssatz.',
  tips: [['Abbremsen', { w: 180, F: 6 }], ['Doppelte Masse, halbe Wirkung', { m: 2 }], ['Schräg nach hinten', { w: 135, F: 12 }], ['Keine Kraft', { F: 0 }]]
});

V_({
  id: 'beschleunigung', n: 'Kraft, Masse und Beschleunigung', q: 'Welcher Wagen ist schneller am Ziel?', live: 0, einmal: 1, zieh: 'Zwei Wagen starten gleichzeitig. Die Punkte zeigen ihren Ort alle 0,2 Sekunden.',
  p: [R_('F1', 'Kraft oben', 'F_1', 'N', .5, 10, .5, 2), R_('m1', 'Masse oben', 'm_1', 'kg', .5, 5, .5, 1), R_('F2', 'Kraft unten', 'F_2', 'N', .5, 10, .5, 2), R_('m2', 'Masse unten', 'm_2', 'kg', .5, 5, .5, 2)],
  init(s) { s.z = [null, null]; }, step(s, P, dt) { const a = [P.F1 / P.m1, P.F2 / P.m2], T = a.map(a => Math.sqrt(8 / a)); s.t = Math.min(s.t + dt, Math.max(...T)); T.forEach((t, i) => { if (s.t >= t) s.z[i] = t; }); if (s.t >= Math.max(...T)) s.done = 1; },
  draw(g, s, P) {
    const X = x => 70 + x * 118; [[P.F1, P.m1, 150], [P.F2, P.m2, 315]].forEach(([F, m, y], i) => { const a = F / m, T = Math.sqrt(8 / a), t = Math.min(s.t, T), x = a * t * t / 2, n = Math.ceil(m); g.linie(20, y, 625, y, { w: 3 }); for (let k = 0; k * .2 <= t + 1e-6; k++) g.kreis(X(a * (k * .2) ** 2 / 2), y + 14, 4, { f: g.blau }); g.linie(X(4), y - 95, X(4), y, { w: 2, dash: [5, 5], c: g.matt }); const cx = X(x) - 28; for (const q of [-15, 15]) g.kreis(cx + q, y - 7, 7, { f: g.ink }); g.kasten(cx - 28, y - 26, 56, 13, { f: g.hi, w: 2 }); for (let k = 0; k < n; k++) { const v = k === n - 1 ? m - n + 1 : 1; g.kasten(cx - 18, y - 27 - (k + v) * 12, 36, 12 * v, { f: g.grau, w: 1.5 }); } g.pfeil(cx + 28, y - 20, F * 11, 0, { w: 4, c: g.rot }); g.text(`${z(m, 1)} kg, ${z(F, 1)} N`, 20, y - 112, { al: 'left', s: 15, b: 600 }); if (s.z[i]) g.text(z(s.z[i], 2) + ' s', 622, y - 112, { al: 'right', s: 17, b: 700 }); }); g.text('Ziel nach 4 m', X(4), 384, { s: 14, rand: 1, c: g.matt });
  }, win: (s, P) => Math.max(Math.sqrt(8 * P.m1 / P.F1), Math.sqrt(8 * P.m2 / P.F2)),
  out: (s, P) => [['Beschleunigung oben', 'a_1', P.F1 / P.m1, 'm/s²', 2], ['Beschleunigung unten', 'a_2', P.F2 / P.m2, 'm/s²', 2], ['Tempo oben', 'v_1', P.F1 / P.m1 * (s.z[0] ?? s.t), 'm/s', 2], ['Tempo unten', 'v_2', P.F2 / P.m2 * (s.z[1] ?? s.t), 'm/s', 2]],
  gr: [{ n: 'Geschwindigkeit', u: 'm/s', y: [['oben', (s, P) => s.z[0] && s.t > s.z[0] ? NaN : P.F1 / P.m1 * s.t], ['unten', (s, P) => s.z[1] && s.t > s.z[1] ? NaN : P.F2 / P.m2 * s.t]] }], f: [['Kraftgesetz', '<i>F</i> = <i>m</i> · <i>a</i>'], ['Beschleunigung', `<i>a</i> = ${fr('Δ<i>v</i>', 'Δ<i>t</i>')}`]], m: 'Ohne Reibung und Luftwiderstand.',
  tips: [['Doppelte Kraft und doppelte Masse: gleichauf', { F2: 4 }], ['Gleiche Masse, vierfache Kraft', { F2: 8, m2: 1 }]]
});

const KOERPER = [[0, 'Stahlkugel', .5, .0025, .45], [1, 'Tischtennisball', .0027, .001257, .45], [2, 'Fallschirmspringer mit Schirm', 85, 40, 1.33], [3, 'Fallschirmspringer ohne Schirm', 85, .7, 1]], luftk = P => .5 * 1.2 * KOERPER[P.k][3] * KOERPER[P.k][4];
V_({
  id: 'fall', n: 'Freier Fall und Luftwiderstand', q: 'Fallen schwere Dinge wirklich schneller?', live: 0, einmal: 1, zieh: 'Links fällt der Körper im Vakuum, rechts in Luft.', p: [W_('k', 'Körper', KOERPER.map(k => k.slice(0, 2)), 1), R_('h', 'Fallhöhe', 'h', 'm', 1, 200, 1, 10), W_('o', 'Ort', [[9.81, 'Erde'], [1.62, 'Mond'], [3.71, 'Mars'], [24.8, 'Jupiter']], 9.81)],
  init(s) { s.a = [0, 0]; s.b = [0, 0]; s.T = [null, null]; s.sp = [[], []]; s.n = 0; },
  step(s, P, dt) { const m = KOERPER[P.k][2], k = luftk(P), g = P.o, tv = Math.sqrt(2 * P.h / g), iv = tv / 9; teil(dt * this.eil(P), Math.min(.004, tv / 400), h => { if (s.t >= s.n * iv) { s.n++; if (!s.T[0]) s.sp[0].push(s.a[0]); if (!s.T[1]) s.sp[1].push(s.b[0]); } s.t += h; [[s.a, 0], [s.b, k]].forEach(([y, c], i) => { if (s.T[i]) return; const q = rk4(y, ([, v]) => [v, g - c / m * v * Math.abs(v)], h); if (q[0] >= P.h) { s.T[i] = s.t; q[0] = P.h; } y[0] = q[0]; y[1] = q[1]; }); if (s.T[0] && s.T[1]) { s.done = 1; return false; } }); },
  eil: P => Math.max(1, Math.sqrt(P.h / 10)),
  draw(g, s, P) {
    const O = 40, U = 360, S = (U - O - 16) / P.h, m = KOERPER[P.k][2]; g.kasten(0, U, 640, 40, { f: g.ink }); g.linie(320, 20, 320, U, { w: 1.5, c: g.matt }); const st = schritt(P.h, 5); for (let h = 0; h <= P.h; h += st) { const y = U - h * S; g.linie(0, y, 10, y, { w: 2 }); g.text(z(h, stellen(st)) + ' m', 16, y - (h ? 0 : 10), { al: 'left', s: 14, c: g.matt }); }
    [[s.a, 190, 'Ohne Luft'], [s.b, 480, 'Mit Luft']].forEach(([y, x, t], i) => { g.text(t, x, 18, { s: 16, b: 700 }); for (const q of s.sp[i]) g.kreis(x, O + q * S, 9, { w: 1.5, c: g.matt }); const Y = O + y[0] * S; if (i && P.k === 2) { const c = g.c; c.beginPath(); c.arc(x, Y - 30, 30, Math.PI, TAU); c.closePath(); g.flaeche(g.hi); g.strich({ w: 2 }); for (const q of [-28, 0, 28]) g.linie(x + q, Y - 30, x, Y, { w: 1.2 }); } g.kreis(x, Y, 11, { f: P.k === 1 ? g.gelb : P.k ? g.rot : g.grau, w: 2.5 }); const f = 70; if (!s.T[i]) { g.pfeil(x + 26, Y, 0, f, { w: 4, c: g.rot, l: 'F_G' }); if (i) g.pfeil(x - 26, Y, 0, -f * luftk(P) * y[1] ** 2 / (m * P.o), { w: 4, c: g.blau, l: 'F_L' }); } else g.text(z(s.T[i], 2) + ' s', x, U - 40, { s: 18, b: 700 }); });
  }, win: (s, P) => Math.sqrt(2 * P.h / P.o),
  out: (s, P) => [['Tempo ohne Luft', '', s.a[1], 'm/s', 1], ['Tempo mit Luft', '', s.b[1], 'm/s', 1], ['Höchsttempo in Luft', '', Math.sqrt(KOERPER[P.k][2] * P.o / luftk(P)), 'm/s', 1], ['Luftwiderstand im Vergleich zum Gewicht', '', 100 * luftk(P) * s.b[1] ** 2 / (KOERPER[P.k][2] * P.o), '%', 0]],
  gr: [{ n: 'Geschwindigkeit', u: 'm/s', y: [['ohne Luft', s => s.T[0] && s.t > s.T[0] ? NaN : s.a[1]], ['mit Luft', s => s.b[1]]] }, { n: 'Fallweg', u: 'm', y: [['ohne Luft', s => s.T[0] && s.t > s.T[0] ? NaN : s.a[0]], ['mit Luft', s => s.b[0]]] }],
  f: [['Freier Fall', '<i>v</i> = <i>g</i> · <i>t</i>'], ['Fallweg', `<i>h</i> = ${fr('1', '2')} <i>g</i> <i>t</i>²`], ['Luftwiderstand', `<i>F</i><sub>L</sub> = ${fr('1', '2')} <i>c</i><sub>w</sub> <i>ρ</i> <i>A</i> <i>v</i>²`]], m: 'Die Luft hat überall die Dichte von der Erde (1,2 kg/m³), auch wenn du Mond, Mars oder Jupiter wählst. Bei großen Höhen läuft die Zeit im Bild schneller ab.',
  tips: [['Stahlkugel: fast kein Unterschied', { k: 0 }], ['Fallschirm: konstantes Tempo', { k: 2, h: 60 }], ['Auf dem Mond', { k: 0, o: 1.62 }], ['Sprung ohne Schirm', { k: 3, h: 200 }]]
});

const kv = (F, w) => [F * Math.cos(w * RAD), F * Math.sin(w * RAD)];
V_({
  id: 'kraefte', n: 'Kräfte addieren', q: 'Was ergeben zwei Kräfte zusammen?', still: 1, zieh: 'Die Pfeilspitzen ziehen.', p: [R_('F1', 'Kraft 1', 'F_1', 'N', 0, 10, .1, 6), R_('w1', 'Richtung 1', '', '°', -180, 180, 1, 60), R_('F2', 'Kraft 2', 'F_2', 'N', 0, 10, .1, 7), R_('w2', 'Richtung 2', '', '°', -180, 180, 1, -10), S_('geg', 'Gegenkraft für Gleichgewicht', 0)],
  draw(g, s, P) {
    const S = 17, X = 300, Y = 220, a = kv(P.F1, P.w1), b = kv(P.F2, P.w2), r = [a[0] + b[0], a[1] + b[1]], q = v => [X + v[0] * S, Y - v[1] * S]; for (let i = -18; i <= 20; i++) { g.linie(X + i * S, 0, X + i * S, 400, { w: 1, c: g.grau, a: .5 }); if (i < 14) g.linie(0, Y + i * S, 640, Y + i * S, { w: 1, c: g.grau, a: .5 }); }
    g.linie(...q(a), ...q(r), { w: 1.8, dash: [5, 6], c: g.matt }); g.linie(...q(b), ...q(r), { w: 1.8, dash: [5, 6], c: g.matt }); g.pfeil(X, Y, a[0] * S, -a[1] * S, { w: 5, k: 15, c: g.blau, l: 'F_1' }); g.pfeil(X, Y, b[0] * S, -b[1] * S, { w: 5, k: 15, c: g.gruen, l: 'F_2' }); g.pfeil(X, Y, r[0] * S, -r[1] * S, { w: 6, k: 17, c: g.rot, l: 'F_res' }); if (P.geg) g.pfeil(X, Y, -r[0] * S, r[1] * S, { w: 5, k: 15, dash: [9, 5], l: 'F_geg' });
    g.kreis(X, Y, 13, { f: g.hi, w: 2.5 }); s.q = [q(a), q(b)]; if (P.geg) g.text('Im Gleichgewicht: Der Körper bleibt in Ruhe', 320, 382, { s: 16, b: 700 });
  },
  hit: (s, P, x, y) => { const d = s.q?.map(q => Math.hypot(x - q[0], y - q[1])); return !d ? null : Math.min(...d) > 30 ? null : d[0] < d[1] ? 1 : 2; }, drag(s, P, x, y, h, set) { const u = (x - 300) / 17, v = (220 - y) / 17; set({ ['F' + h]: Math.hypot(u, v), ['w' + h]: Math.atan2(v, u) / RAD }); },
  out(s, P) { const a = kv(P.F1, P.w1), b = kv(P.F2, P.w2), x = a[0] + b[0], y = a[1] + b[1], F = Math.hypot(x, y); let w = Math.abs(P.w1 - P.w2); if (w > 180) w = 360 - w; return [['Resultierende Kraft', 'F_res', F, 'N', 2], ['Richtung', '', F < .005 ? null : Math.atan2(y, x) / RAD, '°', 0], ['Winkel zwischen den Kräften', '', w, '°', 0]]; },
  gr: [{ n: 'Resultierende bei verschiedenen Winkeln', u: 'N', xn: 'Winkel zwischen den Kräften', xu: '°', kurve(s, P) { let w = Math.abs(P.w1 - P.w2); if (w > 180) w = 360 - w; const F = w => Math.sqrt(P.F1 ** 2 + P.F2 ** 2 + 2 * P.F1 * P.F2 * Math.cos(w * RAD)); return { x: [0, 180], s: [{ n: 'F', p: Array.from({ length: 91 }, (_, i) => [2 * i, F(2 * i)]) }], m: [w, F(w), z(F(w), 1) + ' N'] }; } }],
  m: 'Ein Kästchen entspricht 1 N. Winkel zählen von der Waagrechten nach rechts gegen den Uhrzeigersinn.', tips: [['Rechter Winkel: 3 und 4 ergibt 5', { F1: 4, w1: 90, F2: 3, w2: 0 }], ['Genau gegeneinander', { F1: 6, w1: 180, F2: 6, w2: 0 }], ['120°: alle drei gleich groß', { F1: 7, w1: 150, F2: 7, w2: 30, geg: 1 }]]
});

const hookeD = P => P.art === 1 ? 2 * P.D : P.art === 2 ? P.D / 2 : P.D;
V_({
  id: 'hooke', n: 'Hooke’sches Gesetz', q: 'Wie weit dehnt sich eine Feder?', zieh: 'Mehr Masse anhängen und die Dehnung am Lineal ablesen.', p: [R_('m', 'Angehängte Masse', 'm', 'kg', 0, .8, .05, .4), R_('D', 'Federhärte', 'D', 'N/m', 20, 100, 1, 40), W_('art', 'Federn', [[0, 'Eine Feder'], [1, 'Zwei nebeneinander'], [2, 'Zwei aneinander']], 0)],
  init(s) { s.y = 0; s.v = 0; }, step(s, P, dt) { const m = P.m + .05, D = hookeD(P); teil(dt, .002, h => { s.t += h; s.v += (P.m * 9.81 - D * s.y - 2.2 * Math.sqrt(m * D) * .22 * s.v) / m * h; s.y += s.v * h; }); },
  draw(g, s, P) {
    const S = 270, X = 270, O = 34, L = 100, y = O + L + s.y * S, r = 8 + 26 * Math.cbrt(P.m); g.kasten(150, 20, 240, 14, { f: g.ink });
    if (P.art === 1) { for (const q of [-26, 26]) g.feder(X + q, O, X + q, y, 9, 11, { w: 2.5 }); g.linie(X - 32, y, X + 32, y, { w: 4 }); } else if (P.art === 2) { const m = (O + y) / 2; g.feder(X, O, X, m, 6, 11, { w: 2.5 }); g.kreis(X, m, 4, { f: g.ink }); g.feder(X, m, X, y, 6, 11, { w: 2.5 }); } else g.feder(X, O, X, y, 11, 13, { w: 2.5 });
    g.linie(X, y, X, y + 12, { w: 2.5 }); if (P.m) { g.kasten(X - r, y + 12, 2 * r, r * 1.4, { f: g.hi, w: 2.5, r: 3 }); g.pfeil(X, y + 12 + r * .7, 0, P.m * 9.81 * 8, { w: 4, c: g.rot, l: 'F_G' }); g.pfeil(X + 26, y, 0, -hookeD(P) * s.y * 8, { w: 4, c: g.blau }); }
    g.kasten(420, O + L - 20, 30, 285, { f: g.gelb, fa: .5, w: 1.5 }); for (let c = 0; c <= 95; c += 5) { const v = O + L + c / 100 * S; g.linie(420, v, 420 + (c % 10 ? 8 : 15), v, { w: 1.5 }); if (c % 20 === 0) g.text(c + ' cm', 460, v, { al: 'left', s: 14 }); } g.linie(X + 40, y, 418, y, { w: 1.5, dash: [4, 4], c: g.blau });
  }, win: 6,
  out: (s, P) => [['Gewichtskraft', 'F', P.m * 9.81, 'N', 2], ['Dehnung im Moment', 's', s.y * 100, 'cm', 1], ['Dehnung in Ruhe', '', P.m * 981 / hookeD(P), 'cm', 1], ['Härte der Anordnung', 'D', hookeD(P), 'N/m', 0]],
  gr: [{ n: 'Kraft und Dehnung', u: 'N', xn: 'Dehnung', xu: 'cm', kurve(s, P) { const D = hookeD(P), F = P.m * 9.81; return { x: [0, 80], y: [0, 10], s: [{ n: 'F', p: [[0, 0], [80, D * .8]] }], m: [F / D * 100, F, z(F, 1) + ' N'] }; } }, { n: 'Dehnung im Lauf der Zeit', u: 'cm', y: [['Dehnung', s => s.y * 100]] }], f: [['Hooke’sches Gesetz', '<i>F</i> = <i>D</i> · <i>s</i>']], m: 'Die Federn selbst wiegen nichts. Sehr starke Dehnung würde eine echte Feder dauerhaft verformen, dann gilt das Gesetz nicht mehr.',
  tips: [['Doppelte Masse, doppelte Dehnung', { m: .8 }], ['Zwei nebeneinander: halb so weit', { art: 1 }], ['Zwei aneinander: doppelt so weit', { art: 2 }]]
});

const zelleI = (E, u) => 3 * E / 1000 - 3 / Math.exp(.62 / .0335) * (Math.exp(u / .0335) - 1);
function solar(P) { const ns = P.art ? 1 : P.n, np = P.art ? P.n : 1, I = U => np * zelleI(P.E, U / ns); let a = 0, b = .7 * ns; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; I(m) - m / P.R > 0 ? a = m : b = m; } let mp = [0, 0, 0]; for (let u = 0; u < .7 * ns; u += .002 * ns) { const q = u * I(u); if (q > mp[0]) mp = [q, u, I(u)]; } return { I, U: a, i: a / P.R, ns, np, mp }; }
V_({
  id: 'solarzelle', n: 'Solarzellen', q: 'Wann liefert eine Solarzelle am meisten Leistung?', zieh: 'Den Widerstand verändern und den Arbeitspunkt auf der Kennlinie verfolgen.',
  p: [R_('E', 'Sonnenlicht', 'E', 'W/m²', 0, 1000, 10, 800), R_('R', 'Widerstand des Geräts', 'R', 'Ω', .02, 4, .01, .5), R_('n', 'Anzahl der Zellen', '', '', 1, 4, 1, 2), W_('art', 'Verschaltung', [[0, 'In Reihe'], [1, 'Parallel']], 0)],
  init(s) { s.ph = 0; }, step(s, P, dt) { s.t += dt; s.ph += solar(P).i * 22 * dt; },
  draw(g, s, P) {
    const k = solar(P), e = P.E / 1000; g.kreis(52, 52, 24, { f: misch(g.bg, g.gelb, .15 + .85 * e), w: 2 }); for (let i = 0; i < 9 * e; i++) { const u = (s.t * .8 + i * .37) % 1; g.kreis(76 + u * 110 + i % 3 * 14, 60 + u * 60 + (i % 3 - 1) * 20, 4, { f: g.gelb }); }
    const K = [[60, 190], [30, 190], [30, 350], [290, 350], [290, 190], [250, 190]]; g.pfad(K, { w: 3 }); if (P.art) for (let i = 0; i < P.n; i++) { const y = 132 + i * 30; g.kasten(80, y, 150, 22, { f: '#24508f', w: 2 }); g.linie(80, y + 11, 60, y + 11, { w: 3 }); g.linie(230, y + 11, 250, y + 11, { w: 3 }); if (i) for (const x of [60, 250]) g.linie(x, y - 19, x, y + 11, { w: 3 }); } else { g.linie(60, 190, 250, 190, { w: 3 }); const b = 180 / P.n; for (let i = 0; i < P.n; i++) g.kasten(68 + i * b, 150, b - 10, 80, { f: '#24508f', w: 2 }); } if (P.art) for (const x of [60, 250]) g.linie(x, 143, x, 190, { w: 3 });
    g.perlen(K, s.ph, 26); g.lampe(160, 350, 20, k.U * k.i / 5); const um = .7 * k.ns, im = 3.4 * k.np, [X, Y] = g.achsen(365, 60, 245, 270, [0, um], [0, im], 'U / V', 'I / A', { zx: 1, zy: 1 }); const p = []; for (let u = 0; u <= um; u += um / 160) { const i = k.I(u); if (i < 0) break; p.push([X(u), Y(i)]); } g.kasten(X(0), Y(k.i), X(k.U) - X(0), Y(0) - Y(k.i), { f: g.gelb, fa: .45 }); g.pfad(p, { w: 3, c: g.blau }); g.linie(X(0), Y(0), X(Math.min(um, im * P.R)), Y(Math.min(im, um / P.R)), { w: 1.5, dash: [4, 5], c: g.matt }); g.kreis(X(k.U), Y(k.i), 7, { f: g.rot, w: 2, c: g.bg }); if (P.E) { g.kreis(X(k.mp[1]), Y(k.mp[2]), 5, { w: 2 }); g.text('MPP', X(k.mp[1]) + 8, Y(k.mp[2]) - 14, { s: 14, b: 700, al: 'left', rand: 1 }); } g.text('Fläche = Leistung', X(0) + 8, Y(k.i) + 15, { al: 'left', s: 13, halo: false });
  },
  out(s, P) { const k = solar(P); return [['Spannung', 'U', k.U, 'V', 2], ['Stromstärke', 'I', k.i, 'A', 2], ['Leistung', 'P', k.U * k.i, 'W', 2], ['Größte mögliche Leistung', '', k.mp[0], 'W', 2], ['Bester Widerstand', '', k.mp[2] ? k.mp[1] / k.mp[2] : null, 'Ω', 2]]; },
  gr: [{ n: 'Leistung und Spannung', u: 'W', xn: 'Spannung', xu: 'V', kurve(s, P) { const k = solar(P), p = []; for (let u = 0; u <= .7 * k.ns; u += .004 * k.ns) p.push([u, Math.max(0, u * k.I(u))]); return { x: [0, .7 * k.ns], s: [{ n: 'P', p }], m: [k.U, k.U * k.i, z(k.U * k.i, 2) + ' W'] }; } }], f: [['Leistung', '<i>P</i> = <i>U</i> · <i>I</i>']], m: 'Siliziumzellen mit 0,62 V Leerlaufspannung und 3 A Kurzschlussstrom bei 1000 W/m², gerechnet mit dem Ein-Dioden-Modell ohne Innenwiderstände. MPP heißt Maximum Power Point, der Punkt größter Leistung.',
  tips: [['Eine Zelle im besten Punkt', { n: 1, E: 1000, R: .19 }], ['Vier in Reihe: vierfache Spannung', { n: 4, R: .9 }], ['Vier parallel: vierfacher Strom', { n: 4, art: 1, R: .06 }], ['Bewölkter Himmel', { E: 150 }]]
});

V_({
  id: 'farbmischung', n: 'Farben mischen', q: 'Warum ergibt Rot und Grün auf dem Bildschirm Gelb?', still: 1, zieh: 'Die Kreise verschieben.', p: [W_('art', 'Mischung', [[0, 'Licht (additiv)'], [1, 'Farbfilter (subtraktiv)']], 0), R_('r', 'Rot oder Cyan', '', '%', 0, 100, 5, 100), R_('g', 'Grün oder Magenta', '', '%', 0, 100, 5, 100), R_('b', 'Blau oder Gelb', '', '%', 0, 100, 5, 100)], zusatz: { k: [[320, 145], [265, 240], [375, 240]] },
  farbe: P => { const v = [P.r, P.g, P.b].map(q => q / 100 * 255); return P.art ? v.map(q => 255 - q) : v; },
  draw(g, s, P) { const c = g.c; g.kasten(0, 0, 640, 400, { f: P.art ? '#ffffff' : '#000000' }); c.save(); c.globalCompositeOperation = P.art ? 'multiply' : 'lighter'; P.zu.k.forEach(([x, y], i) => { const v = [P.r, P.g, P.b][i] / 100 * 255, f = [0, 1, 2].map(j => P.art ? (j === i ? 255 - v : 255) : j === i ? v : 0); g.kreis(x, y, 100, { f: hex(f), eben: 1, w: 0 }); }); c.restore(); for (const [x, y] of P.zu.k) g.kreis(x, y, 100, { w: 1, c: '#888888' }); const f = this.farbe(P); g.kasten(24, 312, 64, 64, { f: hex(f), w: 1.5, c: '#888888', r: 5 }); g.text('Mitte: alle drei', 100, 344, { al: 'left', halo: false, c: P.art ? '#1c1b1a' : '#f4f3f0', s: 15 }); },
  hit: (s, P, x, y) => { let b = null, d = 100; P.zu.k.forEach((k, i) => { const q = Math.hypot(x - k[0], y - k[1]); if (q < d) { d = q; b = String(i); } }); return b; }, drag(s, P, x, y, h) { P.zu.k[+h] = [klemm(x, 60, 580), klemm(y, 60, 340)]; },
  out(s, P) { const f = this.farbe(P).map(v => Math.round(v / 255 * 100)); return [['Rotes Licht im Auge', '', f[0], '%', 0], ['Grünes Licht im Auge', '', f[1], '%', 0], ['Blaues Licht im Auge', '', f[2], '%', 0]]; },
  m: 'Additiv kommt Licht dazu, zum Beispiel am Bildschirm. Subtraktiv nimmt jeder Filter eine Farbe weg, zum Beispiel beim Drucken.', tips: [['Rot und Grün', { b: 0 }], ['Drucker: Cyan, Magenta, Gelb', { art: 1 }], ['Orange auf dem Bildschirm', { r: 100, g: 50, b: 0 }]]
});

const GLAS = [[0, 'Kronglas', 1.5046, 4200], [1, 'Flintglas', 1.6032, 8900]], brech = (d, n, m) => { const c = -(d[0] * n[0] + d[1] * n[1]), k = 1 - m * m * (1 - c * c); if (k < 0) return null; const q = m * c - Math.sqrt(k); return [m * d[0] + q * n[0], m * d[1] + q * n[1]]; };
function prismaweg(P, l, ueb = P.u) {
  const G = GLAS[P.gl], nm = 580, n0 = G[2] + G[3] / nm ** 2, n = n0 + (G[2] + G[3] / l ** 2 - n0) * ueb, A = [310, 70], h = 230, b = h * Math.tan(30 * RAD), nl = [-Math.cos(30 * RAD), -Math.sin(30 * RAD)], nr = [-nl[0], nl[1]], E = [A[0] - b * .5, A[1] + h * .5]; // Lot nach außen
  const w = Math.atan2(-nl[1], -nl[0]) - P.a * RAD, d = [Math.cos(w), Math.sin(w)], i = brech(d, nl, 1 / n); if (!i) return { E, d };
  const t = ((A[0] - E[0]) * nr[0] + (A[1] - E[1]) * nr[1]) / (i[0] * nr[0] + i[1] * nr[1]), Q = [E[0] + i[0] * t, E[1] + i[1] * t], drin = Q[1] < A[1] + h && Q[1] > A[1], o = drin ? brech(i, [-nr[0], -nr[1]], n) : null; return { E, d, Q, o, n, drin, A, h, b };
}
V_({
  id: 'prisma', n: 'Prisma und Regenbogenfarben', q: 'Woher kommen die Farben im weißen Licht?', still: 1, zieh: 'Die Lampe ziehen, um den Einfallswinkel zu ändern.', p: [R_('a', 'Einfallswinkel', 'α', '°', 36, 80, 1, 52), W_('gl', 'Glas', GLAS.map(q => q.slice(0, 2)), 1), W_('l', 'Licht', [[0, 'Weiß'], [1, 'Nur Rot'], [2, 'Rot, Grün und Blau']], 0), R_('u', 'Auffächerung verstärkt', '', 'fach', 1, 4, .5, 3)],
  draw(g, s, P) {
    g.kasten(0, 0, 640, 400, { f: g.bg }); const L = P.l === 1 ? [650] : P.l === 2 ? [650, 540, 460] : Array.from({ length: 62 }, (_, i) => 700 - i * 5), w0 = prismaweg(P, 580), { A, h, b } = { A: [310, 70], h: 230, b: 230 * Math.tan(30 * RAD) }, D = [[...A], [A[0] + b, A[1] + h], [A[0] - b, A[1] + h]]; g.pfad(D, { zu: 1, f: '#8fb4e6', fa: .22, w: 2, c: '#c9d8ee' });
    const sx = w0.E[0] - w0.d[0] * 150, sy = w0.E[1] - w0.d[1] * 150; s.l = [sx, sy]; g.linie(sx, sy, ...w0.E, { w: 5, c: P.l === 1 ? hex(lichtfarbe(650)) : '#ffffff' }); let tot = 0; for (const l of L) { const q = prismaweg(P, l), f = hex(lichtfarbe(l)); if (!q.Q) continue; const dick = P.l ? 3 : 2.2; g.linie(...q.E, ...q.Q, { w: dick, c: f, a: P.l ? 1 : .55 }); if (q.o) g.linie(...q.Q, q.Q[0] + q.o[0] * 600, q.Q[1] + q.o[1] * 600, { w: dick + 1, c: f, a: P.l ? 1 : .8 }); else tot++; } if (tot === L.length) g.text('Totalreflexion im Prisma', 320, 372, { halo: false, c: '#ffffff', s: 17, b: 700 }); g.kreis(sx, sy, 13, { f: '#ffffff', w: 2, c: '#888888' });
  },
  hit: (s, P, x, y) => s.l && Math.hypot(x - s.l[0], y - s.l[1]) < 34 ? 'l' : null, drag(s, P, x, y, h, set) { const E = prismaweg(P, 580).E; set({ a: 30 + Math.atan2(y - E[1], E[0] - x) / RAD }); },
  out(s, P) { const q = l => { const w = prismaweg(P, l, 1); return w.o ? (Math.atan2(w.o[1], w.o[0]) - Math.atan2(w.d[1], w.d[0])) / RAD : null; }, r = q(650), v = q(420); return [['Ablenkung von Rot', '', r, '°', 1], ['Ablenkung von Violett', '', v, '°', 1], ['Unterschied', '', r && v ? v - r : null, '°', 1]]; },
  m: 'Die Zahlen gelten für das echte Glas. Im Bild ist die Auffächerung verstärkt, damit man sie sieht. Der Regler auf 1 zeigt die Wirklichkeit.', tips: [['Wie in Wirklichkeit', { u: 1 }], ['Einfarbiges Licht fächert nicht auf', { l: 1 }], ['Kronglas fächert weniger auf', { gl: 0 }]]
});
